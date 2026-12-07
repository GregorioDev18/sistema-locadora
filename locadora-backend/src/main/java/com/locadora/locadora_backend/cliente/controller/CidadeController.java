package com.locadora.locadora_backend.cliente.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.locadora.locadora_backend.cliente.dto.CidadeDTO;
import com.locadora.locadora_backend.cliente.service.CidadeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/cidades")
public class CidadeController {

    private final CidadeService cidadeService;

    public CidadeController(CidadeService cidadeService) {
        this.cidadeService = cidadeService;
    }

    @GetMapping
    public ResponseEntity<List<CidadeDTO>> listar(
            @RequestParam(required = false) Integer estadoId) {
        return ResponseEntity.ok(cidadeService.listar(estadoId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CidadeDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(cidadeService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<CidadeDTO> cadastrar(@Valid @RequestBody CidadeDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(cidadeService.cadastrar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CidadeDTO> alterar(
            @PathVariable Integer id,
            @Valid @RequestBody CidadeDTO dto) {
        return ResponseEntity.ok(cidadeService.alterar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        cidadeService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
