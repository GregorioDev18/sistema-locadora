import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import BotaoVoltar from "../../components/BotaoVoltar";
import { apiRequest } from "../../services/api";
import BadgeSituacao from "./BadgeSituacao";
import { formatarData, formatarMoeda } from "./utils";
import "./locacao.css";

const FILTROS_INICIAIS = {
  clienteId: "",
  cancelada: "",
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
  const [clientes, setClientes] = useState([]);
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
    async function carregarDadosIniciais() {
      try {
        const [dadosLocacoes, dadosClientes] = await Promise.all([
          apiRequest("/locacoes"),
          apiRequest("/clientes"),
        ]);
        setLocacoes(dadosLocacoes);
        setClientes(dadosClientes);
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
                <label htmlFor="filtroCliente" className="form-label">Cliente</label>
                <select
                  id="filtroCliente"
                  name="clienteId"
                  className="form-select form-select-sm"
                  value={filtros.clienteId}
                  onChange={alterarFiltro}
                >
                  <option value="">Todos</option>
                  {clientes.map((cliente) => (
                    <option key={cliente.id} value={cliente.id}>
                      {cliente.nomeCompleto} ({cliente.cpf})
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-2">
                <label htmlFor="filtroSituacao" className="form-label">Situação</label>
                <select
                  id="filtroSituacao"
                  name="cancelada"
                  className="form-select form-select-sm"
                  value={filtros.cancelada}
                  onChange={alterarFiltro}
                >
                  <option value="">Todas</option>
                  <option value="false">Não canceladas</option>
                  <option value="true">Canceladas</option>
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
                    <th>Nº</th>
                    <th>Cliente</th>
                    <th>Início</th>
                    <th>Fim</th>
                    <th className="text-center">Itens</th>
                    <th className="text-end">Valor total</th>
                    <th className="text-center">Situação</th>
                    <th className="text-center">Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {locacoes.length > 0 ? (
                    locacoes.map((locacao) => (
                      <tr key={locacao.id}>
                        <td>#{locacao.id}</td>
                        <td>{locacao.clienteNome}</td>
                        <td>{formatarData(locacao.dataInicio)}</td>
                        <td>{formatarData(locacao.dataFim)}</td>
                        <td className="text-center">{locacao.quantidadeItens}</td>
                        <td className="text-end">{formatarMoeda(locacao.valorTotal)}</td>
                        <td className="text-center">
                          <BadgeSituacao situacao={locacao.situacao} />
                        </td>
                        <td className="text-center">
                          <button
                            className="btn btn-dark"
                            onClick={() => navigate(`/detalhes-locacao/${locacao.id}`)}
                          >
                            Detalhes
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
