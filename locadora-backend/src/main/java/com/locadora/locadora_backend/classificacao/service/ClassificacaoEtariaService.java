package com.locadora.locadora_backend.classificacao.service;

import java.util.List;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.classificacao.dto.ClassificacaoEtariaDTO;
import com.locadora.locadora_backend.classificacao.entity.ClassificacaoEtaria;
import com.locadora.locadora_backend.classificacao.repository.ClassificacaoEtariaRepository;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class ClassificacaoEtariaService {

    private final ClassificacaoEtariaRepository classificacaoEtariaRepository;

    public ClassificacaoEtariaService(ClassificacaoEtariaRepository classificacaoEtariaRepository) {
        this.classificacaoEtariaRepository = classificacaoEtariaRepository;
    }

    @Transactional(readOnly = true)
    public List<ClassificacaoEtariaDTO> listarTodos() {
        return classificacaoEtariaRepository.findAll()
                .stream()
                .map(this::converterParaDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public ClassificacaoEtariaDTO buscarPorId(Integer id) {
        return converterParaDTO(buscarEntidade(id));
    }

    @Transactional
    public ClassificacaoEtariaDTO cadastrar(ClassificacaoEtariaDTO dto) {
        String descricao = dto.getDescricao().trim();

        if (classificacaoEtariaRepository.existsByDescricaoIgnoreCase(descricao)) {
            throw new BusinessRuleException(
                    "Já existe uma classificação etária com a descrição: " + descricao
            );
        }

        ClassificacaoEtaria classificacaoEtaria = new ClassificacaoEtaria();
        classificacaoEtaria.setDescricao(descricao);

        return converterParaDTO(classificacaoEtariaRepository.save(classificacaoEtaria));
    }

    @Transactional
    public ClassificacaoEtariaDTO alterar(Integer id, ClassificacaoEtariaDTO dto) {
        ClassificacaoEtaria classificacaoEtaria = buscarEntidade(id);
        String descricao = dto.getDescricao().trim();

        if (classificacaoEtariaRepository.existsByDescricaoIgnoreCaseAndIdNot(descricao, id)) {
            throw new BusinessRuleException(
                    "Já existe uma classificação etária com a descrição: " + descricao
            );
        }

        classificacaoEtaria.setDescricao(descricao);

        return converterParaDTO(classificacaoEtariaRepository.save(classificacaoEtaria));
    }

    @Transactional
    public void excluir(Integer id) {
        ClassificacaoEtaria classificacaoEtaria = buscarEntidade(id);

        try {
            classificacaoEtariaRepository.delete(classificacaoEtaria);
            classificacaoEtariaRepository.flush();
        } catch (DataIntegrityViolationException exception) {
            throw new BusinessRuleException(
                    "Não é possível excluir a classificação etária pois ela está vinculada a uma ou mais mídias."
            );
        }
    }

    private ClassificacaoEtaria buscarEntidade(Integer id) {
        return classificacaoEtariaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Classificação etária não encontrada com o ID: " + id
                ));
    }

    private ClassificacaoEtariaDTO converterParaDTO(ClassificacaoEtaria classificacaoEtaria) {
        return new ClassificacaoEtariaDTO(classificacaoEtaria.getId(), classificacaoEtaria.getDescricao());
    }
}
