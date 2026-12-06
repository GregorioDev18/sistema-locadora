package com.locadora.locadora_backend.cliente.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.locadora.locadora_backend.cliente.entity.Estado;

public interface EstadoRepository extends JpaRepository<Estado, Integer> {

    List<Estado> findAllByOrderByNomeAsc();
}