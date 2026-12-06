import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import BotaoVoltar from "../../components/BotaoVoltar";
import { apiRequest } from "../../services/api";
import { formatarMoeda, hojeIso, somarDias } from "./utils";
import "./locacao.css";

function somenteDigitos(valor) {
  return String(valor ?? "").replace(/\D/g, "");
}

function NovaLocacao() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Cliente
  const [clientes, setClientes] = useState([]);
  const [buscaCliente, setBuscaCliente] = useState("");
  const [clienteId, setClienteId] = useState(searchParams.get("clienteId") ?? "");

  // Período
  const [dataInicio, setDataInicio] = useState(hojeIso());
  const [dataFim, setDataFim] = useState(somarDias(hojeIso(), 1));

  // Mídias e exemplares
  const [titulo, setTitulo] = useState("");
  const [midias, setMidias] = useState([]);
  const [midiaAtiva, setMidiaAtiva] = useState(null);
  const [exemplaresDisponiveis, setExemplaresDisponiveis] = useState([]);
  const [carregandoExemplares, setCarregandoExemplares] = useState(false);

  // Itens escolhidos
  const [itens, setItens] = useState([]);

  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    Promise.all([apiRequest("/clientes"), apiRequest("/midias")])
      .then(([dadosClientes, dadosMidias]) => {
        setClientes(dadosClientes);
        setMidias(dadosMidias);
      })
      .catch((error) => setErro(error.message));
  }, []);

  const clientesFiltrados = useMemo(() => {
    const termo = buscaCliente.trim().toLowerCase();
    if (!termo) return clientes;
    const digitos = somenteDigitos(termo);

    return clientes.filter(
      (cliente) =>
        cliente.nomeCompleto.toLowerCase().includes(termo) ||
        (digitos && somenteDigitos(cliente.cpf).includes(digitos))
    );
  }, [clientes, buscaCliente]);

  // Valor do item = valor de aluguel da classificação interna (igual ao backend)
  const total = itens.reduce((soma, item) => soma + item.valorAluguel, 0);
  const codigosEscolhidos = new Set(itens.map((item) => item.codigoInterno));

  async function pesquisarMidias(event) {
    event.preventDefault();
    try {
      const consulta = titulo.trim() ? `/midias?titulo=${encodeURIComponent(titulo.trim())}` : "/midias";
      setMidias(await apiRequest(consulta));
      setErro("");
    } catch (error) {
      setErro(error.message);
    }
  }

  async function selecionarMidia(midia) {
    setMidiaAtiva(midia);
    setCarregandoExemplares(true);
    try {
      setExemplaresDisponiveis(await apiRequest(`/midias/${midia.id}/exemplares/disponiveis`));
    } catch (error) {
      setErro(error.message);
      setExemplaresDisponiveis([]);
    } finally {
      setCarregandoExemplares(false);
    }
  }

  function adicionarExemplar(exemplar) {
    if (codigosEscolhidos.has(exemplar.codigoInterno)) return;

    setItens((anteriores) => [
      ...anteriores,
      {
        codigoInterno: exemplar.codigoInterno,
        midiaId: midiaAtiva.id,
        titulo: midiaAtiva.titulo,
        tipo: midiaAtiva.tipoDescricao,
        classificacao: midiaAtiva.classificacaoInternaDescricao,
        valorAluguel: Number(midiaAtiva.valorAluguel),
      },
    ]);
  }

  function removerItem(codigoInterno) {
    setItens((anteriores) => anteriores.filter((item) => item.codigoInterno !== codigoInterno));
  }

  function alterarDataInicio(valor) {
    setDataInicio(valor);
    if (valor && (!dataFim || dataFim <= valor)) {
      setDataFim(somarDias(valor, 1));
    }
  }

  function validar() {
    if (!clienteId) return "Selecione um cliente.";
    if (!dataInicio || !dataFim) return "Informe as datas de início e fim.";
    if (dataInicio < hojeIso()) return "A data de início não pode ser anterior a hoje.";
    if (dataFim <= dataInicio) return "A data de fim deve ser posterior à data de início.";
    if (itens.length === 0) return "Adicione ao menos um exemplar.";
    return "";
  }

  async function concluir() {
    const mensagem = validar();
    if (mensagem) {
      setErro(mensagem);
      return;
    }

    setSalvando(true);
    try {
      const criada = await apiRequest("/locacoes", {
        method: "POST",
        body: JSON.stringify({
          clienteId: Number(clienteId),
          dataInicio,
          dataFim,
          exemplares: itens.map((item) => item.codigoInterno),
        }),
      });
      navigate(`/detalhes-locacao/${criada.id}`);
    } catch (error) {
      setErro(error.message);
      // Algum exemplar pode ter sido locado por outra pessoa: recarrega a lista.
      if (midiaAtiva) selecionarMidia(midiaAtiva);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="pagina pagina-locacoes">
      <div className="tabela locacao-form">
        <div className="card p-3">
          <h2 className="mb-3">Nova locação</h2>

          {erro && <div className="alert alert-danger">{erro}</div>}

          <div className="row g-4">
            {/* Coluna da esquerda: cliente, período e mídias */}
            <div className="col-lg-7">
              <h3 className="locacao-secao">1. Cliente</h3>
              <div className="row g-2 mb-4">
                <div className="col-md-5">
                  <label htmlFor="buscaCliente" className="form-label">Pesquisar (nome ou CPF)</label>
                  <input
                    id="buscaCliente"
                    type="text"
                    className="form-control form-control-sm"
                    value={buscaCliente}
                    onChange={(event) => setBuscaCliente(event.target.value)}
                  />
                </div>
                <div className="col-md-7">
                  <label htmlFor="clienteId" className="form-label">Cliente</label>
                  <select
                    id="clienteId"
                    className="form-select form-select-sm"
                    value={clienteId}
                    onChange={(event) => setClienteId(event.target.value)}
                  >
                    <option value="">Selecione...</option>
                    {clientesFiltrados.map((cliente) => (
                      <option key={cliente.id} value={cliente.id}>
                        {cliente.nomeCompleto} — {cliente.cpf}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <h3 className="locacao-secao">2. Período</h3>
              <div className="row g-2 mb-4">
                <div className="col-md-4">
                  <label htmlFor="dataInicio" className="form-label">Início</label>
                  <input
                    id="dataInicio"
                    type="date"
                    className="form-control form-control-sm"
                    min={hojeIso()}
                    value={dataInicio}
                    onChange={(event) => alterarDataInicio(event.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <label htmlFor="dataFim" className="form-label">Fim</label>
                  <input
                    id="dataFim"
                    type="date"
                    className="form-control form-control-sm"
                    min={dataInicio ? somarDias(dataInicio, 1) : undefined}
                    value={dataFim}
                    onChange={(event) => setDataFim(event.target.value)}
                  />
                </div>
              </div>

              <h3 className="locacao-secao">3. Mídias e exemplares</h3>
              <form className="d-flex gap-2 mb-2" onSubmit={pesquisarMidias}>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  placeholder="Pesquisar por título"
                  value={titulo}
                  onChange={(event) => setTitulo(event.target.value)}
                />
                <button type="submit" className="btn btn-danger btn-alterar btn-sm">
                  Pesquisar
                </button>
              </form>

              <div className="locacao-lista-midias table-responsive mb-3">
                <table className="table table-sm table-hover align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Título</th>
                      <th>Tipo</th>
                      <th className="text-end">Valor</th>
                      <th className="text-center">Disponíveis</th>
                    </tr>
                  </thead>
                  <tbody>
                    {midias.length > 0 ? (
                      midias.map((midia) => (
                        <tr
                          key={midia.id}
                          role="button"
                          className={midiaAtiva?.id === midia.id ? "locacao-midia-ativa" : ""}
                          onClick={() => selecionarMidia(midia)}
                        >
                          <td>
                            {midia.titulo} <span className="text-secondary small">({midia.anoLancamento})</span>
                          </td>
                          <td>{midia.tipoDescricao}</td>
                          <td className="text-end text-nowrap">{formatarMoeda(midia.valorAluguel)}</td>
                          <td className="text-center">{midia.quantidadeDisponiveis}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="text-center">Nenhuma mídia encontrada.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {midiaAtiva && (
                <div className="border rounded p-2">
                  <div className="mb-2">
                    Exemplares disponíveis de <strong>{midiaAtiva.titulo}</strong>:
                  </div>
                  {carregandoExemplares ? (
                    <span className="text-secondary">Carregando...</span>
                  ) : exemplaresDisponiveis.length === 0 ? (
                    <span className="text-secondary">Nenhum exemplar disponível.</span>
                  ) : (
                    <div className="d-flex flex-wrap gap-2">
                      {exemplaresDisponiveis.map((exemplar) => {
                        const escolhido = codigosEscolhidos.has(exemplar.codigoInterno);
                        return (
                          <button
                            key={exemplar.codigoInterno}
                            type="button"
                            className={`btn btn-sm locacao-exemplar ${escolhido ? "btn-secondary" : "btn-outline-dark"}`}
                            disabled={escolhido}
                            onClick={() => adicionarExemplar(exemplar)}
                          >
                            #{exemplar.codigoInterno} {escolhido ? "✓" : "+"}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Coluna da direita: itens e total */}
            <div className="col-lg-5">
              <h3 className="locacao-secao">Itens da locação</h3>
              <div className="table-responsive">
                <table className="table table-striped align-middle">
                  <thead>
                    <tr>
                      <th>Exemplar</th>
                      <th className="text-end">Valor</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {itens.length > 0 ? (
                      itens.map((item) => (
                        <tr key={item.codigoInterno}>
                          <td>
                            #{item.codigoInterno} — {item.titulo}
                            <div className="small text-secondary">
                              {item.tipo} · {item.classificacao}
                            </div>
                          </td>
                          <td className="text-end text-nowrap">{formatarMoeda(item.valorAluguel)}</td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              title="Remover"
                              onClick={() => removerItem(item.codigoInterno)}
                            >
                              <i className="bi bi-x-lg"></i>
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="text-center text-secondary">
                          Selecione uma mídia e clique nos exemplares para adicioná-los.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="d-flex justify-content-between align-items-center border-top pt-3 mb-3">
                <span>{itens.length} item(ns)</span>
                <span className="locacao-total">{formatarMoeda(total)}</span>
              </div>

              <div className="d-flex gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => navigate("/locacoes")}
                  disabled={salvando}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={concluir}
                  disabled={salvando}
                >
                  {salvando ? "Salvando..." : "Concluir locação"}
                </button>
              </div>
            </div>
          </div>

          <BotaoVoltar link="/locacoes" />
        </div>
      </div>
    </div>
  );
}

export default NovaLocacao;
