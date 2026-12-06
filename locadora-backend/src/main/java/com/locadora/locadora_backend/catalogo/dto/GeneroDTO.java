package com.locadora.locadora_backend.catalogo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class GeneroDTO {

    private Integer id;

    @NotBlank(message = "A descrição do gênero é obrigatória.")
    @Size(max = 45, message = "A descrição deve ter no máximo 45 caracteres.")
    private String descricao;

    public GeneroDTO() {
    }

    public GeneroDTO(Integer id, String descricao) {
        this.id = id;
        this.descricao = descricao;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }
}