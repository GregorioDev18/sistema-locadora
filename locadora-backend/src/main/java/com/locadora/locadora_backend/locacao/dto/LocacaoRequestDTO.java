package com.locadora.locadora_backend.locacao.dto;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public class LocacaoRequestDTO {

    @NotNull(message = "O cliente é obrigatório.")
    private Integer clienteId;

    @NotNull(message = "A data de início é obrigatória.")
    private LocalDate dataInicio;

    @NotNull(message = "A data de fim é obrigatória.")
    private LocalDate dataFim;

    @NotEmpty(message = "Informe ao menos um exemplar para a locação.")
    private List<@NotNull(message = "Código de exemplar inválido.") Integer> exemplares;

    public LocacaoRequestDTO() {
    }

    public Integer getClienteId() {
        return clienteId;
    }

    public void setClienteId(Integer clienteId) {
        this.clienteId = clienteId;
    }

    public LocalDate getDataInicio() {
        return dataInicio;
    }

    public void setDataInicio(LocalDate dataInicio) {
        this.dataInicio = dataInicio;
    }

    public LocalDate getDataFim() {
        return dataFim;
    }

    public void setDataFim(LocalDate dataFim) {
        this.dataFim = dataFim;
    }

    public List<Integer> getExemplares() {
        return exemplares;
    }

    public void setExemplares(List<Integer> exemplares) {
        this.exemplares = exemplares;
    }
}
