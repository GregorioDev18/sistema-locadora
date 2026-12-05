package com.locadora.locadora_backend.classificacao.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class TipoDTO {

    private Integer id;

    @NotBlank(message = "A descrição do tipo é obrigatória.")
    @Size(max = 45, message = "A descrição deve ter no máximo 45 caracteres.")
    private String descricao;

    public TipoDTO() {
    }

    public TipoDTO(Integer id, String descricao) {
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
