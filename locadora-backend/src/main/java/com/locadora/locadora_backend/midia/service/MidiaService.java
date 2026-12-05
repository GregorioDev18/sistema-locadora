package com.locadora.locadora_backend.midia.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.locadora.locadora_backend.catalogo.entity.Ator;
import com.locadora.locadora_backend.catalogo.entity.Genero;
import com.locadora.locadora_backend.catalogo.repository.AtorRepository;
import com.locadora.locadora_backend.catalogo.repository.GeneroRepository;
import com.locadora.locadora_backend.classificacao.entity.ClassificacaoEtaria;
import com.locadora.locadora_backend.classificacao.entity.ClassificacaoInterna;
import com.locadora.locadora_backend.classificacao.entity.Tipo;
import com.locadora.locadora_backend.classificacao.repository.ClassificacaoEtariaRepository;
import com.locadora.locadora_backend.classificacao.repository.ClassificacaoInternaRepository;
import com.locadora.locadora_backend.classificacao.repository.TipoRepository;
import com.locadora.locadora_backend.midia.dto.MidiaRequestDTO;
import com.locadora.locadora_backend.midia.dto.MidiaResponseDTO;
import com.locadora.locadora_backend.midia.entity.Midia;
import com.locadora.locadora_backend.midia.repository.ExemplarRepository;
import com.locadora.locadora_backend.midia.repository.MidiaRepository;
import com.locadora.locadora_backend.shared.exception.BusinessRuleException;
import com.locadora.locadora_backend.shared.exception.ResourceNotFoundException;

@Service
public class MidiaService {

    private final MidiaRepository midiaRepository;
    private final AtorRepository atorRepository;
    private final GeneroRepository generoRepository;
    private final ExemplarRepository exemplarRepository;
    private final TipoRepository tipoRepository;
    private final ClassificacaoEtariaRepository classificacaoEtariaRepository;
    private final ClassificacaoInternaRepository classificacaoInternaRepository;

    public MidiaService(
            MidiaRepository midiaRepository,
            AtorRepository atorRepository,
            GeneroRepository generoRepository,
            ExemplarRepository exemplarRepository,
            TipoRepository tipoRepository,
            ClassificacaoEtariaRepository classificacaoEtariaRepository,
            ClassificacaoInternaRepository classificacaoInternaRepository) {
        this.midiaRepository = midiaRepository;
        this.atorRepository = atorRepository;
        this.generoRepository = generoRepository;
        this.exemplarRepository = exemplarRepository;
        this.tipoRepository = tipoRepository;
        this.classificacaoEtariaRepository = classificacaoEtariaRepository;
        this.classificacaoInternaRepository = classificacaoInternaRepository;
    }

    @Transactional(readOnly = true)
    public List<MidiaResponseDTO> pesquisar(
            String titulo,
            Integer generoId,
            Integer atorId,
            Integer tipoId,
            Integer classificacaoEtariaId,
            Integer classificacaoInternaId,
            Integer anoLancamento) {

        String tituloFiltro = (titulo == null || titulo.isBlank()) ? null : titulo.trim();

        List<Midia> midias = midiaRepository.pesquisar(
                tituloFiltro,
                generoId,
                atorId,
                tipoId,
                classificacaoEtariaId,
                classificacaoInternaId,
                anoLancamento);

        if (midias.isEmpty()) {
            return List.of();
        }

        // Uma única consulta agrupada para as quantidades de exemplares de todas as mídias.
        Map<Integer, long[]> contagens = new HashMap<>();
        exemplarRepository.contarPorMidias(midias.stream().map(Midia::getId).toList())
                .forEach(linha -> contagens.put(
                        (Integer) linha[0],
                        new long[] {
                                ((Number) linha[1]).longValue(),
                                ((Number) linha[2]).longValue()
                        }));

        return midias.stream()
                .map(midia -> {
                    MidiaResponseDTO dto = paraResponseDTO(midia);
                    long[] contagem = contagens.getOrDefault(midia.getId(), new long[] { 0, 0 });
                    dto.setQuantidadeExemplares(contagem[0]);
                    dto.setQuantidadeDisponiveis(contagem[1]);
                    return dto;
                })
                .toList();
    }

    @Transactional(readOnly = true)
    public MidiaResponseDTO buscarPorId(Integer id) {
        return paraResponseDTOComContagem(buscarEntidade(id));
    }

    @Transactional
    public MidiaResponseDTO cadastrar(MidiaRequestDTO dto) {
        String codigoBarras = dto.getCodigoBarras().trim();

        if (midiaRepository.existsByCodigoBarras(codigoBarras)) {
            throw new BusinessRuleException(
                    "Já existe uma mídia cadastrada com o código de barras: " + codigoBarras);
        }

        Midia midia = new Midia();
        preencherEntidade(midia, dto);

        return paraResponseDTO(midiaRepository.save(midia));
    }

    @Transactional
    public MidiaResponseDTO alterar(Integer id, MidiaRequestDTO dto) {
        Midia midia = buscarEntidade(id);
        String codigoBarras = dto.getCodigoBarras().trim();

        if (midiaRepository.existsByCodigoBarrasAndIdNot(codigoBarras, id)) {
            throw new BusinessRuleException(
                    "Já existe outra mídia cadastrada com o código de barras: " + codigoBarras);
        }

        preencherEntidade(midia, dto);

        return paraResponseDTOComContagem(midiaRepository.save(midia));
    }

    @Transactional
    public void excluir(Integer id) {
        Midia midia = buscarEntidade(id);

        if (exemplarRepository.existsByMidiaId(id)) {
            throw new BusinessRuleException(
                    "Não é possível excluir a mídia, pois ela possui exemplares cadastrados.");
        }

        midiaRepository.delete(midia);
    }

    /**
     * Usado também pelo ExemplarService para garantir que a mídia existe.
     */
    @Transactional(readOnly = true)
    public Midia buscarEntidade(Integer id) {
        return midiaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Mídia não encontrada com o ID: " + id));
    }

    private void preencherEntidade(Midia midia, MidiaRequestDTO dto) {
        if (dto.getAtorPrincipalId().equals(dto.getAtorCoadjuvanteId())) {
            throw new BusinessRuleException(
                    "O ator principal e o ator coadjuvante devem ser diferentes.");
        }

        Ator atorPrincipal = buscarAtor(dto.getAtorPrincipalId(), "principal");
        Ator atorCoadjuvante = buscarAtor(dto.getAtorCoadjuvanteId(), "coadjuvante");
        Genero genero = generoRepository.findById(dto.getGeneroId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Gênero não encontrado com o ID: " + dto.getGeneroId()));

        Tipo tipo = tipoRepository.findById(dto.getTipoId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Tipo não encontrado com o ID: " + dto.getTipoId()));
        ClassificacaoEtaria classificacaoEtaria = classificacaoEtariaRepository
                .findById(dto.getClassificacaoEtariaId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Classificação etária não encontrada com o ID: " + dto.getClassificacaoEtariaId()));
        ClassificacaoInterna classificacaoInterna = classificacaoInternaRepository
                .findById(dto.getClassificacaoInternaId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Classificação interna não encontrada com o ID: " + dto.getClassificacaoInternaId()));

        midia.setTitulo(dto.getTitulo().trim());
        midia.setAnoLancamento(dto.getAnoLancamento());
        midia.setCodigoBarras(dto.getCodigoBarras().trim());
        midia.setDuracaoEmMinutos(dto.getDuracaoEmMinutos());
        midia.setAtorPrincipal(atorPrincipal);
        midia.setAtorCoadjuvante(atorCoadjuvante);
        midia.setGenero(genero);
        midia.setTipo(tipo);
        midia.setClassificacaoEtaria(classificacaoEtaria);
        midia.setClassificacaoInterna(classificacaoInterna);
    }

    private Ator buscarAtor(Integer id, String papel) {
        return atorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Ator " + papel + " não encontrado com o ID: " + id));
    }

    private MidiaResponseDTO paraResponseDTOComContagem(Midia midia) {
        MidiaResponseDTO dto = paraResponseDTO(midia);
        dto.setQuantidadeExemplares(exemplarRepository.countByMidiaId(midia.getId()));
        dto.setQuantidadeDisponiveis(exemplarRepository.countByMidiaIdAndDisponivelTrue(midia.getId()));
        return dto;
    }

    private MidiaResponseDTO paraResponseDTO(Midia midia) {
        MidiaResponseDTO dto = new MidiaResponseDTO();

        dto.setId(midia.getId());
        dto.setTitulo(midia.getTitulo());
        dto.setAnoLancamento(midia.getAnoLancamento());
        dto.setCodigoBarras(midia.getCodigoBarras());
        dto.setDuracaoEmMinutos(midia.getDuracaoEmMinutos());

        dto.setAtorPrincipalId(midia.getAtorPrincipal().getId());
        dto.setAtorPrincipalNome(nomeCompleto(midia.getAtorPrincipal()));

        dto.setAtorCoadjuvanteId(midia.getAtorCoadjuvante().getId());
        dto.setAtorCoadjuvanteNome(nomeCompleto(midia.getAtorCoadjuvante()));

        dto.setGeneroId(midia.getGenero().getId());
        dto.setGeneroDescricao(midia.getGenero().getDescricao());

        dto.setTipoId(midia.getTipo().getId());
        dto.setTipoDescricao(midia.getTipo().getDescricao());

        dto.setClassificacaoEtariaId(midia.getClassificacaoEtaria().getId());
        dto.setClassificacaoEtariaDescricao(midia.getClassificacaoEtaria().getDescricao());

        dto.setClassificacaoInternaId(midia.getClassificacaoInterna().getId());
        dto.setClassificacaoInternaDescricao(midia.getClassificacaoInterna().getDescricao());
        dto.setValorAluguel(midia.getClassificacaoInterna().getValorAluguel());

        return dto;
    }

    private String nomeCompleto(Ator ator) {
        return ator.getNome() + " " + ator.getSobrenome();
    }
}
