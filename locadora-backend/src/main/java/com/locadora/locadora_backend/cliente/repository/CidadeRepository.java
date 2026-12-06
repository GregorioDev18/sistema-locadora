package com.locadora.locadora_backend.cliente.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.locadora.locadora_backend.cliente.entity.Cidade;

public interface CidadeRepository extends JpaRepository<Cidade, Integer> {

    /**
     * Consulta de cidades por estado (com o estado já carregado, evitando N+1).
     */
    @Query("""
            SELECT c FROM Cidade c
            JOIN FETCH c.estado e
            WHERE e.id = :estadoId
            ORDER BY c.nome
            """)
    List<Cidade> buscarPorEstado(@Param("estadoId") Integer estadoId);

    @Query("""
            SELECT c FROM Cidade c
            JOIN FETCH c.estado e
            ORDER BY e.sigla, c.nome
            """)
    List<Cidade> listarTodasComEstado();
}