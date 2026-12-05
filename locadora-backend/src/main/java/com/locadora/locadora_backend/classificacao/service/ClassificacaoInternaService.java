package com.locadora.locadora_backend.classificacao.service;

import java.util.List;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.classificacao.dto.ClassificacaoInternaDTO;
import com.locadora.locadora_backend.classificacao.entity.ClassificacaoInterna;
import com.locadora.locadora_backend.classificacao.repository.ClassificacaoInternaRepository;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class ClassificacaoInternaService {

    private final ClassificacaoInternaRepository classificacaoInternaRepository;

    public ClassificacaoInternaService(ClassificacaoInternaRepository classificacaoInternaRepository) {
        this.classificacaoInternaRepository = classificacaoInternaRepository;
    }

    @Transactional(readOnly = true)
    public List<ClassificacaoInternaDTO> listarTodos() {
        return classificacaoInternaRepository.findAll()
                .stream()
                .map(this::converterParaDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public ClassificacaoInternaDTO buscarPorId(Integer id) {
        return converterParaDTO(buscarEntidade(id));
    }

    @Transactional
    public ClassificacaoInternaDTO cadastrar(ClassificacaoInternaDTO dto) {
        String descricao = dto.getDescricao().trim();

        if (classificacaoInternaRepository.existsByDescricaoIgnoreCase(descricao)) {
            throw new BusinessRuleException(
                    "Já existe uma classificação interna com a descrição: " + descricao
            );
        }

        ClassificacaoInterna classificacaoInterna = new ClassificacaoInterna();
        classificacaoInterna.setDescricao(descricao);
        classificacaoInterna.setValorAluguel(dto.getValorAluguel());

        return converterParaDTO(classificacaoInternaRepository.save(classificacaoInterna));
    }

    @Transactional
    public ClassificacaoInternaDTO alterar(Integer id, ClassificacaoInternaDTO dto) {
        ClassificacaoInterna classificacaoInterna = buscarEntidade(id);
        String descricao = dto.getDescricao().trim();

        if (classificacaoInternaRepository.existsByDescricaoIgnoreCaseAndIdNot(descricao, id)) {
            throw new BusinessRuleException(
                    "Já existe uma classificação interna com a descrição: " + descricao
            );
        }

        classificacaoInterna.setDescricao(descricao);
        classificacaoInterna.setValorAluguel(dto.getValorAluguel());

        return converterParaDTO(classificacaoInternaRepository.save(classificacaoInterna));
    }

    @Transactional
    public void excluir(Integer id) {
        ClassificacaoInterna classificacaoInterna = buscarEntidade(id);

        try {
            classificacaoInternaRepository.delete(classificacaoInterna);
            classificacaoInternaRepository.flush();
        } catch (DataIntegrityViolationException exception) {
            throw new BusinessRuleException(
                    "Não é possível excluir a classificação interna pois ela está vinculada a uma ou mais mídias."
            );
        }
    }

    private ClassificacaoInterna buscarEntidade(Integer id) {
        return classificacaoInternaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Classificação interna não encontrada com o ID: " + id
                ));
    }

    private ClassificacaoInternaDTO converterParaDTO(ClassificacaoInterna classificacaoInterna) {
        return new ClassificacaoInternaDTO(classificacaoInterna.getId(), classificacaoInterna.getDescricao(), classificacaoInterna.getValorAluguel());
    }
}
