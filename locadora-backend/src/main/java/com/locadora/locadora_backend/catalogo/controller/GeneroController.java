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

import com.locadora.locadora_backend.catalogo.dto.GeneroDTO;
import com.locadora.locadora_backend.catalogo.service.GeneroService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/generos")
public class GeneroController {

    private final GeneroService generoService;

    public GeneroController(GeneroService generoService) {
        this.generoService = generoService;
    }

    @GetMapping
    public ResponseEntity<List<GeneroDTO>> listarTodos() {
        return ResponseEntity.ok(generoService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<GeneroDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(generoService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<GeneroDTO> cadastrar(
            @Valid @RequestBody GeneroDTO dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(generoService.cadastrar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<GeneroDTO> alterar(
            @PathVariable Integer id,
            @Valid @RequestBody GeneroDTO dto) {

        return ResponseEntity.ok(generoService.alterar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        generoService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
