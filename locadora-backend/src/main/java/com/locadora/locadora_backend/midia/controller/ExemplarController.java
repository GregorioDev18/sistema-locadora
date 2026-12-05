package com.locadora.locadora_backend.midia.controller;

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
import org.springframework.web.bind.annotation.RestController;

import com.locadora.locadora_backend.midia.dto.ExemplarDTO;
import com.locadora.locadora_backend.midia.service.ExemplarService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/midias/{midiaId}/exemplares")
public class ExemplarController {

    private final ExemplarService exemplarService;

    public ExemplarController(ExemplarService exemplarService) {
        this.exemplarService = exemplarService;
    }

    @GetMapping
    public ResponseEntity<List<ExemplarDTO>> listarTodos(@PathVariable Integer midiaId) {
        return ResponseEntity.ok(exemplarService.listarPorMidia(midiaId));
    }

    @GetMapping("/disponiveis")
    public ResponseEntity<List<ExemplarDTO>> listarDisponiveis(@PathVariable Integer midiaId) {
        return ResponseEntity.ok(exemplarService.listarDisponiveisPorMidia(midiaId));
    }

    @GetMapping("/{codigoInterno}")
    public ResponseEntity<ExemplarDTO> buscarPorCodigo(
            @PathVariable Integer midiaId,
            @PathVariable Integer codigoInterno) {

        return ResponseEntity.ok(exemplarService.buscarPorCodigo(midiaId, codigoInterno));
    }

    @PostMapping
    public ResponseEntity<ExemplarDTO> cadastrar(
            @PathVariable Integer midiaId,
            @Valid @RequestBody ExemplarDTO dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(exemplarService.cadastrar(midiaId, dto));
    }

    @PutMapping("/{codigoInterno}")
    public ResponseEntity<ExemplarDTO> alterar(
            @PathVariable Integer midiaId,
            @PathVariable Integer codigoInterno,
            @Valid @RequestBody ExemplarDTO dto) {

        return ResponseEntity.ok(exemplarService.alterar(midiaId, codigoInterno, dto));
    }

    @DeleteMapping("/{codigoInterno}")
    public ResponseEntity<Void> excluir(
            @PathVariable Integer midiaId,
            @PathVariable Integer codigoInterno) {

        exemplarService.excluir(midiaId, codigoInterno);
        return ResponseEntity.noContent().build();
    }
}
