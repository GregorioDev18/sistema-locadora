package com.locadora.locadora_backend.locacao.dto;

import java.math.BigDecimal;

/**
 * Item de uma locação (um exemplar) com o valor cobrado.
 */
public record ItemLocacaoDTO(
        Integer exemplarCodigoInterno,
        Integer midiaId,
        String midiaTitulo,
        String tipoDescricao,
        String classificacaoInternaDescricao,
        BigDecimal valor
) {
}
