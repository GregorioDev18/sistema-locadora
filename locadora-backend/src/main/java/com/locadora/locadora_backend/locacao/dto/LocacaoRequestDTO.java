package com.locadora.locadora_backend.locacao.dto;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public record LocacaoRequestDTO(

        @NotNull(message = "O cliente é obrigatório.")
        Integer clienteId,

        @NotNull(message = "A data de início é obrigatória.")
        LocalDate dataInicio,

        @NotNull(message = "A data de fim é obrigatória.")
        LocalDate dataFim,

        @NotEmpty(message = "Selecione ao menos um exemplar.")
        List<@NotNull(message = "Código de exemplar inválido.") Integer> exemplares
) {
}
