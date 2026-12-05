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

import com.locadora.locadora_backend.classificacao.dto.TipoDTO;
import com.locadora.locadora_backend.classificacao.service.TipoService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/tipos")
public class TipoController {

    private final TipoService tipoService;

    public TipoController(TipoService tipoService) {
        this.tipoService = tipoService;
    }

    @GetMapping
    public ResponseEntity<List<TipoDTO>> listarTodos() {
        return ResponseEntity.ok(tipoService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TipoDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(tipoService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<TipoDTO> cadastrar(
            @Valid @RequestBody TipoDTO dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(tipoService.cadastrar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TipoDTO> alterar(
            @PathVariable Integer id,
            @Valid @RequestBody TipoDTO dto) {

        return ResponseEntity.ok(tipoService.alterar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        tipoService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
