import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import BotaoAdicionar from "../../../components/BotaoAdicionar";
import BotaoVoltar from "../../../components/BotaoVoltar";
import { apiRequest } from "../../../services/api";
import "../midia.css";

const FILTROS_INICIAIS = {
  titulo: "",
  generoId: "",
  atorId: "",
  anoLancamento: "",
  tipoId: "",
  classificacaoEtariaId: "",
  classificacaoInternaId: "",
};

function montarConsulta(filtros) {
  const params = new URLSearchParams();

  Object.entries(filtros).forEach(([campo, valor]) => {
    if (String(valor).trim() !== "") {
      params.append(campo, String(valor).trim());
    }
  });

  const consulta = params.toString();
  return consulta ? `/midias?${consulta}` : "/midias";
}

function PaginaMidias() {
  const navigate = useNavigate();

  const [midias, setMidias] = useState([]);
  const [atores, setAtores] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [tipos, setTipos] = useState([]);
  const [classificacoesEtarias, setClassificacoesEtarias] = useState([]);
  const [classificacoesInternas, setClassificacoesInternas] = useState([]);
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarMidias(filtrosAtuais) {
    try {
      const dados = await apiRequest(montarConsulta(filtrosAtuais));
      setMidias(dados);
      setErro("");
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    async function carregarDadosIniciais() {
      try {
        const [
          dadosMidias,
          dadosAtores,
          dadosGeneros,
          dadosTipos,
          dadosEtarias,
          dadosInternas,
        ] = await Promise.all([
          apiRequest("/midias"),
          apiRequest("/atores"),
          apiRequest("/generos"),
          apiRequest("/tipos"),
          apiRequest("/classificacoes-etarias"),
          apiRequest("/classificacoes-internas"),
        ]);
        setMidias(dadosMidias);
        setAtores(dadosAtores);
        setGeneros(dadosGeneros);
        setTipos(dadosTipos);
        setClassificacoesEtarias(dadosEtarias);
        setClassificacoesInternas(dadosInternas);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarDadosIniciais();
  }, []);

  function alterarFiltro(event) {
    const { name, value } = event.target;
    setFiltros((anteriores) => ({ ...anteriores, [name]: value }));
  }

  function pesquisar(event) {
    event.preventDefault();
    setCarregando(true);
    carregarMidias(filtros);
  }

  function limparFiltros() {
    setFiltros(FILTROS_INICIAIS);
    setCarregando(true);
    carregarMidias(FILTROS_INICIAIS);
  }

  return (
    <div className="pagina pagina-midias">
      <div className="tabela">
        <div className="card p-3">
          <div className="d-flex mb-3 justify-content-between align-items-center">
            <h2>Mídias</h2>
            <BotaoAdicionar link="/adicionar-midia" />
          </div>

          <form className="midia-filtros mb-3" onSubmit={pesquisar}>
            <div className="row g-2">
              <div className="col-md-4">
                <label htmlFor="filtroTitulo" className="form-label">
                  Título
                </label>
                <input
                  type="text"
                  id="filtroTitulo"
                  name="titulo"
                  className="form-control form-control-sm"
                  value={filtros.titulo}
                  onChange={alterarFiltro}
                />
              </div>

              <div className="col-md-3">
                <label htmlFor="filtroGenero" className="form-label">
                  Gênero
                </label>
                <select
                  id="filtroGenero"
                  name="generoId"
                  className="form-select form-select-sm"
                  value={filtros.generoId}
                  onChange={alterarFiltro}
                >
                  <option value="">Todos</option>
                  {generos.map((genero) => (
                    <option key={genero.id} value={genero.id}>
                      {genero.descricao}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <label htmlFor="filtroAtor" className="form-label">
                  Ator
                </label>
                <select
                  id="filtroAtor"
                  name="atorId"
                  className="form-select form-select-sm"
                  value={filtros.atorId}
                  onChange={alterarFiltro}
                >
                  <option value="">Todos</option>
                  {atores.map((ator) => (
                    <option key={ator.id} value={ator.id}>
                      {ator.nome} {ator.sobrenome}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-2">
                <label htmlFor="filtroAno" className="form-label">
                  Ano
                </label>
                <input
                  type="number"
                  id="filtroAno"
                  name="anoLancamento"
                  className="form-control form-control-sm"
                  value={filtros.anoLancamento}
                  onChange={alterarFiltro}
                />
              </div>

              <div className="col-md-3">
                <label htmlFor="filtroTipo" className="form-label">
                  Tipo
                </label>
                <select
                  id="filtroTipo"
                  name="tipoId"
                  className="form-select form-select-sm"
                  value={filtros.tipoId}
                  onChange={alterarFiltro}
                >
                  <option value="">Todos</option>
                  {tipos.map((tipo) => (
                    <option key={tipo.id} value={tipo.id}>
                      {tipo.descricao}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <label htmlFor="filtroEtaria" className="form-label">
                  Classificação etária
                </label>
                <select
                  id="filtroEtaria"
                  name="classificacaoEtariaId"
                  className="form-select form-select-sm"
                  value={filtros.classificacaoEtariaId}
                  onChange={alterarFiltro}
                >
                  <option value="">Todas</option>
                  {classificacoesEtarias.map((classificacao) => (
                    <option key={classificacao.id} value={classificacao.id}>
                      {classificacao.descricao}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <label htmlFor="filtroInterna" className="form-label">
                  Classificação interna
                </label>
                <select
                  id="filtroInterna"
                  name="classificacaoInternaId"
                  className="form-select form-select-sm"
                  value={filtros.classificacaoInternaId}
                  onChange={alterarFiltro}
                >
                  <option value="">Todas</option>
                  {classificacoesInternas.map((classificacao) => (
                    <option key={classificacao.id} value={classificacao.id}>
                      {classificacao.descricao}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3 d-flex align-items-end gap-2">
                <button type="submit" className="btn btn-danger btn-alterar btn-sm">
                  Pesquisar
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={limparFiltros}
                >
                  Limpar
                </button>
              </div>
            </div>
          </form>

          {erro && <div className="alert alert-danger">{erro}</div>}

          {carregando ? (
            <p className="text-center mt-4">Carregando mídias...</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Título</th>
                    <th>Ano</th>
                    <th>Tipo</th>
                    <th>Gênero</th>
                    <th>Ator principal</th>
                    <th className="text-center">Exemplares</th>
                    <th className="text-center">Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {midias.length > 0 ? (
                    midias.map((midia) => (
                      <tr key={midia.id}>
                        <td>{midia.id}</td>
                        <td>{midia.titulo}</td>
                        <td>{midia.anoLancamento}</td>
                        <td>{midia.tipoDescricao}</td>
                        <td>{midia.generoDescricao}</td>
                        <td>{midia.atorPrincipalNome}</td>
                        <td className="text-center">
                          <span
                            className={`badge ${
                              midia.quantidadeDisponiveis > 0
                                ? "text-bg-success"
                                : "text-bg-secondary"
                            }`}
                          >
                            {midia.quantidadeDisponiveis}/{midia.quantidadeExemplares} disponíveis
                          </span>
                        </td>
                        <td className="text-center text-nowrap">
                          <button
                            className="btn btn-dark me-2"
                            onClick={() => navigate(`/detalhes-midia/${midia.id}`)}
                          >
                            Detalhes
                          </button>

                          <button
                            className="btn btn-danger btn-alterar me-2"
                            onClick={() => navigate(`/alterar-midia/${midia.id}`)}
                          >
                            Alterar
                          </button>

                          <button
                            className="btn btn-danger"
                            onClick={() => navigate(`/excluir-midia/${midia.id}`)}
                          >
                            Excluir
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center">
                        Nenhum registro encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          <BotaoVoltar link="/" />
        </div>
      </div>
    </div>
  );
}

export default PaginaMidias;
