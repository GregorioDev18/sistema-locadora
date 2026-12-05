package com.locadora.locadora_backend.midia.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.locadora.locadora_backend.midia.entity.Midia;

public interface MidiaRepository extends JpaRepository<Midia, Integer> {

    boolean existsByCodigoBarras(String codigoBarras);

    boolean existsByCodigoBarrasAndIdNot(String codigoBarras, Integer id);

    /**
     * Pesquisa com filtros opcionais: parâmetros nulos são ignorados.
     */
    @Query("""
            SELECT m FROM Midia m
            JOIN FETCH m.atorPrincipal ap
            JOIN FETCH m.atorCoadjuvante ac
            JOIN FETCH m.genero g
            JOIN FETCH m.tipo t
            JOIN FETCH m.classificacaoEtaria ce
            JOIN FETCH m.classificacaoInterna ci
            WHERE (:titulo IS NULL OR LOWER(m.titulo) LIKE LOWER(CONCAT('%', :titulo, '%')))
              AND (:generoId IS NULL OR g.id = :generoId)
              AND (:atorId IS NULL OR ap.id = :atorId OR ac.id = :atorId)
              AND (:tipoId IS NULL OR t.id = :tipoId)
              AND (:classificacaoEtariaId IS NULL OR ce.id = :classificacaoEtariaId)
              AND (:classificacaoInternaId IS NULL OR ci.id = :classificacaoInternaId)
              AND (:anoLancamento IS NULL OR m.anoLancamento = :anoLancamento)
            ORDER BY m.titulo
            """)
    List<Midia> pesquisar(
            @Param("titulo") String titulo,
            @Param("generoId") Integer generoId,
            @Param("atorId") Integer atorId,
            @Param("tipoId") Integer tipoId,
            @Param("classificacaoEtariaId") Integer classificacaoEtariaId,
            @Param("classificacaoInternaId") Integer classificacaoInternaId,
            @Param("anoLancamento") Integer anoLancamento);
}
