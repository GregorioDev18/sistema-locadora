package com.locadora.locadora_backend.locacao.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Locação completa, com os itens.
 */
public record LocacaoResponseDTO(
        Integer id,
        Integer clienteId,
        String clienteNome,
        String clienteCpf,
        LocalDate dataInicio,
        LocalDate dataFim,
        long quantidadeDiarias,
        boolean cancelada,
        String situacao,
        boolean podeCancelar,
        List<ItemLocacaoDTO> itens,
        BigDecimal valorTotal
) {
}
