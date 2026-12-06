package com.locadora.locadora_backend.locacao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.locadora.locadora_backend.locacao.entity.ItemLocacao;
import com.locadora.locadora_backend.locacao.entity.ItemLocacaoId;

public interface ItemLocacaoRepository extends JpaRepository<ItemLocacao, ItemLocacaoId> {
}
