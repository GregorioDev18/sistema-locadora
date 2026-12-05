package com.locadora.locadora_backend.classificacao.entity;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "classificacao_interna")
public class ClassificacaoInterna {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "descricao", nullable = false, length = 45)
    private String descricao;

    @Column(name = "valor_aluguel", nullable = false, precision = 15, scale = 2)
    private BigDecimal valorAluguel;

    public ClassificacaoInterna() {
    }

    public ClassificacaoInterna(Integer id, String descricao, BigDecimal valorAluguel) {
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
