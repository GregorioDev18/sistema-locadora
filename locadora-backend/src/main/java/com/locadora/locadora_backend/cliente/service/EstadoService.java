package com.locadora.locadora_backend.cliente.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.cliente.dto.EstadoDTO;
import com.locadora.locadora_backend.cliente.entity.Estado;
import com.locadora.locadora_backend.cliente.repository.CidadeRepository;
import com.locadora.locadora_backend.cliente.repository.EstadoRepository;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class EstadoService {

    private final EstadoRepository estadoRepository;
    // Repositório (e não CidadeService) para não criar dependência circular.
    private final CidadeRepository cidadeRepository;

    public EstadoService(EstadoRepository estadoRepository, CidadeRepository cidadeRepository) {
        this.estadoRepository = estadoRepository;
        this.cidadeRepository = cidadeRepository;
    }

    @Transactional(readOnly = true)
    public List<EstadoDTO> listarTodos() {
        return estadoRepository.findAllByOrderByNomeAsc()
                .stream()
                .map(this::paraDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public EstadoDTO buscarPorId(Integer id) {
        return paraDTO(buscarEntidade(id));
    }

    @Transactional
    public EstadoDTO cadastrar(EstadoDTO dto) {
        String sigla = dto.getSigla().trim().toUpperCase();

        if (estadoRepository.existsBySiglaIgnoreCase(sigla)) {
            throw new BusinessRuleException("Já existe um estado cadastrado com a sigla: " + sigla);
        }

        Estado estado = new Estado();
        estado.setNome(dto.getNome().trim());
        estado.setSigla(sigla);

        return paraDTO(estadoRepository.save(estado));
    }

    @Transactional
    public EstadoDTO alterar(Integer id, EstadoDTO dto) {
        Estado estado = buscarEntidade(id);
        String sigla = dto.getSigla().trim().toUpperCase();

        if (estadoRepository.existsBySiglaIgnoreCaseAndIdNot(sigla, id)) {
            throw new BusinessRuleException("Já existe outro estado cadastrado com a sigla: " + sigla);
        }

        estado.setNome(dto.getNome().trim());
        estado.setSigla(sigla);

        return paraDTO(estadoRepository.save(estado));
    }

    @Transactional
    public void excluir(Integer id) {
        Estado estado = buscarEntidade(id);

        if (cidadeRepository.existsByEstadoId(id)) {
            throw new BusinessRuleException(
                    "Não é possível excluir o estado, pois ele possui cidades cadastradas.");
        }

        estadoRepository.delete(estado);
    }

    @Transactional(readOnly = true)
    public Estado buscarEntidade(Integer id) {
        return estadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Estado não encontrado com o ID: " + id));
    }

    private EstadoDTO paraDTO(Estado estado) {
        return new EstadoDTO(estado.getId(), estado.getNome(), estado.getSigla());
    }
}
