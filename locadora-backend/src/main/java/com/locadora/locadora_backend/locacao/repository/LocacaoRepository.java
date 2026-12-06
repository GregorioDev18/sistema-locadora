package com.locadora.locadora_backend.locacao.repository;

import java.time.LocalDate;
import java.util.Collection;
import java.util.Set;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.locadora.locadora_backend.locacao.entity.Locacao;

public interface LocacaoRepository extends JpaRepository<Locacao, Integer> {

    /**
     * Pesquisa com filtros opcionais: parâmetros nulos são ignorados.
     * O filtro "cliente" procura no nome completo ou no CPF.
     */
    @Query("""
            SELECT DISTINCT l FROM Locacao l
            JOIN FETCH l.cliente c
            LEFT JOIN FETCH l.itens i
            WHERE (:clienteId IS NULL OR c.id = :clienteId)
              AND (:cliente IS NULL
                   OR LOWER(CONCAT(c.nome, ' ', c.sobrenome)) LIKE LOWER(CONCAT('%', :cliente, '%'))
                   OR c.cpf LIKE CONCAT('%', :cliente, '%'))
              AND (:cancelada IS NULL OR l.cancelada = :cancelada)
              AND (:dataDe IS NULL OR l.dataInicio >= :dataDe)
              AND (:dataAte IS NULL OR l.dataInicio <= :dataAte)
            ORDER BY l.dataInicio DESC, l.id DESC
            """)
    List<Locacao> pesquisar(
            @Param("clienteId") Integer clienteId,
            @Param("cliente") String cliente,
            @Param("cancelada") Boolean cancelada,
            @Param("dataDe") LocalDate dataDe,
            @Param("dataAte") LocalDate dataAte);

    /**
     * Busca a locação com cliente, itens, exemplares e mídias já carregados.
     */
    @Query("""
            SELECT DISTINCT l FROM Locacao l
            JOIN FETCH l.cliente c
            LEFT JOIN FETCH l.itens i
            LEFT JOIN FETCH i.exemplar e
            LEFT JOIN FETCH e.midia m
            LEFT JOIN FETCH m.tipo
            LEFT JOIN FETCH m.classificacaoInterna
            WHERE l.id = :id
            """)
    Optional<Locacao> buscarCompletaPorId(@Param("id") Integer id);

    /**
     * IDs das locações (não canceladas) que ainda têm exemplar "na mão do cliente",
     * ou seja, ainda não foram devolvidas.
     *
     * O banco não tem coluna de devolução (igual ao projeto do professor: devolver
     * apenas libera os exemplares). Por isso, um item é considerado pendente quando
     * o exemplar está indisponível e não existe locação ativa mais recente com ele.
     */
    @Query("""
            SELECT DISTINCT i.locacao.id FROM ItemLocacao i
            WHERE i.locacao.cancelada = false
              AND i.exemplar.disponivel = false
              AND i.locacao.id IN :ids
              AND NOT EXISTS (
                  SELECT 1 FROM ItemLocacao outro
                  WHERE outro.exemplar = i.exemplar
                    AND outro.locacao.cancelada = false
                    AND outro.locacao.id > i.locacao.id)
            """)
    Set<Integer> buscarIdsComItensPendentes(@Param("ids") Collection<Integer> ids);
}
