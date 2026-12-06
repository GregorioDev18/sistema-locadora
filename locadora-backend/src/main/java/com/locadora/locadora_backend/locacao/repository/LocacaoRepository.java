package com.locadora.locadora_backend.locacao.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.locadora.locadora_backend.locacao.entity.Locacao;

public interface LocacaoRepository extends JpaRepository<Locacao, Integer> {

    /**
     * Pesquisa com filtros opcionais (parâmetros nulos são ignorados).
     * O período (dataDe/dataAte) é aplicado sobre a data de início.
     * Os itens vêm junto para calcular quantidade e valor total sem N+1.
     */
    @Query("""
            SELECT DISTINCT l FROM Locacao l
            JOIN FETCH l.cliente c
            LEFT JOIN FETCH l.itens i
            WHERE (:clienteId IS NULL OR c.id = :clienteId)
              AND (:cancelada IS NULL OR l.cancelada = :cancelada)
              AND (:dataDe IS NULL OR l.dataInicio >= :dataDe)
              AND (:dataAte IS NULL OR l.dataInicio <= :dataAte)
            ORDER BY l.dataInicio DESC, l.id DESC
            """)
    List<Locacao> pesquisar(
            @Param("clienteId") Integer clienteId,
            @Param("cancelada") Boolean cancelada,
            @Param("dataDe") LocalDate dataDe,
            @Param("dataAte") LocalDate dataAte);

    /**
     * Locação completa: cliente, itens, exemplares e mídias.
     */
    @Query("""
            SELECT l FROM Locacao l
            JOIN FETCH l.cliente c
            LEFT JOIN FETCH l.itens i
            LEFT JOIN FETCH i.exemplar e
            LEFT JOIN FETCH e.midia m
            WHERE l.id = :id
            """)
    Optional<Locacao> buscarCompletaPorId(@Param("id") Integer id);
}
