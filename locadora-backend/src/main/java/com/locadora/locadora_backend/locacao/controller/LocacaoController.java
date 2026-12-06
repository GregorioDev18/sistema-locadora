package com.locadora.locadora_backend.locacao.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.locadora.locadora_backend.locacao.dto.LocacaoRequestDTO;
import com.locadora.locadora_backend.locacao.dto.LocacaoResponseDTO;
import com.locadora.locadora_backend.locacao.dto.LocacaoResumoDTO;
import com.locadora.locadora_backend.locacao.service.LocacaoService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/locacoes")
public class LocacaoController {

    private final LocacaoService locacaoService;

    public LocacaoController(LocacaoService locacaoService) {
        this.locacaoService = locacaoService;
    }

    @GetMapping
    public ResponseEntity<List<LocacaoResumoDTO>> pesquisar(
            @RequestParam(required = false) Integer clienteId,
            @RequestParam(required = false) Boolean cancelada,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataDe,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataAte) {

        return ResponseEntity.ok(locacaoService.pesquisar(clienteId, cancelada, dataDe, dataAte));
    }

    @GetMapping("/{id}")
    public ResponseEntity<LocacaoResponseDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(locacaoService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<LocacaoResponseDTO> registrar(@Valid @RequestBody LocacaoRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(locacaoService.registrar(dto));
    }

    @PatchMapping("/{id}/cancelar")
    public ResponseEntity<LocacaoResponseDTO> cancelar(@PathVariable Integer id) {
        return ResponseEntity.ok(locacaoService.cancelar(id));
    }
}
