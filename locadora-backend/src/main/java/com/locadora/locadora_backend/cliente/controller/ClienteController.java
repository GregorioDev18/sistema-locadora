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

import com.locadora.locadora_backend.cliente.dto.ClienteRequestDTO;
import com.locadora.locadora_backend.cliente.dto.ClienteResponseDTO;
import com.locadora.locadora_backend.cliente.dto.HistoricoLocacaoDTO;
import com.locadora.locadora_backend.cliente.service.ClienteService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/clientes")
public class ClienteController {

    private final ClienteService clienteService;

    public ClienteController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @GetMapping
    public ResponseEntity<List<ClienteResponseDTO>> listarTodos(
            @RequestParam(required = false) String nome,
            @RequestParam(required = false) String cpf,
            @RequestParam(required = false) Integer estadoId,
            @RequestParam(required = false) Integer cidadeId) {

        return ResponseEntity.ok(clienteService.pesquisar(nome, cpf, estadoId, cidadeId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ClienteResponseDTO> buscarPorId(@PathVariable Integer id) {
        return ResponseEntity.ok(clienteService.buscarPorId(id));
    }

    @GetMapping("/{id}/locacoes")
    public ResponseEntity<List<HistoricoLocacaoDTO>> historicoLocacoes(@PathVariable Integer id) {
        return ResponseEntity.ok(clienteService.historicoLocacoes(id));
    }

    @PostMapping
    public ResponseEntity<ClienteResponseDTO> cadastrar(
            @Valid @RequestBody ClienteRequestDTO dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(clienteService.cadastrar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClienteResponseDTO> alterar(
            @PathVariable Integer id,
            @Valid @RequestBody ClienteRequestDTO dto) {

        return ResponseEntity.ok(clienteService.alterar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        clienteService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}