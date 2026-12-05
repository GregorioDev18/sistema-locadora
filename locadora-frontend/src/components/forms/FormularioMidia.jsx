import { useEffect, useState } from "react";

import { apiRequest } from "../../services/api";

function formatarValor(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function FormularioMidia({
  titulo,
  midiaInicial = {},
  somenteLeitura = false,
  onSalvar,
  onCancelar,
}) {
  const [tituloMidia, setTituloMidia] = useState(midiaInicial.titulo || "");
  const [anoLancamento, setAnoLancamento] = useState(midiaInicial.anoLancamento ?? "");
  const [codigoBarras, setCodigoBarras] = useState(midiaInicial.codigoBarras || "");
  const [duracaoEmMinutos, setDuracaoEmMinutos] = useState(midiaInicial.duracaoEmMinutos ?? "");
  const [atorPrincipalId, setAtorPrincipalId] = useState(midiaInicial.atorPrincipalId ?? "");
  const [atorCoadjuvanteId, setAtorCoadjuvanteId] = useState(midiaInicial.atorCoadjuvanteId ?? "");
  const [generoId, setGeneroId] = useState(midiaInicial.generoId ?? "");
  const [tipoId, setTipoId] = useState(midiaInicial.tipoId ?? "");
  const [classificacaoEtariaId, setClassificacaoEtariaId] = useState(midiaInicial.classificacaoEtariaId ?? "");
  const [classificacaoInternaId, setClassificacaoInternaId] = useState(midiaInicial.classificacaoInternaId ?? "");

  const [atores, setAtores] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [classificacoesEtarias, setClassificacoesEtarias] = useState([]);
  const [classificacoesInternas, setClassificacoesInternas] = useState([]);
  const [erroOpcoes, setErroOpcoes] = useState("");

  useEffect(() => {
    async function carregarOpcoes() {
      try {
        const [
          dadosAtores,
          dadosGeneros,
          dadosTipos,
          dadosEtarias,
          dadosInternas,
        ] = await Promise.all([
          apiRequest("/atores"),
          apiRequest("/generos"),
          apiRequest("/tipos"),
          apiRequest("/classificacoes-etarias"),
          apiRequest("/classificacoes-internas"),
        ]);
        setAtores(dadosAtores);
        setGeneros(dadosGeneros);
        setTipos(dadosTipos);
        setClassificacoesEtarias(dadosEtarias);
        setClassificacoesInternas(dadosInternas);
      } catch (error) {
        setErroOpcoes(error.message);
      }
    }

    carregarOpcoes();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    onSalvar({
      titulo: tituloMidia,
      anoLancamento: Number(anoLancamento),
      codigoBarras,
      duracaoEmMinutos: Number(duracaoEmMinutos),
      atorPrincipalId: Number(atorPrincipalId),
      atorCoadjuvanteId: Number(atorCoadjuvanteId),
      generoId: Number(generoId),
      tipoId: Number(tipoId),
      classificacaoEtariaId: Number(classificacaoEtariaId),
      classificacaoInternaId: Number(classificacaoInternaId),
    });
  }

  function nomeAtor(ator) {
    return `${ator.nome} ${ator.sobrenome}`;
  }

  return (
    <div className="tabela">
      <div className="card p-3">
        <div className="mb-3">
          <h2>{titulo}</h2>
        </div>

        {erroOpcoes && (
          <div className="alert alert-danger">
            Não foi possível carregar as opções do formulário: {erroOpcoes}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-8 mb-3">
              <label htmlFor="titulo" className="form-label">
                Título
              </label>
              <input
                type="text"
                id="titulo"
                className="form-control"
                value={tituloMidia}
                onChange={(event) => setTituloMidia(event.target.value)}
                maxLength={100}
                required
                readOnly={somenteLeitura}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="anoLancamento" className="form-label">
                Ano de lançamento
              </label>
              <input
                type="number"
                id="anoLancamento"
                className="form-control"
                value={anoLancamento}
                onChange={(event) => setAnoLancamento(event.target.value)}
                min={1888}
                max={2100}
                required
                readOnly={somenteLeitura}
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-8 mb-3">
              <label htmlFor="codigoBarras" className="form-label">
                Código de barras
              </label>
              <input
                type="text"
                id="codigoBarras"
                className="form-control"
                value={codigoBarras}
                onChange={(event) => setCodigoBarras(event.target.value)}
                pattern="\d{8,13}"
                title="De 8 a 13 dígitos numéricos"
                maxLength={13}
                required
                readOnly={somenteLeitura}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="duracaoEmMinutos" className="form-label">
                Duração (minutos)
              </label>
              <input
                type="number"
                id="duracaoEmMinutos"
                className="form-control"
                value={duracaoEmMinutos}
                onChange={(event) => setDuracaoEmMinutos(event.target.value)}
                min={1}
                required
                readOnly={somenteLeitura}
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="atorPrincipalId" className="form-label">
                Ator principal
              </label>
              <select
                id="atorPrincipalId"
                className="form-select"
                value={atorPrincipalId}
                onChange={(event) => setAtorPrincipalId(event.target.value)}
                required
                disabled={somenteLeitura}
              >
                <option value="">Selecione...</option>
                {atores.map((ator) => (
                  <option key={ator.id} value={ator.id}>
                    {nomeAtor(ator)}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="atorCoadjuvanteId" className="form-label">
                Ator coadjuvante
              </label>
              <select
                id="atorCoadjuvanteId"
                className="form-select"
                value={atorCoadjuvanteId}
                onChange={(event) => setAtorCoadjuvanteId(event.target.value)}
                required
                disabled={somenteLeitura}
              >
                <option value="">Selecione...</option>
                {atores.map((ator) => (
                  <option key={ator.id} value={ator.id}>
                    {nomeAtor(ator)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="generoId" className="form-label">
              Gênero
            </label>
            <select
              id="generoId"
              className="form-select"
              value={generoId}
              onChange={(event) => setGeneroId(event.target.value)}
              required
              disabled={somenteLeitura}
            >
              <option value="">Selecione...</option>
              {generos.map((genero) => (
                <option key={genero.id} value={genero.id}>
                  {genero.descricao}
                </option>
              ))}
            </select>
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="tipoId" className="form-label">
                Tipo
              </label>
              <select
                id="tipoId"
                className="form-select"
                value={tipoId}
                onChange={(event) => setTipoId(event.target.value)}
                required
                disabled={somenteLeitura}
              >
                <option value="">Selecione...</option>
                {tipos.map((tipo) => (
                  <option key={tipo.id} value={tipo.id}>
                    {tipo.descricao}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="classificacaoEtariaId" className="form-label">
                Classificação etária
              </label>
              <select
                id="classificacaoEtariaId"
                className="form-select"
                value={classificacaoEtariaId}
                onChange={(event) => setClassificacaoEtariaId(event.target.value)}
                required
                disabled={somenteLeitura}
              >
                <option value="">Selecione...</option>
                {classificacoesEtarias.map((classificacao) => (
                  <option key={classificacao.id} value={classificacao.id}>
                    {classificacao.descricao}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="classificacaoInternaId" className="form-label">
                Classificação interna
              </label>
              <select
                id="classificacaoInternaId"
                className="form-select"
                value={classificacaoInternaId}
                onChange={(event) => setClassificacaoInternaId(event.target.value)}
                required
                disabled={somenteLeitura}
              >
                <option value="">Selecione...</option>
                {classificacoesInternas.map((classificacao) => (
                  <option key={classificacao.id} value={classificacao.id}>
                    {classificacao.descricao} ({formatarValor(classificacao.valorAluguel)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!somenteLeitura && (
            <div className="d-flex gap-2 mb-3">
              <button type="submit" className="btn btn-danger btn-alterar">
                Salvar
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={onCancelar}
              >
                Cancelar
              </button>
            </div>
          )}
        </form>

        {somenteLeitura && (
          <div className="d-flex gap-2 mb-3">
            <button
              type="button"
              className="btn btn-danger btn-alterar"
              onClick={onSalvar}
            >
              Excluir
            </button>

            <button
              type="button"
              className="btn btn-danger"
              onClick={onCancelar}
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FormularioMidia;
