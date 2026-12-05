package com.locadora.locadora_backend.classificacao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.locadora.locadora_backend.classificacao.entity.ClassificacaoInterna;

public interface ClassificacaoInternaRepository extends JpaRepository<ClassificacaoInterna, Integer> {

    boolean existsByDescricaoIgnoreCase(String descricao);

    boolean existsByDescricaoIgnoreCaseAndIdNot(String descricao, Integer id);
}
