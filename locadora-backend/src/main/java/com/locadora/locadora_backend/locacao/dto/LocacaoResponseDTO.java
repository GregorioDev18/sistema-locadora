package com.locadora.locadora_backend.locacao.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * Dados de uma locação devolvidos pela API.
 *
 * situacao: CANCELADA, DEVOLVIDA, AGENDADA (ainda não começou),
 * EM_ANDAMENTO ou ATRASADA (prazo vencido e exemplares não devolvidos).
 * itens: preenchido apenas na consulta por ID (na listagem vem vazio).
 */
public record LocacaoResponseDTO(
        Integer id,
        LocalDate dataInicio,
        LocalDate dataFim,
        boolean cancelada,
        String situacao,
        boolean podeCancelar,
        boolean podeDevolver,
        Integer clienteId,
        String clienteNome,
        String clienteCpf,
        int quantidadeItens,
        BigDecimal valorTotal,
        List<ItemLocacaoDTO> itens
) {
}
