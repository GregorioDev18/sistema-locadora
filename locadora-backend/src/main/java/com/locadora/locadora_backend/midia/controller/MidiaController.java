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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.locadora.locadora_backend.midia.dto.MidiaRequestDTO;
import com.locadora.locadora_backend.midia.dto.MidiaResponseDTO;
import com.locadora.locadora_backend.midia.service.MidiaService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/midias")
public class MidiaController {

    private final MidiaService midiaService;

    public MidiaController(MidiaService midiaService) {
        this.midiaService = midiaService;
    }

    @GetMapping
    public ResponseEntity<List<MidiaResponseDTO>> listarTodos(
            @RequestParam(required = false) String titulo,
            @RequestParam(required = false) Integer generoId,
            @RequestParam(required = false) Integer atorId,
            @RequestParam(required = false) Integer tipoId,
            @RequestParam(required = false) Integer classificacaoEtariaId,
            @RequestParam(required = false) Integer classificacaoInternaId,
            @RequestParam(required = false) Integer anoLancamento) {

        return ResponseEntity.ok(midiaService.pesquisar(
                titulo,
                generoId,
                atorId,
                tipoId,
                classificacaoEtariaId,
                classificacaoInternaId,
                anoLancamento));
    }

    @GetMapping("/{id}")
    public ResponseEntity<MidiaResponseDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(midiaService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<MidiaResponseDTO> cadastrar(
            @Valid @RequestBody MidiaRequestDTO dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(midiaService.cadastrar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MidiaResponseDTO> alterar(
            @PathVariable Integer id,
            @Valid @RequestBody MidiaRequestDTO dto) {

        return ResponseEntity.ok(midiaService.alterar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        midiaService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
