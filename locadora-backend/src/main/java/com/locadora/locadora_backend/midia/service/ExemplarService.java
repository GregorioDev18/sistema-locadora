package com.locadora.locadora_backend.midia.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.midia.dto.ExemplarDTO;
import com.locadora.locadora_backend.midia.entity.Exemplar;
import com.locadora.locadora_backend.midia.entity.Midia;
import com.locadora.locadora_backend.midia.repository.ExemplarRepository;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class ExemplarService {

    private final ExemplarRepository exemplarRepository;
    private final MidiaService midiaService;

    public ExemplarService(ExemplarRepository exemplarRepository, MidiaService midiaService) {
        this.exemplarRepository = exemplarRepository;
        this.midiaService = midiaService;
    }

    @Transactional(readOnly = true)
    public List<ExemplarDTO> listarPorMidia(Integer midiaId) {
        midiaService.buscarEntidade(midiaId);

        return exemplarRepository.findByMidiaIdOrderByCodigoInterno(midiaId)
                .stream()
                .map(this::paraDTO)
                .toList();
    }

    /**
     * Exemplares disponíveis para locação (usado pelo módulo de locação).
     */
    @Transactional(readOnly = true)
    public List<ExemplarDTO> listarDisponiveisPorMidia(Integer midiaId) {
        midiaService.buscarEntidade(midiaId);

        return exemplarRepository.findByMidiaIdAndDisponivelTrueOrderByCodigoInterno(midiaId)
                .stream()
                .map(this::paraDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public ExemplarDTO buscarPorCodigo(Integer midiaId, Integer codigoInterno) {
        return paraDTO(buscarEntidadeDaMidia(midiaId, codigoInterno));
    }

    @Transactional
    public ExemplarDTO cadastrar(Integer midiaId, ExemplarDTO dto) {
        Midia midia = midiaService.buscarEntidade(midiaId);

        Exemplar exemplar = new Exemplar();
        exemplar.setMidia(midia);
        exemplar.setDisponivel(dto.getDisponivel());

        return paraDTO(exemplarRepository.save(exemplar));
    }

    @Transactional
    public ExemplarDTO alterar(Integer midiaId, Integer codigoInterno, ExemplarDTO dto) {
        Exemplar exemplar = buscarEntidadeDaMidia(midiaId, codigoInterno);

        exemplar.setDisponivel(dto.getDisponivel());

        return paraDTO(exemplarRepository.save(exemplar));
    }

    @Transactional
    public void excluir(Integer midiaId, Integer codigoInterno) {
        Exemplar exemplar = buscarEntidadeDaMidia(midiaId, codigoInterno);

        if (!exemplar.getDisponivel()) {
            throw new BusinessRuleException(
                    "Não é possível excluir o exemplar " + codigoInterno
                            + ", pois ele está indisponível (locado).");
        }

        if (exemplarRepository.contarItensLocacaoPorExemplar(codigoInterno) > 0) {
            throw new BusinessRuleException(
                    "Não é possível excluir o exemplar " + codigoInterno
                            + ", pois ele possui histórico de locações.");
        }

        exemplarRepository.delete(exemplar);
    }

    // ------------------------------------------------------------------
    // Métodos para uso do módulo de locação (Ana), chamados pelo service dela.
    // ------------------------------------------------------------------

    /**
     * Busca um exemplar pelo código interno, sem exigir a mídia.
     */
    @Transactional(readOnly = true)
    public Exemplar buscarEntidade(Integer codigoInterno) {
        return exemplarRepository.findById(codigoInterno)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Exemplar não encontrado com o código interno: " + codigoInterno));
    }

    /**
     * Marca o exemplar como locado. Lança 409 se ele já estiver indisponível.
     */
    @Transactional
    public void marcarIndisponivel(Integer codigoInterno) {
        Exemplar exemplar = buscarEntidade(codigoInterno);

        if (!exemplar.getDisponivel()) {
            throw new BusinessRuleException(
                    "O exemplar " + codigoInterno + " já está indisponível.");
        }

        exemplar.setDisponivel(false);
        exemplarRepository.save(exemplar);
    }

    /**
     * Marca o exemplar como devolvido. Lança 409 se ele já estiver disponível.
     */
    @Transactional
    public void marcarDisponivel(Integer codigoInterno) {
        Exemplar exemplar = buscarEntidade(codigoInterno);

        if (exemplar.getDisponivel()) {
            throw new BusinessRuleException(
                    "O exemplar " + codigoInterno + " já está disponível.");
        }

        exemplar.setDisponivel(true);
        exemplarRepository.save(exemplar);
    }

    private Exemplar buscarEntidadeDaMidia(Integer midiaId, Integer codigoInterno) {
        midiaService.buscarEntidade(midiaId);

        return exemplarRepository.findByCodigoInternoAndMidiaId(codigoInterno, midiaId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Exemplar " + codigoInterno + " não encontrado na mídia de ID: " + midiaId));
    }

    private ExemplarDTO paraDTO(Exemplar exemplar) {
        return new ExemplarDTO(
                exemplar.getCodigoInterno(),
                exemplar.getDisponivel(),
                exemplar.getMidia().getId(),
                exemplar.getMidia().getTitulo()
        );
    }
}
