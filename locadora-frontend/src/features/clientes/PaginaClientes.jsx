import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import BotaoAdicionar from "../../components/BotaoAdicionar";
import BotaoVoltar from "../../components/BotaoVoltar";
import { apiRequest } from "../../services/api";
import { formatarData, mascararCpf } from "./formatadores";
import "./clientes.css";

const FILTROS_INICIAIS = {
  nome: "",
  cpf: "",
  estadoId: "",
  cidadeId: "",
};

function montarConsulta(filtros) {
  const params = new URLSearchParams();

  Object.entries(filtros).forEach(([campo, valor]) => {
    if (String(valor).trim() !== "") {
      params.append(campo, String(valor).trim());
    }
  });

  const consulta = params.toString();
  return consulta ? `/clientes?${consulta}` : "/clientes";
}

function PaginaClientes() {
  const navigate = useNavigate();

  const [clientes, setClientes] = useState([]);
  const [estados, setEstados] = useState([]);
  const [cidades, setCidades] = useState([]);
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarClientes(filtrosAtuais) {
    try {
      const dados = await apiRequest(montarConsulta(filtrosAtuais));
      setClientes(dados);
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
        const [dadosClientes, dadosEstados] = await Promise.all([
          apiRequest("/clientes"),
          apiRequest("/estados"),
        ]);
        setClientes(dadosClientes);
        setEstados(dadosEstados);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarDadosIniciais();
  }, []);

  useEffect(() => {
    if (!filtros.estadoId) return;

    apiRequest(`/estados/${filtros.estadoId}/cidades`)
      .then(setCidades)
      .catch((error) => setErro(error.message));
  }, [filtros.estadoId]);

  function alterarFiltro(event) {
    const { name, value } = event.target;

    setFiltros((anteriores) => {
      if (name === "cpf") {
        return { ...anteriores, cpf: mascararCpf(value) };
      }
      if (name === "estadoId") {
        return { ...anteriores, estadoId: value, cidadeId: "" };
      }
      return { ...anteriores, [name]: value };
    });
  }

  function pesquisar(event) {
    event.preventDefault();
    setCarregando(true);
    carregarClientes(filtros);
  }

  function limparFiltros() {
    setFiltros(FILTROS_INICIAIS);
    setCarregando(true);
    carregarClientes(FILTROS_INICIAIS);
  }

  return (
    <div className="pagina pagina-clientes">
      <div className="tabela">
        <div className="card p-3">
          <div className="d-flex mb-3 justify-content-between align-items-center">
            <h2>Clientes</h2>
            <div className="d-flex gap-4 align-items-center">
              <h5>
                <Link to="/estados">Estados</Link>
              </h5>
              <h5>
                <Link to="/cidades">Cidades</Link>
              </h5>
              <BotaoAdicionar link="/adicionar-cliente" />
            </div>
          </div>

          <form className="cliente-filtros mb-3" onSubmit={pesquisar}>
            <div className="row g-2">
              <div className="col-md-4">
                <label htmlFor="filtroNome" className="form-label">Nome</label>
                <input
                  type="text"
                  id="filtroNome"
                  name="nome"
                  className="form-control form-control-sm"
                  value={filtros.nome}
                  onChange={alterarFiltro}
                />
              </div>

              <div className="col-md-2">
                <label htmlFor="filtroCpf" className="form-label">CPF</label>
                <input
                  type="text"
                  id="filtroCpf"
                  name="cpf"
                  className="form-control form-control-sm"
                  placeholder="000.000.000-00"
                  value={filtros.cpf}
                  onChange={alterarFiltro}
                />
              </div>

              <div className="col-md-2">
                <label htmlFor="filtroEstado" className="form-label">Estado</label>
                <select
                  id="filtroEstado"
                  name="estadoId"
                  className="form-select form-select-sm"
                  value={filtros.estadoId}
                  onChange={alterarFiltro}
                >
                  <option value="">Todos</option>
                  {estados.map((estado) => (
                    <option key={estado.id} value={estado.id}>
                      {estado.sigla}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-2">
                <label htmlFor="filtroCidade" className="form-label">Cidade</label>
                <select
                  id="filtroCidade"
                  name="cidadeId"
                  className="form-select form-select-sm"
                  value={filtros.cidadeId}
                  onChange={alterarFiltro}
                  disabled={!filtros.estadoId}
                >
                  <option value="">Todas</option>
                  {(filtros.estadoId ? cidades : []).map((cidade) => (
                    <option key={cidade.id} value={cidade.id}>
                      {cidade.nome}
                    </option>
                  ))}
                </select>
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
            <p className="text-center mt-4">Carregando clientes...</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>CPF</th>
                    <th>E-mail</th>
                    <th>Nascimento</th>
                    <th>Cidade</th>
                    <th className="text-center">Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {clientes.length > 0 ? (
                    clientes.map((cliente) => (
                      <tr key={cliente.id}>
                        <td>{cliente.id}</td>
                        <td>{cliente.nomeCompleto}</td>
                        <td className="text-nowrap">{cliente.cpf}</td>
                        <td>{cliente.email}</td>
                        <td>{formatarData(cliente.dataNascimento)}</td>
                        <td>
                          {cliente.cidadeNome}/{cliente.estadoSigla}
                        </td>
                        <td className="text-center text-nowrap">
                          <button
                            className="btn btn-dark me-2"
                            onClick={() => navigate(`/detalhes-cliente/${cliente.id}`)}
                          >
                            Detalhes
                          </button>

                          <button
                            className="btn btn-danger btn-alterar me-2"
                            onClick={() => navigate(`/alterar-cliente/${cliente.id}`)}
                          >
                            Alterar
                          </button>

                          <button
                            className="btn btn-danger"
                            onClick={() => navigate(`/excluir-cliente/${cliente.id}`)}
                          >
                            Excluir
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="text-center">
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

export default PaginaClientes;