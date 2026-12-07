package com.locadora.locadora_backend.cliente.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class CidadeDTO {

    private Integer id;

    @NotBlank(message = "O nome da cidade é obrigatório.")
    @Size(max = 30, message = "O nome da cidade deve ter no máximo 30 caracteres.")
    private String nome;

    @NotNull(message = "O estado da cidade é obrigatório.")
    private Integer estadoId;

    // Somente saída (preenchida pelo service).
    private String estadoSigla;

    public CidadeDTO() {
    }

    public CidadeDTO(Integer id, String nome, Integer estadoId, String estadoSigla) {
        this.id = id;
        this.nome = nome;
        this.estadoId = estadoId;
        this.estadoSigla = estadoSigla;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Integer getEstadoId() {
        return estadoId;
    }

    public void setEstadoId(Integer estadoId) {
        this.estadoId = estadoId;
    }

    public String getEstadoSigla() {
        return estadoSigla;
    }

    public void setEstadoSigla(String estadoSigla) {
        this.estadoSigla = estadoSigla;
    }
}
