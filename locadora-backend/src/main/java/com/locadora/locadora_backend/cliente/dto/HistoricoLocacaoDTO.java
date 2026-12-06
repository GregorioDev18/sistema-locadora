package com.locadora.locadora_backend.cliente.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Resumo de uma locação do cliente (somente leitura).
 * As locações em si são gerenciadas pelo módulo locacao.
 */
public record HistoricoLocacaoDTO(
        Integer id,
        LocalDate dataInicio,
        LocalDate dataFim,
        boolean cancelada,
        long quantidadeItens,
        BigDecimal valorTotal
) {
}