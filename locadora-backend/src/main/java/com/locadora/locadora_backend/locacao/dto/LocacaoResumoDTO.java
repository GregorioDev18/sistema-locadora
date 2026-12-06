package com.locadora.locadora_backend.locacao.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Linha da listagem de locações.
 */
public record LocacaoResumoDTO(
        Integer id,
        Integer clienteId,
        String clienteNome,
        LocalDate dataInicio,
        LocalDate dataFim,
        boolean cancelada,
        String situacao,
        int quantidadeItens,
        BigDecimal valorTotal
) {
}
