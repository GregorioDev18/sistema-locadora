package com.locadora.locadora_backend.classificacao.controller;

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

import com.locadora.locadora_backend.classificacao.dto.ClassificacaoInternaDTO;
import com.locadora.locadora_backend.classificacao.service.ClassificacaoInternaService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/classificacoes-internas")
public class ClassificacaoInternaController {

    private final ClassificacaoInternaService classificacaoInternaService;

    public ClassificacaoInternaController(ClassificacaoInternaService classificacaoInternaService) {
        this.classificacaoInternaService = classificacaoInternaService;
    }

    @GetMapping
    public ResponseEntity<List<ClassificacaoInternaDTO>> listarTodos() {
        return ResponseEntity.ok(classificacaoInternaService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ClassificacaoInternaDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(classificacaoInternaService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<ClassificacaoInternaDTO> cadastrar(
            @Valid @RequestBody ClassificacaoInternaDTO dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(classificacaoInternaService.cadastrar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClassificacaoInternaDTO> alterar(
            @PathVariable Integer id,
            @Valid @RequestBody ClassificacaoInternaDTO dto) {

        return ResponseEntity.ok(classificacaoInternaService.alterar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        classificacaoInternaService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
