package com.locadora.locadora_backend.locacao.dto;

import java.math.BigDecimal;

public record ItemLocacaoDTO(
        Integer exemplarCodigoInterno,
        Integer midiaId,
        String midiaTitulo,
        BigDecimal valor
) {
}
