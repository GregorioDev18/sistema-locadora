package com.locadora.locadora_backend.locacao.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.cliente.entity.Cliente;
import com.locadora.locadora_backend.cliente.service.ClienteService;
import com.locadora.locadora_backend.locacao.dto.ItemLocacaoDTO;
import com.locadora.locadora_backend.locacao.dto.LocacaoRequestDTO;
import com.locadora.locadora_backend.locacao.dto.LocacaoResponseDTO;
import com.locadora.locadora_backend.locacao.entity.ItemLocacao;
import com.locadora.locadora_backend.locacao.entity.Locacao;
import com.locadora.locadora_backend.locacao.repository.LocacaoRepository;
import com.locadora.locadora_backend.midia.entity.Exemplar;
import com.locadora.locadora_backend.midia.entity.Midia;
import com.locadora.locadora_backend.midia.service.ExemplarService;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class LocacaoService {

    // Situações possíveis de uma locação
    public static final String CANCELADA = "CANCELADA";
    public static final String DEVOLVIDA = "DEVOLVIDA";
    public static final String AGENDADA = "AGENDADA";
    public static final String EM_ANDAMENTO = "EM_ANDAMENTO";
    public static final String ATRASADA = "ATRASADA";

    private static final Set<String> SITUACOES = Set.of(
            CANCELADA, DEVOLVIDA, AGENDADA, EM_ANDAMENTO, ATRASADA);

    private final LocacaoRepository locacaoRepository;
    private final ClienteService clienteService;
    private final ExemplarService exemplarService;

    public LocacaoService(
            LocacaoRepository locacaoRepository,
            ClienteService clienteService,
            ExemplarService exemplarService) {
        this.locacaoRepository = locacaoRepository;
        this.clienteService = clienteService;
        this.exemplarService = exemplarService;
    }

    // ------------------------------------------------------------------
    // Consultas
    // ------------------------------------------------------------------

    /**
     * Filtro "situacao" aceita: ATIVA (não cancelada) ou uma das situações
     * CANCELADA, DEVOLVIDA, AGENDADA, EM_ANDAMENTO, ATRASADA.
     */
    @Transactional(readOnly = true)
    public List<LocacaoResponseDTO> pesquisar(
            Integer clienteId,
            String cliente,
            String situacao,
            LocalDate dataDe,
            LocalDate dataAte) {

        String clienteFiltro = (cliente == null || cliente.isBlank()) ? null : cliente.trim();
        String alvo = (situacao == null) ? "" : situacao.trim().toUpperCase();

        Boolean cancelada = null;
        if (alvo.equals(CANCELADA)) {
            cancelada = true;
        } else if (alvo.equals("ATIVA") || SITUACOES.contains(alvo)) {
            cancelada = false;
        } else if (!alvo.isEmpty()) {
            throw new BusinessRuleException("Situação inválida: " + situacao);
        }

        List<Locacao> locacoes = locacaoRepository
                .pesquisar(clienteId, clienteFiltro, cancelada, dataDe, dataAte);

        Set<Integer> pendentes = buscarPendentes(locacoes.stream().map(Locacao::getId).toList());

        List<LocacaoResponseDTO> resultado = locacoes.stream()
                .map(locacao -> paraDTO(locacao, pendentes.contains(locacao.getId()), false))
                .toList();

        // Situações que dependem da data de hoje / da devolução são filtradas aqui.
        if (SITUACOES.contains(alvo) && !alvo.equals(CANCELADA)) {
            resultado = resultado.stream()
                    .filter(dto -> dto.situacao().equals(alvo))
                    .toList();
        }

        return resultado;
    }

    @Transactional(readOnly = true)
    public LocacaoResponseDTO buscarPorId(Integer id) {
        Locacao locacao = buscarCompleta(id);
        return paraDTO(locacao, temItensPendentes(locacao), true);
    }

    // ------------------------------------------------------------------
    // Registro
    // ------------------------------------------------------------------

    @Transactional
    public LocacaoResponseDTO cadastrar(LocacaoRequestDTO dto) {
        validarDatas(dto.getDataInicio(), dto.getDataFim());

        Cliente cliente = clienteService.buscarEntidade(dto.getClienteId());
        List<Exemplar> exemplares = buscarExemplaresDisponiveis(dto.getExemplares());

        Locacao locacao = new Locacao();
        locacao.setCliente(cliente);
        locacao.setDataInicio(dto.getDataInicio());
        locacao.setDataFim(dto.getDataFim());
        locacao.setCancelada(false);

        for (Exemplar exemplar : exemplares) {
            locacao.adicionarItem(new ItemLocacao(exemplar, calcularValorItem(exemplar)));
        }

        Locacao salva = locacaoRepository.save(locacao);

        for (Exemplar exemplar : exemplares) {
            exemplarService.marcarIndisponivel(exemplar.getCodigoInterno());
        }

        return paraDTO(salva, true, true);
    }

    // ------------------------------------------------------------------
    // Devolução
    // ------------------------------------------------------------------

    /**
     * Devolve os exemplares da locação, que voltam a ficar disponíveis.
     * Regras:
     * - não é possível devolver uma locação cancelada;
     * - não é possível devolver uma locação que já foi devolvida;
     * - não é possível devolver uma locação que ainda não começou (nesse caso, cancele).
     */
    @Transactional
    public LocacaoResponseDTO devolver(Integer id) {
        Locacao locacao = buscarCompleta(id);
        String situacao = calcularSituacao(locacao, temItensPendentes(locacao));

        switch (situacao) {
            case CANCELADA -> throw new BusinessRuleException(
                    "A locação " + id + " está cancelada e não pode ser devolvida.");
            case DEVOLVIDA -> throw new BusinessRuleException(
                    "A locação " + id + " já foi devolvida.");
            case AGENDADA -> throw new BusinessRuleException(
                    "A locação " + id + " ainda não começou. Para desistir dela, cancele-a.");
            default -> {
                // EM_ANDAMENTO ou ATRASADA: pode devolver
            }
        }

        liberarExemplares(locacao);

        return paraDTO(locacao, false, true);
    }

    // ------------------------------------------------------------------
    // Cancelamento
    // ------------------------------------------------------------------

    /**
     * Cancela a locação e libera os exemplares.
     * Regras:
     * - não é possível cancelar uma locação já cancelada;
     * - não é possível cancelar uma locação já devolvida;
     * - não é possível cancelar uma locação com prazo vencido (deve ser devolvida).
     */
    @Transactional
    public LocacaoResponseDTO cancelar(Integer id) {
        Locacao locacao = buscarCompleta(id);
        String situacao = calcularSituacao(locacao, temItensPendentes(locacao));

        switch (situacao) {
            case CANCELADA -> throw new BusinessRuleException(
                    "A locação " + id + " já está cancelada.");
            case DEVOLVIDA -> throw new BusinessRuleException(
                    "A locação " + id + " já foi devolvida e não pode ser cancelada.");
            case ATRASADA -> throw new BusinessRuleException(
                    "A locação " + id + " está com o prazo vencido. Registre a devolução.");
            default -> {
                // AGENDADA ou EM_ANDAMENTO: pode cancelar
            }
        }

        liberarExemplares(locacao);
        locacao.setCancelada(true);

        return paraDTO(locacaoRepository.save(locacao), false, true);
    }

    // ------------------------------------------------------------------
    // Regras auxiliares
    // ------------------------------------------------------------------

    private void validarDatas(LocalDate dataInicio, LocalDate dataFim) {
        if (dataInicio.isBefore(LocalDate.now())) {
            throw new BusinessRuleException("A data de início não pode ser anterior à data de hoje.");
        }
        if (!dataFim.isAfter(dataInicio)) {
            throw new BusinessRuleException("A data de fim deve ser posterior à data de início.");
        }
    }

    /**
     * Carrega os exemplares informados, garantindo que não há repetição,
     * que todos existem e que todos estão disponíveis.
     */
    private List<Exemplar> buscarExemplaresDisponiveis(List<Integer> codigos) {
        Set<Integer> vistos = new HashSet<>();
        List<Exemplar> exemplares = new ArrayList<>();
        List<Integer> indisponiveis = new ArrayList<>();

        for (Integer codigo : codigos) {
            if (!vistos.add(codigo)) {
                throw new BusinessRuleException(
                        "O exemplar " + codigo + " foi informado mais de uma vez.");
            }

            Exemplar exemplar = exemplarService.buscarEntidade(codigo);
            if (!Boolean.TRUE.equals(exemplar.getDisponivel())) {
                indisponiveis.add(codigo);
            }
            exemplares.add(exemplar);
        }

        if (!indisponiveis.isEmpty()) {
            throw new BusinessRuleException(
                    "Os seguintes exemplares não estão disponíveis para locação: " + indisponiveis);
        }

        return exemplares;
    }

    /**
     * Valor do item = valor de aluguel da classificação interna da mídia
     * (mesma regra do projeto de referência do professor).
     */
    private BigDecimal calcularValorItem(Exemplar exemplar) {
        return exemplar.getMidia().getClassificacaoInterna().getValorAluguel();
    }

    /** Marca como disponíveis os exemplares da locação que ainda estão indisponíveis. */
    private void liberarExemplares(Locacao locacao) {
        for (ItemLocacao item : locacao.getItens()) {
            Exemplar exemplar = item.getExemplar();
            if (!Boolean.TRUE.equals(exemplar.getDisponivel())) {
                exemplarService.marcarDisponivel(exemplar.getCodigoInterno());
            }
        }
    }

    private Set<Integer> buscarPendentes(List<Integer> ids) {
        if (ids.isEmpty()) {
            return Set.of();
        }
        return locacaoRepository.buscarIdsComItensPendentes(ids);
    }

    private boolean temItensPendentes(Locacao locacao) {
        return buscarPendentes(List.of(locacao.getId())).contains(locacao.getId());
    }

    private String calcularSituacao(Locacao locacao, boolean temPendentes) {
        if (Boolean.TRUE.equals(locacao.getCancelada())) {
            return CANCELADA;
        }
        if (!temPendentes) {
            return DEVOLVIDA;
        }
        LocalDate hoje = LocalDate.now();
        if (hoje.isBefore(locacao.getDataInicio())) {
            return AGENDADA;
        }
        if (hoje.isAfter(locacao.getDataFim())) {
            return ATRASADA;
        }
        return EM_ANDAMENTO;
    }

    private Locacao buscarCompleta(Integer id) {
        return locacaoRepository.buscarCompletaPorId(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Locação não encontrada com o ID: " + id));
    }

    private LocacaoResponseDTO paraDTO(Locacao locacao, boolean temPendentes, boolean comItens) {
        String situacao = calcularSituacao(locacao, temPendentes);
        Cliente cliente = locacao.getCliente();

        List<ItemLocacaoDTO> itens = comItens
                ? locacao.getItens().stream().map(this::paraItemDTO).toList()
                : List.of();

        return new LocacaoResponseDTO(
                locacao.getId(),
                locacao.getDataInicio(),
                locacao.getDataFim(),
                Boolean.TRUE.equals(locacao.getCancelada()),
                situacao,
                situacao.equals(AGENDADA) || situacao.equals(EM_ANDAMENTO),
                situacao.equals(EM_ANDAMENTO) || situacao.equals(ATRASADA),
                cliente.getId(),
                cliente.getNome() + " " + cliente.getSobrenome(),
                cliente.getCpf(),
                locacao.getItens().size(),
                locacao.getValorTotal(),
                itens
        );
    }

    private ItemLocacaoDTO paraItemDTO(ItemLocacao item) {
        Exemplar exemplar = item.getExemplar();
        Midia midia = exemplar.getMidia();

        return new ItemLocacaoDTO(
                exemplar.getCodigoInterno(),
                midia.getId(),
                midia.getTitulo(),
                midia.getTipo().getDescricao(),
                midia.getClassificacaoInterna().getDescricao(),
                item.getValor()
        );
    }
}
