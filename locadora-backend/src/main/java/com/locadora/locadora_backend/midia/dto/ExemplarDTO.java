package com.locadora.locadora_backend.midia.dto;

import jakarta.validation.constraints.NotNull;

public class ExemplarDTO {

    private Integer codigoInterno;

    @NotNull(message = "A disponibilidade do exemplar é obrigatória.")
    private Boolean disponivel;

    private Integer midiaId;

    private String midiaTitulo;

    public ExemplarDTO() {
    }

    public ExemplarDTO(Integer codigoInterno, Boolean disponivel, Integer midiaId, String midiaTitulo) {
        this.codigoInterno = codigoInterno;
        this.disponivel = disponivel;
        this.midiaId = midiaId;
        this.midiaTitulo = midiaTitulo;
    }

    public Integer getCodigoInterno() {
        return codigoInterno;
    }

    public void setCodigoInterno(Integer codigoInterno) {
        this.codigoInterno = codigoInterno;
    }

    public Boolean getDisponivel() {
        return disponivel;
    }

    public void setDisponivel(Boolean disponivel) {
        this.disponivel = disponivel;
    }

    public Integer getMidiaId() {
        return midiaId;
    }

    public void setMidiaId(Integer midiaId) {
        this.midiaId = midiaId;
    }

    public String getMidiaTitulo() {
        return midiaTitulo;
    }

    public void setMidiaTitulo(String midiaTitulo) {
        this.midiaTitulo = midiaTitulo;
    }
}
