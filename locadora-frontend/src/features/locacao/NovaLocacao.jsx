import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import BotaoVoltar from "../../components/BotaoVoltar";
import { apiRequest } from "../../services/api";
import { formatarMoeda, hojeIso, somarDias } from "./utils";
import "./locacao.css";

function NovaLocacao() {
  const navigate = useNavigate();

  // Cliente
  const [clientes, setClientes] = useState([]);
  const [buscaCliente, setBuscaCliente] = useState("");
  const [clienteId, setClienteId] = useState("");

  // Período
  const [dataInicio, setDataInicio] = useState(hojeIso());
  const [dataFim, setDataFim] = useState(somarDias(hojeIso(), 1));

  // Pesquisa de mídias e exemplares
  const [buscaTitulo, setBuscaTitulo] = useState("");
  const [midias, setMidias] = useState([]);
  const [pesquisouMidias, setPesquisouMidias] = useState(false);
  const [midiaAberta, setMidiaAberta] = useState(null);
  const [exemplaresDisponiveis, setExemplaresDisponiveis] = useState([]);

  // Itens selecionados: { codigoInterno, midiaId, midiaTitulo, valorAluguel }
  const [itens, setItens] = useState([]);

  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    apiRequest("/clientes")
      .then(setClientes)
      .catch((error) => setErro(error.message));
  }, []);

  const clientesFiltrados = useMemo(() => {
    const termo = buscaCliente.trim().toLowerCase();
    if (!termo) return clientes;
    return clientes.filter(
      (cliente) =>
        cliente.nomeCompleto.toLowerCase().includes(termo) || cliente.cpf.includes(termo)
    );
  }, [clientes, buscaCliente]);

  const periodoValido = dataInicio && dataFim && dataFim > dataInicio;
  // O valor do aluguel é cobrado por locação (não por dia).
  const valorTotal = itens.reduce((soma, item) => soma + Number(item.valorAluguel), 0);
  const codigosSelecionados = new Set(itens.map((item) => item.codigoInterno));

  async function pesquisarMidias(event) {
    event.preventDefault();
    try {
      const consulta = buscaTitulo.trim()
        ? `/midias?titulo=${encodeURIComponent(buscaTitulo.trim())}`
        : "/midias";
      setMidias(await apiRequest(consulta));
      setPesquisouMidias(true);
      setMidiaAberta(null);
      setErro("");
    } catch (error) {
      setErro(error.message);
    }
  }

  async function abrirExemplares(midia) {
    if (midiaAberta?.id === midia.id) {
      setMidiaAberta(null);
      return;
    }
    try {
      setExemplaresDisponiveis(
        await apiRequest(`/midias/${midia.id}/exemplares/disponiveis`)
      );
      setMidiaAberta(midia);
      setErro("");
    } catch (error) {
      setErro(error.message);
    }
  }

  function adicionarItem(exemplar) {
    if (codigosSelecionados.has(exemplar.codigoInterno)) return;
    setItens((anteriores) => [
      ...anteriores,
      {
        codigoInterno: exemplar.codigoInterno,
        midiaId: midiaAberta.id,
        midiaTitulo: midiaAberta.titulo,
        valorAluguel: midiaAberta.valorAluguel,
      },
    ]);
  }

  function removerItem(codigoInterno) {
    setItens((anteriores) => anteriores.filter((item) => item.codigoInterno !== codigoInterno));
  }

  async function registrar() {
    if (!clienteId) {
      setErro("Selecione um cliente.");
      return;
    }
    if (!periodoValido) {
      setErro("A data de fim deve ser posterior à data de início.");
      return;
    }
    if (itens.length === 0) {
      setErro("Adicione ao menos um exemplar.");
      return;
    }

    setSalvando(true);
    try {
      const locacao = await apiRequest("/locacoes", {
        method: "POST",
        body: JSON.stringify({
          clienteId: Number(clienteId),
          dataInicio,
          dataFim,
          exemplares: itens.map((item) => item.codigoInterno),
        }),
      });
      navigate(`/detalhes-locacao/${locacao.id}`);
    } catch (error) {
      setErro(error.message);
      setSalvando(false);
    }
  }

  return (
    <div className="pagina pagina-locacoes">
      <div className="tabela">
        {/* Cliente e período */}
        <div className="card p-3 mb-3 locacao-form">
          <h2 className="mb-3">Nova locação</h2>

          <div className="row g-2">
            <div className="col-md-3">
              <label htmlFor="buscaCliente" className="form-label">Filtrar cliente</label>
              <input
                type="text"
                id="buscaCliente"
                className="form-control form-control-sm"
                placeholder="Nome ou CPF"
                value={buscaCliente}
                onChange={(e) => setBuscaCliente(e.target.value)}
              />
            </div>

            <div className="col-md-5">
              <label htmlFor="cliente" className="form-label">Cliente *</label>
              <select
                id="cliente"
                className="form-select form-select-sm"
                value={clienteId}
                onChange={(e) => setClienteId(e.target.value)}
              >
                <option value="">Selecione...</option>
                {clientesFiltrados.map((cliente) => (
                  <option key={cliente.id} value={cliente.id}>
                    {cliente.nomeCompleto} ({cliente.cpf})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-2">
              <label htmlFor="dataInicio" className="form-label">Início *</label>
              <input
                type="date"
                id="dataInicio"
                className="form-control form-control-sm"
                min={hojeIso()}
                value={dataInicio}
                onChange={(e) => setDataInicio(e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <label htmlFor="dataFim" className="form-label">Fim *</label>
              <input
                type="date"
                id="dataFim"
                className={`form-control form-control-sm ${periodoValido ? "" : "is-invalid"}`}
                min={dataInicio ? somarDias(dataInicio, 1) : undefined}
                value={dataFim}
                onChange={(e) => setDataFim(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Pesquisa de mídias */}
        <div className="card p-3 mb-3 locacao-form">
          <h2 className="mb-3">Mídias</h2>

          <form className="row g-2 mb-3" onSubmit={pesquisarMidias}>
            <div className="col-md-6">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Título da mídia"
                value={buscaTitulo}
                onChange={(e) => setBuscaTitulo(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-danger btn-alterar btn-sm">
                Pesquisar
              </button>
            </div>
          </form>

          {pesquisouMidias && (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Tipo</th>
                    <th>Classificação</th>
                    <th className="text-end">Aluguel</th>
                    <th className="text-center">Disponíveis</th>
                    <th className="text-center">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {midias.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center">Nenhuma mídia encontrada.</td>
                    </tr>
                  )}

                  {midias.map((midia) => (
                    <FragmentoMidia
                      key={midia.id}
                      midia={midia}
                      aberta={midiaAberta?.id === midia.id}
                      exemplares={exemplaresDisponiveis}
                      codigosSelecionados={codigosSelecionados}
                      onAbrir={() => abrirExemplares(midia)}
                      onAdicionar={adicionarItem}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Itens selecionados */}
        <div className="card p-3">
          <h2 className="mb-3">Itens da locação</h2>

          <div className="table-responsive">
            <table className="table table-striped align-middle">
              <thead>
                <tr>
                  <th>Exemplar</th>
                  <th>Mídia</th>
                  <th className="text-end">Valor</th>
                  <th className="text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {itens.length > 0 ? (
                  itens.map((item) => (
                    <tr key={item.codigoInterno}>
                      <td>{item.codigoInterno}</td>
                      <td>{item.midiaTitulo}</td>
                      <td className="text-end">{formatarMoeda(item.valorAluguel)}</td>
                      <td className="text-center">
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => removerItem(item.codigoInterno)}
                        >
                          Remover
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center">
                      Nenhum exemplar selecionado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="locacao-total">Total: {formatarMoeda(valorTotal)}</span>
            <button
              className="btn btn-danger btn-alterar"
              onClick={registrar}
              disabled={salvando}
            >
              {salvando ? "Registrando..." : "Registrar locação"}
            </button>
          </div>

          {erro && <div className="alert alert-danger">{erro}</div>}

          <BotaoVoltar link="/locacoes" />
        </div>
      </div>
    </div>
  );
}

// Linha da mídia + (quando aberta) a lista de exemplares disponíveis.
function FragmentoMidia({ midia, aberta, exemplares, codigosSelecionados, onAbrir, onAdicionar }) {
  const restantes = exemplares.filter((ex) => !codigosSelecionados.has(ex.codigoInterno));

  return (
    <>
      <tr>
        <td>{midia.titulo}</td>
        <td>{midia.tipoDescricao}</td>
        <td>{midia.classificacaoInternaDescricao}</td>
        <td className="text-end">{formatarMoeda(midia.valorAluguel)}</td>
        <td className="text-center">
          <span
            className={`badge ${
              midia.quantidadeDisponiveis > 0 ? "text-bg-success" : "text-bg-secondary"
            }`}
          >
            {midia.quantidadeDisponiveis}/{midia.quantidadeExemplares}
          </span>
        </td>
        <td className="text-center">
          <button
            className="btn btn-dark btn-sm"
            onClick={onAbrir}
            disabled={midia.quantidadeDisponiveis === 0}
          >
            {aberta ? "Fechar" : "Exemplares"}
          </button>
        </td>
      </tr>

      {aberta && (
        <tr className="locacao-exemplares">
          <td colSpan={6}>
            {restantes.length === 0 ? (
              <span className="text-secondary">
                Nenhum exemplar disponível (ou todos já foram adicionados).
              </span>
            ) : (
              <div className="d-flex flex-wrap gap-2">
                {restantes.map((exemplar) => (
                  <button
                    key={exemplar.codigoInterno}
                    className="btn btn-outline-dark btn-sm"
                    onClick={() => onAdicionar(exemplar)}
                  >
                    + Exemplar {exemplar.codigoInterno}
                  </button>
                ))}
              </div>
            )}
          </td>
        </tr>
      )}
    </>
  );
}

export default NovaLocacao;
