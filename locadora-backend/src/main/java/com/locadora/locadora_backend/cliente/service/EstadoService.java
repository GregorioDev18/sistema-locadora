package com.locadora.locadora_backend.cliente.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.cliente.dto.EstadoDTO;
import com.locadora.locadora_backend.cliente.entity.Estado;
import com.locadora.locadora_backend.cliente.repository.EstadoRepository;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class EstadoService {

    private final EstadoRepository estadoRepository;

    public EstadoService(EstadoRepository estadoRepository) {
        this.estadoRepository = estadoRepository;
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