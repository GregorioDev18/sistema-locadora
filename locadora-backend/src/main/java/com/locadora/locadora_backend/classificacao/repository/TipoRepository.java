package com.locadora.locadora_backend.classificacao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.locadora.locadora_backend.classificacao.entity.Tipo;

public interface TipoRepository extends JpaRepository<Tipo, Integer> {

    boolean existsByDescricaoIgnoreCase(String descricao);

    boolean existsByDescricaoIgnoreCaseAndIdNot(String descricao, Integer id);
}
