package com.locadora.locadora_backend.cliente.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.cliente.dto.CidadeDTO;
import com.locadora.locadora_backend.cliente.entity.Cidade;
import com.locadora.locadora_backend.cliente.entity.Estado;
import com.locadora.locadora_backend.cliente.repository.CidadeRepository;
import com.locadora.locadora_backend.cliente.repository.ClienteRepository;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class CidadeService {

    private final CidadeRepository cidadeRepository;
    private final EstadoService estadoService;
    // Repositório (e não ClienteService) para não criar dependência circular.
    private final ClienteRepository clienteRepository;

    public CidadeService(
            CidadeRepository cidadeRepository,
            EstadoService estadoService,
            ClienteRepository clienteRepository) {
        this.cidadeRepository = cidadeRepository;
        this.estadoService = estadoService;
        this.clienteRepository = clienteRepository;
    }

    @Transactional(readOnly = true)
    public List<CidadeDTO> listar(Integer estadoId) {
        List<Cidade> cidades;

        if (estadoId == null) {
            cidades = cidadeRepository.listarTodasComEstado();
        } else {
            // Garante 404 quando o estado não existe, em vez de lista vazia.
            estadoService.buscarEntidade(estadoId);
            cidades = cidadeRepository.buscarPorEstado(estadoId);
        }

        return cidades.stream().map(this::paraDTO).toList();
    }

    @Transactional(readOnly = true)
    public CidadeDTO buscarPorId(Integer id) {
        return paraDTO(cidadeRepository.buscarComEstadoPorId(id)
                .orElseThrow(() -> naoEncontrada(id)));
    }

    @Transactional
    public CidadeDTO cadastrar(CidadeDTO dto) {
        Estado estado = estadoService.buscarEntidade(dto.getEstadoId());
        String nome = dto.getNome().trim();

        if (cidadeRepository.existsByNomeIgnoreCaseAndEstadoId(nome, estado.getId())) {
            throw new BusinessRuleException(
                    "Já existe a cidade " + nome + " no estado " + estado.getSigla() + ".");
        }

        Cidade cidade = new Cidade();
        cidade.setNome(nome);
        cidade.setEstado(estado);

        return paraDTO(cidadeRepository.save(cidade));
    }

    @Transactional
    public CidadeDTO alterar(Integer id, CidadeDTO dto) {
        Cidade cidade = buscarEntidade(id);
        Estado estado = estadoService.buscarEntidade(dto.getEstadoId());
        String nome = dto.getNome().trim();

        if (cidadeRepository.existsByNomeIgnoreCaseAndEstadoIdAndIdNot(nome, estado.getId(), id)) {
            throw new BusinessRuleException(
                    "Já existe a cidade " + nome + " no estado " + estado.getSigla() + ".");
        }

        cidade.setNome(nome);
        cidade.setEstado(estado);

        return paraDTO(cidadeRepository.save(cidade));
    }

    @Transactional
    public void excluir(Integer id) {
        Cidade cidade = buscarEntidade(id);

        if (clienteRepository.existsByCidadeId(id)) {
            throw new BusinessRuleException(
                    "Não é possível excluir a cidade, pois ela possui clientes cadastrados.");
        }

        cidadeRepository.delete(cidade);
    }

    @Transactional(readOnly = true)
    public Cidade buscarEntidade(Integer id) {
        return cidadeRepository.findById(id).orElseThrow(() -> naoEncontrada(id));
    }

    private ResourceNotFoundException naoEncontrada(Integer id) {
        return new ResourceNotFoundException("Cidade não encontrada com o ID: " + id);
    }

    private CidadeDTO paraDTO(Cidade cidade) {
        return new CidadeDTO(
                cidade.getId(),
                cidade.getNome(),
                cidade.getEstado().getId(),
                cidade.getEstado().getSigla());
    }
}
