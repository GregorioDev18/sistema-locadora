package com.locadora.locadora_backend.cliente.service;

import java.math.BigDecimal;
import java.sql.Date;
import java.time.LocalDate;
import java.time.Period;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.cliente.dto.ClienteRequestDTO;
import com.locadora.locadora_backend.cliente.dto.ClienteResponseDTO;
import com.locadora.locadora_backend.cliente.dto.HistoricoLocacaoDTO;
import com.locadora.locadora_backend.cliente.entity.Cidade;
import com.locadora.locadora_backend.cliente.entity.Cliente;
import com.locadora.locadora_backend.cliente.repository.ClienteRepository;
import com.locadora.locadora_backend.cliente.validation.CpfValidator;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository;
    private final CidadeService cidadeService;

    public ClienteService(ClienteRepository clienteRepository, CidadeService cidadeService) {
        this.clienteRepository = clienteRepository;
        this.cidadeService = cidadeService;
    }

    @Transactional(readOnly = true)
    public List<ClienteResponseDTO> pesquisar(String nome, String cpf, Integer estadoId, Integer cidadeId) {
        String nomeFiltro = (nome == null || nome.isBlank()) ? null : nome.trim();
        String cpfDigitos = CpfValidator.somenteDigitos(cpf);
        String cpfFiltro = cpfDigitos.isEmpty() ? null : cpfDigitos;

        return clienteRepository.pesquisar(nomeFiltro, cpfFiltro, estadoId, cidadeId)
                .stream()
                .map(this::paraResponseDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public ClienteResponseDTO buscarPorId(Integer id) {
        Cliente cliente = clienteRepository.buscarCompletoPorId(id)
                .orElseThrow(() -> naoEncontrado(id));
        return paraResponseDTO(cliente);
    }

    @Transactional
    public ClienteResponseDTO cadastrar(ClienteRequestDTO dto) {
        String cpf = formatarCpf(dto.getCpf());
        String email = dto.getEmail().trim().toLowerCase();

        if (clienteRepository.existsByCpf(cpf)) {
            throw new BusinessRuleException("Já existe um cliente cadastrado com o CPF: " + cpf);
        }
        if (clienteRepository.existsByEmailIgnoreCase(email)) {
            throw new BusinessRuleException("Já existe um cliente cadastrado com o e-mail: " + email);
        }

        Cliente cliente = new Cliente();
        preencherEntidade(cliente, dto, cpf, email);

        return paraResponseDTO(clienteRepository.save(cliente));
    }

    @Transactional
    public ClienteResponseDTO alterar(Integer id, ClienteRequestDTO dto) {
        Cliente cliente = buscarEntidade(id);
        String cpf = formatarCpf(dto.getCpf());
        String email = dto.getEmail().trim().toLowerCase();

        if (clienteRepository.existsByCpfAndIdNot(cpf, id)) {
            throw new BusinessRuleException("Já existe outro cliente cadastrado com o CPF: " + cpf);
        }
        if (clienteRepository.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw new BusinessRuleException("Já existe outro cliente cadastrado com o e-mail: " + email);
        }

        preencherEntidade(cliente, dto, cpf, email);

        return paraResponseDTO(clienteRepository.save(cliente));
    }

    @Transactional
    public void excluir(Integer id) {
        Cliente cliente = buscarEntidade(id);

        if (clienteRepository.contarLocacoes(id) > 0) {
            throw new BusinessRuleException(
                    "Não é possível excluir o cliente, pois ele possui locações registradas.");
        }

        clienteRepository.delete(cliente);
    }

    @Transactional(readOnly = true)
    public List<HistoricoLocacaoDTO> historicoLocacoes(Integer id) {
        buscarEntidade(id);

        return clienteRepository.buscarHistoricoLocacoes(id)
                .stream()
                .map(linha -> new HistoricoLocacaoDTO(
                        ((Number) linha[0]).intValue(),
                        paraLocalDate(linha[1]),
                        paraLocalDate(linha[2]),
                        paraBoolean(linha[3]),
                        ((Number) linha[4]).longValue(),
                        paraBigDecimal(linha[5])))
                .toList();
    }

    /**
     * Usado também pelo módulo locacao para garantir que o cliente existe.
     */
    @Transactional(readOnly = true)
    public Cliente buscarEntidade(Integer id) {
        return clienteRepository.findById(id).orElseThrow(() -> naoEncontrado(id));
    }

    private void preencherEntidade(Cliente cliente, ClienteRequestDTO dto, String cpf, String email) {
        Cidade cidade = cidadeService.buscarEntidade(dto.getCidadeId());

        cliente.setNome(dto.getNome().trim());
        cliente.setSobrenome(dto.getSobrenome().trim());
        cliente.setDataNascimento(dto.getDataNascimento());
        cliente.setCpf(cpf);
        cliente.setEmail(email);
        cliente.setLogradouro(dto.getLogradouro().trim());
        cliente.setNumero(dto.getNumero().trim());
        cliente.setBairro(dto.getBairro().trim());
        cliente.setCep(formatarCep(dto.getCep()));
        cliente.setCidade(cidade);
    }

    /** Padroniza o CPF no banco como 000.000.000-00 (cabe no VARCHAR(14)). */
    private String formatarCpf(String cpf) {
        String d = CpfValidator.somenteDigitos(cpf);
        return d.substring(0, 3) + "." + d.substring(3, 6) + "." + d.substring(6, 9) + "-" + d.substring(9);
    }

    /** Padroniza o CEP no banco como 00000-000 (cabe no VARCHAR(9)). */
    private String formatarCep(String cep) {
        String d = cep.replaceAll("\\D", "");
        return d.substring(0, 5) + "-" + d.substring(5);
    }

    private ResourceNotFoundException naoEncontrado(Integer id) {
        return new ResourceNotFoundException("Cliente não encontrado com o ID: " + id);
    }

    private ClienteResponseDTO paraResponseDTO(Cliente cliente) {
        ClienteResponseDTO dto = new ClienteResponseDTO();

        dto.setId(cliente.getId());
        dto.setNome(cliente.getNome());
        dto.setSobrenome(cliente.getSobrenome());
        dto.setNomeCompleto(cliente.getNome() + " " + cliente.getSobrenome());
        dto.setDataNascimento(cliente.getDataNascimento());
        dto.setIdade(Period.between(cliente.getDataNascimento(), LocalDate.now()).getYears());
        dto.setCpf(cliente.getCpf());
        dto.setEmail(cliente.getEmail());
        dto.setLogradouro(cliente.getLogradouro());
        dto.setNumero(cliente.getNumero());
        dto.setBairro(cliente.getBairro());
        dto.setCep(cliente.getCep());

        Cidade cidade = cliente.getCidade();
        dto.setCidadeId(cidade.getId());
        dto.setCidadeNome(cidade.getNome());
        dto.setEstadoId(cidade.getEstado().getId());
        dto.setEstadoNome(cidade.getEstado().getNome());
        dto.setEstadoSigla(cidade.getEstado().getSigla());

        return dto;
    }

    // Conversões das colunas da consulta nativa (o tipo exato depende do driver).

    private LocalDate paraLocalDate(Object valor) {
        if (valor instanceof LocalDate data) {
            return data;
        }
        if (valor instanceof Date data) {
            return data.toLocalDate();
        }
        return valor == null ? null : LocalDate.parse(valor.toString());
    }

    private boolean paraBoolean(Object valor) {
        if (valor instanceof Boolean b) {
            return b;
        }
        return valor instanceof Number n && n.intValue() != 0;
    }

    private BigDecimal paraBigDecimal(Object valor) {
        if (valor instanceof BigDecimal b) {
            return b;
        }
        return valor == null ? BigDecimal.ZERO : new BigDecimal(valor.toString());
    }
}