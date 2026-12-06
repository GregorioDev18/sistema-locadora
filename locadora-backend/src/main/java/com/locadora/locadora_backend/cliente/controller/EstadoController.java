package com.locadora.locadora_backend.cliente.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.locadora.locadora_backend.cliente.dto.CidadeDTO;
import com.locadora.locadora_backend.cliente.dto.EstadoDTO;
import com.locadora.locadora_backend.cliente.service.CidadeService;
import com.locadora.locadora_backend.cliente.service.EstadoService;

@RestController
@RequestMapping("/api/estados")
public class EstadoController {

    private final EstadoService estadoService;
    private final CidadeService cidadeService;

    public EstadoController(EstadoService estadoService, CidadeService cidadeService) {
        this.estadoService = estadoService;
        this.cidadeService = cidadeService;
    }

    @GetMapping
    public ResponseEntity<List<EstadoDTO>> listarTodos() {
        return ResponseEntity.ok(estadoService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EstadoDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(estadoService.buscarPorId(id));
    }

    @GetMapping("/{id}/cidades")
    public ResponseEntity<List<CidadeDTO>> listarCidades(@PathVariable Integer id) {
        return ResponseEntity.ok(cidadeService.listar(id));
    }
}