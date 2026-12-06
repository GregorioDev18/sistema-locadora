import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import BotaoVoltar from "../../components/BotaoVoltar";
import { apiRequest } from "../../services/api";
import BadgeSituacao from "./BadgeSituacao";
import { formatarData, formatarMoeda, SITUACOES } from "./utils";
import "./locacao.css";

const FILTROS_INICIAIS = {
  cliente: "",
  situacao: "",
  dataDe: "",
  dataAte: "",
};

function montarConsulta(filtros) {
  const params = new URLSearchParams();

  Object.entries(filtros).forEach(([campo, valor]) => {
    if (String(valor).trim() !== "") {
      params.append(campo, String(valor).trim());
    }
  });

  const consulta = params.toString();
  return consulta ? `/locacoes?${consulta}` : "/locacoes";
}

function PaginaLocacoes() {
  const navigate = useNavigate();

  const [locacoes, setLocacoes] = useState([]);
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarLocacoes(filtrosAtuais) {
    try {
      setLocacoes(await apiRequest(montarConsulta(filtrosAtuais)));
      setErro("");
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    apiRequest("/locacoes")
      .then(setLocacoes)
      .catch((error) => setErro(error.message))
      .finally(() => setCarregando(false));
  }, []);

  function alterarFiltro(event) {
    const { name, value } = event.target;
    setFiltros((anteriores) => ({ ...anteriores, [name]: value }));
  }

  function pesquisar(event) {
    event.preventDefault();
    setCarregando(true);
    carregarLocacoes(filtros);
  }

  function limparFiltros() {
    setFiltros(FILTROS_INICIAIS);
    setCarregando(true);
    carregarLocacoes(FILTROS_INICIAIS);
  }

  return (
    <div className="pagina pagina-locacoes">
      <div className="tabela">
        <div className="card p-3">
          <div className="d-flex mb-3 justify-content-between align-items-center">
            <h2>Locações</h2>
            <h5>
              <Link to="/nova-locacao">Nova locação</Link>
            </h5>
          </div>

          <form className="locacao-filtros mb-3" onSubmit={pesquisar}>
            <div className="row g-2">
              <div className="col-md-3">
                <label htmlFor="filtroCliente" className="form-label">Cliente (nome ou CPF)</label>
                <input
                  type="text"
                  id="filtroCliente"
                  name="cliente"
                  className="form-control form-control-sm"
                  value={filtros.cliente}
                  onChange={alterarFiltro}
                />
              </div>

              <div className="col-md-2">
                <label htmlFor="filtroSituacao" className="form-label">Situação</label>
                <select
                  id="filtroSituacao"
                  name="situacao"
                  className="form-select form-select-sm"
                  value={filtros.situacao}
                  onChange={alterarFiltro}
                >
                  <option value="">Todas</option>
                  <option value="ATIVA">Ativas (não canceladas)</option>
                  {Object.entries(SITUACOES).map(([valor, info]) => (
                    <option key={valor} value={valor}>{info.rotulo}</option>
                  ))}
                </select>
              </div>

              <div className="col-md-2">
                <label htmlFor="filtroDataDe" className="form-label">Início de</label>
                <input
                  type="date"
                  id="filtroDataDe"
                  name="dataDe"
                  className="form-control form-control-sm"
                  value={filtros.dataDe}
                  onChange={alterarFiltro}
                />
              </div>

              <div className="col-md-2">
                <label htmlFor="filtroDataAte" className="form-label">Início até</label>
                <input
                  type="date"
                  id="filtroDataAte"
                  name="dataAte"
                  className="form-control form-control-sm"
                  value={filtros.dataAte}
                  onChange={alterarFiltro}
                />
              </div>

              <div className="col-md-auto d-flex align-items-end gap-2">
                <button type="submit" className="btn btn-danger btn-alterar btn-sm">
                  Pesquisar
                </button>
                <button type="button" className="btn btn-danger btn-sm" onClick={limparFiltros}>
                  Limpar
                </button>
              </div>
            </div>
          </form>

          {erro && <div className="alert alert-danger">{erro}</div>}

          {carregando ? (
            <p className="text-center mt-4">Carregando locações...</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead>
                  <tr>
                    <th>Locação</th>
                    <th>Cliente</th>
                    <th>Início</th>
                    <th>Fim</th>
                    <th className="text-center">Itens</th>
                    <th className="text-end">Valor</th>
                    <th className="text-center">Situação</th>
                    <th className="text-center">Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {locacoes.length > 0 ? (
                    locacoes.map((locacao) => (
                      <tr key={locacao.id}>
                        <td>#{locacao.id}</td>
                        <td>
                          {locacao.clienteNome}
                          <div className="small text-secondary">{locacao.clienteCpf}</div>
                        </td>
                        <td>{formatarData(locacao.dataInicio)}</td>
                        <td>{formatarData(locacao.dataFim)}</td>
                        <td className="text-center">{locacao.quantidadeItens}</td>
                        <td className="text-end text-nowrap">{formatarMoeda(locacao.valorTotal)}</td>
                        <td className="text-center">
                          <BadgeSituacao situacao={locacao.situacao} />
                        </td>
                        <td className="text-center text-nowrap">
                          <button
                            className="btn btn-dark me-2"
                            onClick={() => navigate(`/detalhes-locacao/${locacao.id}`)}
                          >
                            Detalhes
                          </button>
                          <button
                            className="btn btn-success me-2"
                            disabled={!locacao.podeDevolver}
                            onClick={() => navigate(`/detalhes-locacao/${locacao.id}?acao=devolver`)}
                          >
                            Devolver
                          </button>
                          <button
                            className="btn btn-danger"
                            disabled={!locacao.podeCancelar}
                            onClick={() => navigate(`/detalhes-locacao/${locacao.id}?acao=cancelar`)}
                          >
                            Cancelar
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center">
                        Nenhuma locação encontrada.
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

export default PaginaLocacoes;
