package com.locadora.locadora_backend.catalogo.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.catalogo.dto.GeneroDTO;
import com.locadora.locadora_backend.catalogo.entity.Genero;
import com.locadora.locadora_backend.catalogo.repository.GeneroRepository;

@Service
public class GeneroService {

    private final GeneroRepository generoRepository;

    public GeneroService(GeneroRepository generoRepository) {
        this.generoRepository = generoRepository;
    }

    @Transactional(readOnly = true)
    public List<GeneroDTO> listarTodos() {
        return generoRepository.findAll()
                .stream()
                .map(genero -> new GeneroDTO(
                        genero.getId(),
                        genero.getDescricao()
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public GeneroDTO buscarPorId(Integer id) {
        Genero genero = buscarEntidade(id);

        return new GeneroDTO(genero.getId(), genero.getDescricao());
    }

    @Transactional
    public GeneroDTO cadastrar(GeneroDTO dto) {
        Genero genero = new Genero();
        genero.setDescricao(dto.getDescricao());

        Genero salvo = generoRepository.save(genero);

        return new GeneroDTO(salvo.getId(), salvo.getDescricao());
    }

    @Transactional
    public GeneroDTO alterar(Integer id, GeneroDTO dto) {
        Genero genero = buscarEntidade(id);

        genero.setDescricao(dto.getDescricao());

        Genero atualizado = generoRepository.save(genero);

        return new GeneroDTO(atualizado.getId(), atualizado.getDescricao());
    }

    @Transactional
    public void excluir(Integer id) {
        Genero genero = buscarEntidade(id);
        generoRepository.delete(genero);
    }

    private Genero buscarEntidade(Integer id) {
        return generoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Gênero não encontrado com o ID: " + id
                ));
    }
}
