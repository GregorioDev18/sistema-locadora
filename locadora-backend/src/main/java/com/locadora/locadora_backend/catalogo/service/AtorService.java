package com.locadora.locadora_backend.catalogo.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.catalogo.dto.AtorDTO;
import com.locadora.locadora_backend.catalogo.entity.Ator;
import com.locadora.locadora_backend.catalogo.repository.AtorRepository;

@Service
public class AtorService {

    private final AtorRepository atorRepository;

    public AtorService(AtorRepository atorRepository) {
        this.atorRepository = atorRepository;
    }

    @Transactional(readOnly = true)
    public List<AtorDTO> listarTodos() {
        return atorRepository.findAll()
                .stream()
                .map(ator -> new AtorDTO(
                        ator.getId(),
                        ator.getNome(),
                        ator.getSobrenome(),
                        ator.getDataEstreia()
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public AtorDTO buscarPorId(Integer id) {
        Ator ator = buscarEntidade(id);

        return new AtorDTO(
                ator.getId(),
                ator.getNome(),
                ator.getSobrenome(),
                ator.getDataEstreia()
        );
    }

    @Transactional
    public AtorDTO cadastrar(AtorDTO dto) {
        Ator ator = new Ator();

        ator.setNome(dto.getNome());
        ator.setSobrenome(dto.getSobrenome());
        ator.setDataEstreia(dto.getDataEstreia());

        Ator salvo = atorRepository.save(ator);

        return new AtorDTO(
                salvo.getId(),
                salvo.getNome(),
                salvo.getSobrenome(),
                salvo.getDataEstreia()
        );
    }

    @Transactional
    public AtorDTO alterar(Integer id, AtorDTO dto) {
        Ator ator = buscarEntidade(id);

        ator.setNome(dto.getNome());
        ator.setSobrenome(dto.getSobrenome());
        ator.setDataEstreia(dto.getDataEstreia());

        Ator atualizado = atorRepository.save(ator);

        return new AtorDTO(
                atualizado.getId(),
                atualizado.getNome(),
                atualizado.getSobrenome(),
                atualizado.getDataEstreia()
        );
    }

    @Transactional
    public void excluir(Integer id) {
        Ator ator = buscarEntidade(id);
        atorRepository.delete(ator);
    }

    private Ator buscarEntidade(Integer id) {
        return atorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Ator não encontrado com o ID: " + id
                ));
    }
}
