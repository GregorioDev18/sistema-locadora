package com.locadora.locadora_backend.locacao.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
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
import com.locadora.locadora_backend.locacao.dto.LocacaoResumoDTO;
import com.locadora.locadora_backend.locacao.entity.ItemLocacao;
import com.locadora.locadora_backend.locacao.entity.Locacao;
import com.locadora.locadora_backend.locacao.repository.ItemLocacaoRepository;
import com.locadora.locadora_backend.locacao.repository.LocacaoRepository;
import com.locadora.locadora_backend.midia.entity.Exemplar;
import com.locadora.locadora_backend.midia.service.ExemplarService;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class LocacaoService {

    public static final String SITUACAO_CANCELADA = "CANCELADA";
    public static final String SITUACAO_AGENDADA = "AGENDADA";
    public static final String SITUACAO_EM_ANDAMENTO = "EM_ANDAMENTO";
    public static final String SITUACAO_ENCERRADA = "ENCERRADA";

    private final LocacaoRepository locacaoRepository;
    private final ItemLocacaoRepository itemLocacaoRepository;
    private final ClienteService clienteService;
    private final ExemplarService exemplarService;

    public LocacaoService(
            LocacaoRepository locacaoRepository,
            ItemLocacaoRepository itemLocacaoRepository,
            ClienteService clienteService,
            ExemplarService exemplarService) {
        this.locacaoRepository = locacaoRepository;
        this.itemLocacaoRepository = itemLocacaoRepository;
        this.clienteService = clienteService;
        this.exemplarService = exemplarService;
    }

    @Transactional(readOnly = true)
    public List<LocacaoResumoDTO> pesquisar(
            Integer clienteId, Boolean cancelada, LocalDate dataDe, LocalDate dataAte) {

        if (dataDe != null && dataAte != null && dataAte.isBefore(dataDe)) {
            throw new BusinessRuleException("O período da pesquisa é inválido: a data final é anterior à inicial.");
        }

        return locacaoRepository.pesquisar(clienteId, cancelada, dataDe, dataAte)
                .stream()
                .map(this::paraResumoDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public LocacaoResponseDTO buscarPorId(Integer id) {
        return paraResponseDTO(buscarCompleta(id));
    }

    /**
     * Registra a locação: valida cliente, datas e disponibilidade dos exemplares,
     * calcula o valor de cada item e marca os exemplares como indisponíveis.
     * Qualquer falha desfaz tudo (transação única).
     */
    @Transactional
    public LocacaoResponseDTO registrar(LocacaoRequestDTO dto) {
        validarDatas(dto.dataInicio(), dto.dataFim());
        validarExemplaresRepetidos(dto.exemplares());

        Cliente cliente = clienteService.buscarEntidade(dto.clienteId());

        // Verifica todos os exemplares antes de gravar qualquer coisa,
        // para devolver uma mensagem clara sobre o primeiro problema.
        List<Exemplar> exemplares = new ArrayList<>();
        for (Integer codigo : dto.exemplares()) {
            Exemplar exemplar = exemplarService.buscarEntidade(codigo);
            if (!Boolean.TRUE.equals(exemplar.getDisponivel())) {
                throw new BusinessRuleException(
                        "O exemplar " + codigo + " (" + exemplar.getMidia().getTitulo()
                                + ") não está disponível para locação.");
            }
            exemplares.add(exemplar);
        }

        Locacao locacao = new Locacao();
        locacao.setCliente(cliente);
        locacao.setDataInicio(dto.dataInicio());
        locacao.setDataFim(dto.dataFim());
        locacao.setCancelada(false);
        locacao = locacaoRepository.save(locacao);

        for (Exemplar exemplar : exemplares) {
            exemplarService.marcarIndisponivel(exemplar.getCodigoInterno());

            ItemLocacao item = new ItemLocacao(locacao, exemplar, calcularValorItem(exemplar));
            locacao.getItens().add(itemLocacaoRepository.save(item));
        }

        return paraResponseDTO(locacao);
    }

    /**
     * Cancela a locação e libera os exemplares.
     * Regras: não pode estar cancelada e o período não pode ter terminado.
     */
    @Transactional
    public LocacaoResponseDTO cancelar(Integer id) {
        Locacao locacao = buscarCompleta(id);

        if (Boolean.TRUE.equals(locacao.getCancelada())) {
            throw new BusinessRuleException("A locação " + id + " já está cancelada.");
        }
        if (LocalDate.now().isAfter(locacao.getDataFim())) {
            throw new BusinessRuleException(
                    "A locação " + id + " já foi encerrada e não pode mais ser cancelada.");
        }

        locacao.setCancelada(true);

        for (ItemLocacao item : locacao.getItens()) {
            Exemplar exemplar = item.getExemplar();
            // Só libera se ainda estiver marcado como locado (evita 409 do módulo de mídia).
            if (!Boolean.TRUE.equals(exemplar.getDisponivel())) {
                exemplarService.marcarDisponivel(exemplar.getCodigoInterno());
            }
        }

        return paraResponseDTO(locacaoRepository.save(locacao));
    }

    // ------------------------------------------------------------------
    // Regras de negócio
    // ------------------------------------------------------------------

    private void validarDatas(LocalDate dataInicio, LocalDate dataFim) {
        if (dataInicio.isBefore(LocalDate.now())) {
            throw new BusinessRuleException("A data de início não pode ser anterior à data de hoje.");
        }
        if (!dataFim.isAfter(dataInicio)) {
            throw new BusinessRuleException("A data de fim deve ser posterior à data de início.");
        }
    }

    private void validarExemplaresRepetidos(List<Integer> codigos) {
        Set<Integer> vistos = new HashSet<>();
        for (Integer codigo : codigos) {
            if (!vistos.add(codigo)) {
                throw new BusinessRuleException("O exemplar " + codigo + " foi informado mais de uma vez.");
            }
        }
    }

    /** Quantidade de diárias entre início e fim (mínimo 1). */
    public static long calcularDiarias(LocalDate dataInicio, LocalDate dataFim) {
        return Math.max(1, ChronoUnit.DAYS.between(dataInicio, dataFim));
    }

    /**
     * Valor do item = valor do aluguel da classificação interna da mídia.
     * O valor é cobrado por locação (não por dia), conforme o módulo classificacao.
     */
    private BigDecimal calcularValorItem(Exemplar exemplar) {
        BigDecimal valorAluguel = exemplar.getMidia().getClassificacaoInterna().getValorAluguel();
        return valorAluguel.setScale(2, RoundingMode.HALF_UP);
    }

    private String calcularSituacao(Locacao locacao) {
        if (Boolean.TRUE.equals(locacao.getCancelada())) {
            return SITUACAO_CANCELADA;
        }
        LocalDate hoje = LocalDate.now();
        if (hoje.isBefore(locacao.getDataInicio())) {
            return SITUACAO_AGENDADA;
        }
        if (hoje.isAfter(locacao.getDataFim())) {
            return SITUACAO_ENCERRADA;
        }
        return SITUACAO_EM_ANDAMENTO;
    }

    // ------------------------------------------------------------------
    // Conversões
    // ------------------------------------------------------------------

    private Locacao buscarCompleta(Integer id) {
        return locacaoRepository.buscarCompletaPorId(id)
                .orElseThrow(() -> new ResourceNotFoundException("Locação não encontrada com o ID: " + id));
    }

    private BigDecimal somarValores(List<ItemLocacao> itens) {
        return itens.stream()
                .map(ItemLocacao::getValor)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    private String nomeCompleto(Cliente cliente) {
        return cliente.getNome() + " " + cliente.getSobrenome();
    }

    private LocacaoResumoDTO paraResumoDTO(Locacao locacao) {
        return new LocacaoResumoDTO(
                locacao.getId(),
                locacao.getCliente().getId(),
                nomeCompleto(locacao.getCliente()),
                locacao.getDataInicio(),
                locacao.getDataFim(),
                Boolean.TRUE.equals(locacao.getCancelada()),
                calcularSituacao(locacao),
                locacao.getItens().size(),
                somarValores(locacao.getItens()));
    }

    private LocacaoResponseDTO paraResponseDTO(Locacao locacao) {
        List<ItemLocacaoDTO> itens = locacao.getItens()
                .stream()
                .map(item -> new ItemLocacaoDTO(
                        item.getExemplar().getCodigoInterno(),
                        item.getExemplar().getMidia().getId(),
                        item.getExemplar().getMidia().getTitulo(),
                        item.getValor()))
                .toList();

        boolean cancelada = Boolean.TRUE.equals(locacao.getCancelada());

        return new LocacaoResponseDTO(
                locacao.getId(),
                locacao.getCliente().getId(),
                nomeCompleto(locacao.getCliente()),
                locacao.getCliente().getCpf(),
                locacao.getDataInicio(),
                locacao.getDataFim(),
                calcularDiarias(locacao.getDataInicio(), locacao.getDataFim()),
                cancelada,
                calcularSituacao(locacao),
                !cancelada && !LocalDate.now().isAfter(locacao.getDataFim()),
                itens,
                somarValores(locacao.getItens()));
    }
}
