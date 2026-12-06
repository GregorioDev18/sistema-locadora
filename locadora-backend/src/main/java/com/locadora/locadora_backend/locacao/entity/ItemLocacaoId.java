package com.locadora.locadora_backend.locacao.entity;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/**
 * Chave composta da tabela item_locacao (locacao_id + exemplar_codigo_interno).
 */
@Embeddable
public class ItemLocacaoId implements Serializable {

    @Column(name = "locacao_id")
    private Integer locacaoId;

    @Column(name = "exemplar_codigo_interno")
    private Integer exemplarCodigoInterno;

    public ItemLocacaoId() {
    }

    public ItemLocacaoId(Integer locacaoId, Integer exemplarCodigoInterno) {
        this.locacaoId = locacaoId;
        this.exemplarCodigoInterno = exemplarCodigoInterno;
    }

    public Integer getLocacaoId() {
        return locacaoId;
    }

    public void setLocacaoId(Integer locacaoId) {
        this.locacaoId = locacaoId;
    }

    public Integer getExemplarCodigoInterno() {
        return exemplarCodigoInterno;
    }

    public void setExemplarCodigoInterno(Integer exemplarCodigoInterno) {
        this.exemplarCodigoInterno = exemplarCodigoInterno;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof ItemLocacaoId outro)) {
            return false;
        }
        return Objects.equals(locacaoId, outro.locacaoId)
                && Objects.equals(exemplarCodigoInterno, outro.exemplarCodigoInterno);
    }

    @Override
    public int hashCode() {
        return Objects.hash(locacaoId, exemplarCodigoInterno);
    }
}
