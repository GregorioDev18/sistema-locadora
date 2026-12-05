package com.locadora.locadora_backend.midia.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public class MidiaRequestDTO {

    @NotBlank(message = "O título da mídia é obrigatório.")
    @Size(max = 100, message = "O título deve ter no máximo 100 caracteres.")
    private String titulo;

    @NotNull(message = "O ano de lançamento é obrigatório.")
    @Min(value = 1888, message = "O ano de lançamento deve ser a partir de 1888.")
    @Max(value = 2100, message = "O ano de lançamento deve ser até 2100.")
    private Integer anoLancamento;

    @NotBlank(message = "O código de barras é obrigatório.")
    @Pattern(regexp = "\\d{8,13}", message = "O código de barras deve conter de 8 a 13 dígitos numéricos.")
    private String codigoBarras;

    @NotNull(message = "A duração em minutos é obrigatória.")
    @Positive(message = "A duração em minutos deve ser maior que zero.")
    private Integer duracaoEmMinutos;

    @NotNull(message = "O ator principal é obrigatório.")
    private Integer atorPrincipalId;

    @NotNull(message = "O ator coadjuvante é obrigatório.")
    private Integer atorCoadjuvanteId;

    @NotNull(message = "O gênero é obrigatório.")
    private Integer generoId;

    @NotNull(message = "A classificação etária é obrigatória.")
    private Integer classificacaoEtariaId;

    @NotNull(message = "O tipo é obrigatório.")
    private Integer tipoId;

    @NotNull(message = "A classificação interna é obrigatória.")
    private Integer classificacaoInternaId;

    public MidiaRequestDTO() {
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public Integer getAnoLancamento() {
        return anoLancamento;
    }

    public void setAnoLancamento(Integer anoLancamento) {
        this.anoLancamento = anoLancamento;
    }

    public String getCodigoBarras() {
        return codigoBarras;
    }

    public void setCodigoBarras(String codigoBarras) {
        this.codigoBarras = codigoBarras;
    }

    public Integer getDuracaoEmMinutos() {
        return duracaoEmMinutos;
    }

    public void setDuracaoEmMinutos(Integer duracaoEmMinutos) {
        this.duracaoEmMinutos = duracaoEmMinutos;
    }

    public Integer getAtorPrincipalId() {
        return atorPrincipalId;
    }

    public void setAtorPrincipalId(Integer atorPrincipalId) {
        this.atorPrincipalId = atorPrincipalId;
    }

    public Integer getAtorCoadjuvanteId() {
        return atorCoadjuvanteId;
    }

    public void setAtorCoadjuvanteId(Integer atorCoadjuvanteId) {
        this.atorCoadjuvanteId = atorCoadjuvanteId;
    }

    public Integer getGeneroId() {
        return generoId;
    }

    public void setGeneroId(Integer generoId) {
        this.generoId = generoId;
    }

    public Integer getClassificacaoEtariaId() {
        return classificacaoEtariaId;
    }

    public void setClassificacaoEtariaId(Integer classificacaoEtariaId) {
        this.classificacaoEtariaId = classificacaoEtariaId;
    }

    public Integer getTipoId() {
        return tipoId;
    }

    public void setTipoId(Integer tipoId) {
        this.tipoId = tipoId;
    }

    public Integer getClassificacaoInternaId() {
        return classificacaoInternaId;
    }

    public void setClassificacaoInternaId(Integer classificacaoInternaId) {
        this.classificacaoInternaId = classificacaoInternaId;
    }
}
