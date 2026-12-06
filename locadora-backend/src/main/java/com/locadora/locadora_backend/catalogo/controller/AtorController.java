package com.locadora.locadora_backend.catalogo.controller;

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

import com.locadora.locadora_backend.catalogo.dto.AtorDTO;
import com.locadora.locadora_backend.catalogo.service.AtorService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/atores")
public class AtorController {

    private final AtorService atorService;

    public AtorController(AtorService atorService) {
        this.atorService = atorService;
    }

    @GetMapping
    public ResponseEntity<List<AtorDTO>> listarTodos() {
        return ResponseEntity.ok(atorService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AtorDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(atorService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<AtorDTO> cadastrar(
            @Valid @RequestBody AtorDTO dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(atorService.cadastrar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AtorDTO> alterar(
            @PathVariable Integer id,
            @Valid @RequestBody AtorDTO dto) {

        return ResponseEntity.ok(atorService.alterar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        atorService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
