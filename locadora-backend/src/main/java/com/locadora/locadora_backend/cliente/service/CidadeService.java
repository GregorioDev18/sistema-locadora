package com.locadora.locadora_backend.cliente.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.cliente.dto.CidadeDTO;
import com.locadora.locadora_backend.cliente.entity.Cidade;
import com.locadora.locadora_backend.cliente.repository.CidadeRepository;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class CidadeService {

    private final CidadeRepository cidadeRepository;
    private final EstadoService estadoService;

    public CidadeService(CidadeRepository cidadeRepository, EstadoService estadoService) {
        this.cidadeRepository = cidadeRepository;
        this.estadoService = estadoService;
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
    public Cidade buscarEntidade(Integer id) {
        return cidadeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Cidade não encontrada com o ID: " + id));
    }

    private CidadeDTO paraDTO(Cidade cidade) {
        return new CidadeDTO(
                cidade.getId(),
                cidade.getNome(),
                cidade.getEstado().getId(),
                cidade.getEstado().getSigla());
    }
}