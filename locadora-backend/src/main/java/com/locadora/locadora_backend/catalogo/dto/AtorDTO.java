package com.locadora.locadora_backend.catalogo.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AtorDTO {

    private Integer id;

    @NotBlank(message = "O nome do ator é obrigatório.")
    @Size(max = 45, message = "O nome deve ter no máximo 45 caracteres.")
    private String nome;

    @NotBlank(message = "O sobrenome do ator é obrigatório.")
    @Size(max = 45, message = "O sobrenome deve ter no máximo 45 caracteres.")
    private String sobrenome;

    private LocalDate dataEstreia;

    public AtorDTO() {
    }

    public AtorDTO(Integer id, String nome, String sobrenome, LocalDate dataEstreia) {
        this.id = id;
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.dataEstreia = dataEstreia;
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

    public String getSobrenome() {
        return sobrenome;
    }

    public void setSobrenome(String sobrenome) {
        this.sobrenome = sobrenome;
    }

    public LocalDate getDataEstreia() {
        return dataEstreia;
    }

    public void setDataEstreia(LocalDate dataEstreia) {
        this.dataEstreia = dataEstreia;
    }
}
