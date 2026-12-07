package com.locadora.locadora_backend.cliente.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.locadora.locadora_backend.cliente.entity.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Integer> {

    boolean existsByCpf(String cpf);

    boolean existsByCpfAndIdNot(String cpf, Integer id);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCaseAndIdNot(String email, Integer id);

    /** Usado para impedir a exclusão de uma cidade que ainda tem clientes. */
    boolean existsByCidadeId(Integer cidadeId);

    /**
     * Pesquisa com filtros opcionais: parâmetros nulos são ignorados.
     * O nome procura em nome, sobrenome e nome completo.
     * O CPF é comparado só pelos dígitos, então "123.456" e "123456" funcionam.
     */
    @Query("""
            SELECT c FROM Cliente c
            JOIN FETCH c.cidade ci
            JOIN FETCH ci.estado e
            WHERE (:nome IS NULL
                   OR LOWER(CONCAT(c.nome, ' ', c.sobrenome)) LIKE LOWER(CONCAT('%', :nome, '%')))
              AND (:cpf IS NULL
                   OR REPLACE(REPLACE(c.cpf, '.', ''), '-', '') LIKE CONCAT('%', :cpf, '%'))
              AND (:estadoId IS NULL OR e.id = :estadoId)
              AND (:cidadeId IS NULL OR ci.id = :cidadeId)
            ORDER BY c.nome, c.sobrenome
            """)
    List<Cliente> pesquisar(
            @Param("nome") String nome,
            @Param("cpf") String cpf,
            @Param("estadoId") Integer estadoId,
            @Param("cidadeId") Integer cidadeId);

    @Query("""
            SELECT c FROM Cliente c
            JOIN FETCH c.cidade ci
            JOIN FETCH ci.estado e
            WHERE c.id = :id
            """)
    Optional<Cliente> buscarCompletoPorId(@Param("id") Integer id);

    /**
     * Consultas nativas na tabela locacao: assim o módulo cliente não depende
     * das entidades do módulo locacao, só da estrutura do banco.
     */
    @Query(value = "SELECT COUNT(*) FROM locacao WHERE cliente_id = :clienteId", nativeQuery = true)
    long contarLocacoes(@Param("clienteId") Integer clienteId);

    @Query(value = """
            SELECT l.id,
                   l.data_inicio,
                   l.data_fim,
                   l.cancelada,
                   COUNT(i.exemplar_codigo_interno) AS quantidade_itens,
                   COALESCE(SUM(i.valor), 0) AS valor_total
            FROM locacao l
            LEFT JOIN item_locacao i ON i.locacao_id = l.id
            WHERE l.cliente_id = :clienteId
            GROUP BY l.id, l.data_inicio, l.data_fim, l.cancelada
            ORDER BY l.data_inicio DESC, l.id DESC
            """, nativeQuery = true)
    List<Object[]> buscarHistoricoLocacoes(@Param("clienteId") Integer clienteId);
}