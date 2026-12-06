package com.locadora.locadora_backend.locacao.entity;

import java.math.BigDecimal;

import com.locadora.locadora_backend.midia.entity.Exemplar;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.Table;

@Entity
@Table(name = "item_locacao")
public class ItemLocacao {

    @EmbeddedId
    private ItemLocacaoId id = new ItemLocacaoId();

    @MapsId("locacaoId")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "locacao_id", nullable = false)
    private Locacao locacao;

    @MapsId("exemplarCodigoInterno")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "exemplar_codigo_interno", nullable = false)
    private Exemplar exemplar;

    @Column(name = "valor", nullable = false, precision = 15, scale = 2)
    private BigDecimal valor;

    public ItemLocacao() {
    }

    public ItemLocacao(Locacao locacao, Exemplar exemplar, BigDecimal valor) {
        this.id = new ItemLocacaoId(locacao.getId(), exemplar.getCodigoInterno());
        this.locacao = locacao;
        this.exemplar = exemplar;
        this.valor = valor;
    }

    public ItemLocacaoId getId() {
        return id;
    }

    public void setId(ItemLocacaoId id) {
        this.id = id;
    }

    public Locacao getLocacao() {
        return locacao;
    }

    public void setLocacao(Locacao locacao) {
        this.locacao = locacao;
    }

    public Exemplar getExemplar() {
        return exemplar;
    }

    public void setExemplar(Exemplar exemplar) {
        this.exemplar = exemplar;
    }

    public BigDecimal getValor() {
        return valor;
    }

    public void setValor(BigDecimal valor) {
        this.valor = valor;
    }
}
