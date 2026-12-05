package com.locadora.locadora_backend.midia.dto;

import java.math.BigDecimal;

public class MidiaResponseDTO {

    private Integer id;
    private String titulo;
    private Integer anoLancamento;
    private String codigoBarras;
    private Integer duracaoEmMinutos;

    private Integer atorPrincipalId;
    private String atorPrincipalNome;

    private Integer atorCoadjuvanteId;
    private String atorCoadjuvanteNome;

    private Integer generoId;
    private String generoDescricao;

    private Integer classificacaoEtariaId;
    private String classificacaoEtariaDescricao;

    private Integer tipoId;
    private String tipoDescricao;

    private Integer classificacaoInternaId;
    private String classificacaoInternaDescricao;
    private BigDecimal valorAluguel;

    private long quantidadeExemplares;
    private long quantidadeDisponiveis;

    public MidiaResponseDTO() {
    }

    public String getClassificacaoEtariaDescricao() {
        return classificacaoEtariaDescricao;
    }

    public void setClassificacaoEtariaDescricao(String classificacaoEtariaDescricao) {
        this.classificacaoEtariaDescricao = classificacaoEtariaDescricao;
    }

    public String getTipoDescricao() {
        return tipoDescricao;
    }

    public void setTipoDescricao(String tipoDescricao) {
        this.tipoDescricao = tipoDescricao;
    }

    public String getClassificacaoInternaDescricao() {
        return classificacaoInternaDescricao;
    }

    public void setClassificacaoInternaDescricao(String classificacaoInternaDescricao) {
        this.classificacaoInternaDescricao = classificacaoInternaDescricao;
    }

    public BigDecimal getValorAluguel() {
        return valorAluguel;
    }

    public void setValorAluguel(BigDecimal valorAluguel) {
        this.valorAluguel = valorAluguel;
    }

    public long getQuantidadeExemplares() {
        return quantidadeExemplares;
    }

    public void setQuantidadeExemplares(long quantidadeExemplares) {
        this.quantidadeExemplares = quantidadeExemplares;
    }

    public long getQuantidadeDisponiveis() {
        return quantidadeDisponiveis;
    }

    public void setQuantidadeDisponiveis(long quantidadeDisponiveis) {
        this.quantidadeDisponiveis = quantidadeDisponiveis;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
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

    public String getAtorPrincipalNome() {
        return atorPrincipalNome;
    }

    public void setAtorPrincipalNome(String atorPrincipalNome) {
        this.atorPrincipalNome = atorPrincipalNome;
    }

    public Integer getAtorCoadjuvanteId() {
        return atorCoadjuvanteId;
    }

    public void setAtorCoadjuvanteId(Integer atorCoadjuvanteId) {
        this.atorCoadjuvanteId = atorCoadjuvanteId;
    }

    public String getAtorCoadjuvanteNome() {
        return atorCoadjuvanteNome;
    }

    public void setAtorCoadjuvanteNome(String atorCoadjuvanteNome) {
        this.atorCoadjuvanteNome = atorCoadjuvanteNome;
    }

    public Integer getGeneroId() {
        return generoId;
    }

    public void setGeneroId(Integer generoId) {
        this.generoId = generoId;
    }

    public String getGeneroDescricao() {
        return generoDescricao;
    }

    public void setGeneroDescricao(String generoDescricao) {
        this.generoDescricao = generoDescricao;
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
