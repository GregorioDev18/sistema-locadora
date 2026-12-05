package com.locadora.locadora_backend.classificacao.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class ClassificacaoInternaDTO {

    private Integer id;

    @NotBlank(message = "A descrição da classificação interna é obrigatória.")
    @Size(max = 45, message = "A descrição deve ter no máximo 45 caracteres.")
    private String descricao;

    @NotNull(message = "O valor do aluguel é obrigatório.")
    @DecimalMin(value = "0.01", message = "O valor do aluguel deve ser maior que zero.")
    @Digits(integer = 13, fraction = 2, message = "O valor do aluguel deve ter no máximo 2 casas decimais.")
    private BigDecimal valorAluguel;

    public ClassificacaoInternaDTO() {
    }

    public ClassificacaoInternaDTO(Integer id, String descricao, BigDecimal valorAluguel) {
        this.id = id;
        this.descricao = descricao;
        this.valorAluguel = valorAluguel;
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

    public BigDecimal getValorAluguel() {
        return valorAluguel;
    }

    public void setValorAluguel(BigDecimal valorAluguel) {
        this.valorAluguel = valorAluguel;
    }
}
