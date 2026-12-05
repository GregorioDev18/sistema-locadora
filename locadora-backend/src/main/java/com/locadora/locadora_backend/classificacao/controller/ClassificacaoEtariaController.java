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

import com.locadora.locadora_backend.classificacao.dto.ClassificacaoEtariaDTO;
import com.locadora.locadora_backend.classificacao.service.ClassificacaoEtariaService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/classificacoes-etarias")
public class ClassificacaoEtariaController {

    private final ClassificacaoEtariaService classificacaoEtariaService;

    public ClassificacaoEtariaController(ClassificacaoEtariaService classificacaoEtariaService) {
        this.classificacaoEtariaService = classificacaoEtariaService;
    }

    @GetMapping
    public ResponseEntity<List<ClassificacaoEtariaDTO>> listarTodos() {
        return ResponseEntity.ok(classificacaoEtariaService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ClassificacaoEtariaDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(classificacaoEtariaService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<ClassificacaoEtariaDTO> cadastrar(
            @Valid @RequestBody ClassificacaoEtariaDTO dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(classificacaoEtariaService.cadastrar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClassificacaoEtariaDTO> alterar(
            @PathVariable Integer id,
            @Valid @RequestBody ClassificacaoEtariaDTO dto) {

        return ResponseEntity.ok(classificacaoEtariaService.alterar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        classificacaoEtariaService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
