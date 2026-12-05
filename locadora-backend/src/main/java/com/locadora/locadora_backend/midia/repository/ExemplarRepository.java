package com.locadora.locadora_backend.midia.repository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.locadora.locadora_backend.midia.entity.Exemplar;

public interface ExemplarRepository extends JpaRepository<Exemplar, Integer> {

    List<Exemplar> findByMidiaIdOrderByCodigoInterno(Integer midiaId);

    List<Exemplar> findByMidiaIdAndDisponivelTrueOrderByCodigoInterno(Integer midiaId);

    Optional<Exemplar> findByCodigoInternoAndMidiaId(Integer codigoInterno, Integer midiaId);

    boolean existsByMidiaId(Integer midiaId);

    long countByMidiaId(Integer midiaId);

    long countByMidiaIdAndDisponivelTrue(Integer midiaId);

    /**
     * Para cada mídia informada, retorna [midiaId, totalExemplares, totalDisponiveis].
     * Evita uma consulta por mídia na listagem.
     */
    @Query("""
            SELECT e.midia.id,
                   COUNT(e),
                   SUM(CASE WHEN e.disponivel = true THEN 1 ELSE 0 END)
            FROM Exemplar e
            WHERE e.midia.id IN :midiaIds
            GROUP BY e.midia.id
            """)
    List<Object[]> contarPorMidias(@Param("midiaIds") Collection<Integer> midiaIds);

    // A tabela item_locacao pertence ao módulo "locacao" (Ana). Apenas leitura,
    // para impedir a exclusão de exemplares que já fazem parte de alguma locação.
    @Query(value = "SELECT COUNT(*) FROM item_locacao WHERE exemplar_codigo_interno = :codigoInterno",
            nativeQuery = true)
    long contarItensLocacaoPorExemplar(@Param("codigoInterno") Integer codigoInterno);
}
