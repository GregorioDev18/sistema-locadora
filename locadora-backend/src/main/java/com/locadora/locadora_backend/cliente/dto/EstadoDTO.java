package com.locadora.locadora_backend.cliente.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class EstadoDTO {

    private Integer id;

    @NotBlank(message = "O nome do estado é obrigatório.")
    @Size(max = 30, message = "O nome do estado deve ter no máximo 30 caracteres.")
    private String nome;

    @NotBlank(message = "A sigla do estado é obrigatória.")
    @Pattern(regexp = "^[A-Za-z]{2}$", message = "A sigla deve ter exatamente 2 letras.")
    private String sigla;

    public EstadoDTO() {
    }

    public EstadoDTO(Integer id, String nome, String sigla) {
        this.id = id;
        this.nome = nome;
        this.sigla = sigla;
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

    public String getSigla() {
        return sigla;
    }

    public void setSigla(String sigla) {
        this.sigla = sigla;
    }
}
