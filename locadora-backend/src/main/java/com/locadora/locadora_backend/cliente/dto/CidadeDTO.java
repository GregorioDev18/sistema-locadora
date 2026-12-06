package com.locadora.locadora_backend.cliente.dto;

public class CidadeDTO {

    private Integer id;
    private String nome;
    private Integer estadoId;
    private String estadoSigla;

    public CidadeDTO() {
    }

    public CidadeDTO(Integer id, String nome, Integer estadoId, String estadoSigla) {
        this.id = id;
        this.nome = nome;
        this.estadoId = estadoId;
        this.estadoSigla = estadoSigla;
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

    public Integer getEstadoId() {
        return estadoId;
    }

    public void setEstadoId(Integer estadoId) {
        this.estadoId = estadoId;
    }

    public String getEstadoSigla() {
        return estadoSigla;
    }

    public void setEstadoSigla(String estadoSigla) {
        this.estadoSigla = estadoSigla;
    }
}