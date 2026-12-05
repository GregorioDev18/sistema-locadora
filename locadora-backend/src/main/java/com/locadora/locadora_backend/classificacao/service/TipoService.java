package com.locadora.locadora_backend.classificacao.service;

import java.util.List;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.classificacao.dto.TipoDTO;
import com.locadora.locadora_backend.classificacao.entity.Tipo;
import com.locadora.locadora_backend.classificacao.repository.TipoRepository;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class TipoService {

    private final TipoRepository tipoRepository;

    public TipoService(TipoRepository tipoRepository) {
        this.tipoRepository = tipoRepository;
    }

    @Transactional(readOnly = true)
    public List<TipoDTO> listarTodos() {
        return tipoRepository.findAll()
                .stream()
                .map(this::converterParaDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public TipoDTO buscarPorId(Integer id) {
        return converterParaDTO(buscarEntidade(id));
    }

    @Transactional
    public TipoDTO cadastrar(TipoDTO dto) {
        String descricao = dto.getDescricao().trim();

        if (tipoRepository.existsByDescricaoIgnoreCase(descricao)) {
            throw new BusinessRuleException(
                    "Já existe um tipo com a descrição: " + descricao
            );
        }

        Tipo tipo = new Tipo();
        tipo.setDescricao(descricao);

        return converterParaDTO(tipoRepository.save(tipo));
    }

    @Transactional
    public TipoDTO alterar(Integer id, TipoDTO dto) {
        Tipo tipo = buscarEntidade(id);
        String descricao = dto.getDescricao().trim();

        if (tipoRepository.existsByDescricaoIgnoreCaseAndIdNot(descricao, id)) {
            throw new BusinessRuleException(
                    "Já existe um tipo com a descrição: " + descricao
            );
        }

        tipo.setDescricao(descricao);

        return converterParaDTO(tipoRepository.save(tipo));
    }

    @Transactional
    public void excluir(Integer id) {
        Tipo tipo = buscarEntidade(id);

        try {
            tipoRepository.delete(tipo);
            tipoRepository.flush();
        } catch (DataIntegrityViolationException exception) {
            throw new BusinessRuleException(
                    "Não é possível excluir o tipo pois ele está vinculado a uma ou mais mídias."
            );
        }
    }

    private Tipo buscarEntidade(Integer id) {
        return tipoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Tipo não encontrado com o ID: " + id
                ));
    }

    private TipoDTO converterParaDTO(Tipo tipo) {
        return new TipoDTO(tipo.getId(), tipo.getDescricao());
    }
}
