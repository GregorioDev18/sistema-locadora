import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";

import BotaoVoltar from "../../components/BotaoVoltar";
import { apiRequest } from "../../services/api";
import BadgeSituacao from "./BadgeSituacao";
import { formatarData, formatarMoeda } from "./utils";
import "./locacao.css";

function DetalhesLocacao() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const [locacao, setLocacao] = useState(null);
  const [carregando, setCarregando] = useState(true);
  // Ação aguardando confirmação: "devolver", "cancelar" ou null
  const [confirmando, setConfirmando] = useState(searchParams.get("acao"));
  const [processando, setProcessando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    apiRequest(`/locacoes/${id}`)
      .then(setLocacao)
      .catch((error) => setErro(error.message))
      .finally(() => setCarregando(false));
  }, [id]);

  const ACOES = {
    devolver: {
      permitido: locacao?.podeDevolver,
      pergunta: `Confirma a devolução dos ${locacao?.quantidadeItens} exemplar(es) desta locação?`,
      sucesso: "Devolução registrada. Os exemplares voltaram a ficar disponíveis.",
    },
    cancelar: {
      permitido: locacao?.podeCancelar,
      pergunta: `Confirma o cancelamento desta locação? Os ${locacao?.quantidadeItens} exemplar(es) voltarão a ficar disponíveis.`,
      sucesso: "Locação cancelada. Os exemplares voltaram a ficar disponíveis.",
    },
  };
  const acaoPendente = ACOES[confirmando]?.permitido ? confirmando : null;

  async function executarAcao() {
    setProcessando(true);
    try {
      const atualizada = await apiRequest(`/locacoes/${id}/${acaoPendente}`, { method: "PATCH" });
      setMensagem(ACOES[acaoPendente].sucesso);
      setLocacao(atualizada);
      setConfirmando(null);
      setErro("");
    } catch (error) {
      setErro(error.message);
    } finally {
      setProcessando(false);
    }
  }

  if (carregando) {
    return (
      <div className="pagina pagina-locacoes">
        <p className="text-center pt-4">Carregando locação...</p>
      </div>
    );
  }

  if (!locacao) {
    return (
      <div className="pagina pagina-locacoes">
        <div className="tabela">
          <div className="card p-3">
            <div className="alert alert-danger">{erro}</div>
            <BotaoVoltar link="/locacoes" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pagina pagina-locacoes">
      <div className="tabela">
        <div className="card p-3 mb-3">
          <div className="d-flex mb-3 justify-content-between align-items-center gap-3">
            <h2>
              Locação #{locacao.id} <BadgeSituacao situacao={locacao.situacao} />
            </h2>

            {!acaoPendente && (
              <div className="d-flex gap-2">
                {locacao.podeDevolver && (
                  <button className="btn btn-success" onClick={() => setConfirmando("devolver")}>
                    Registrar devolução
                  </button>
                )}
                {locacao.podeCancelar && (
                  <button className="btn btn-danger" onClick={() => setConfirmando("cancelar")}>
                    Cancelar locação
                  </button>
                )}
              </div>
            )}
          </div>

          {mensagem && <div className="alert alert-success">{mensagem}</div>}
          {erro && <div className="alert alert-danger">{erro}</div>}

          {acaoPendente && (
            <div className="alert alert-warning d-flex justify-content-between align-items-center gap-3">
              <span>{ACOES[acaoPendente].pergunta}</span>
              <div className="d-flex gap-2">
                <button
                  className={`btn btn-sm ${acaoPendente === "devolver" ? "btn-success" : "btn-danger"}`}
                  onClick={executarAcao}
                  disabled={processando}
                >
                  {processando ? "Salvando..." : "Confirmar"}
                </button>
                <button
                  className="btn btn-dark btn-sm"
                  onClick={() => setConfirmando(null)}
                  disabled={processando}
                >
                  Voltar
                </button>
              </div>
            </div>
          )}

          <div className="row">
            <dl className="row col-lg-6 locacao-detalhes mb-0">
              <dt className="col-sm-5">Cliente</dt>
              <dd className="col-sm-7">
                <Link to={`/detalhes-cliente/${locacao.clienteId}`}>{locacao.clienteNome}</Link>
              </dd>

              <dt className="col-sm-5">CPF</dt>
              <dd className="col-sm-7">{locacao.clienteCpf}</dd>
            </dl>

            <dl className="row col-lg-6 locacao-detalhes mb-0">
              <dt className="col-sm-5">Período</dt>
              <dd className="col-sm-7">
                {formatarData(locacao.dataInicio)} a {formatarData(locacao.dataFim)}
              </dd>
            </dl>
          </div>
        </div>

        <div className="card p-3">
          <h2 className="locacao-secao">Itens</h2>

          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th>Exemplar</th>
                  <th>Mídia</th>
                  <th>Tipo</th>
                  <th>Classificação</th>
                  <th className="text-end">Valor</th>
                </tr>
              </thead>
              <tbody>
                {locacao.itens.map((item) => (
                  <tr key={item.exemplarCodigoInterno}>
                    <td>#{item.exemplarCodigoInterno}</td>
                    <td>
                      <Link to={`/detalhes-midia/${item.midiaId}`}>{item.midiaTitulo}</Link>
                    </td>
                    <td>{item.tipoDescricao}</td>
                    <td>{item.classificacaoInternaDescricao}</td>
                    <td className="text-end text-nowrap">{formatarMoeda(item.valor)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={4} className="text-end">Total</th>
                  <th className="text-end text-nowrap">{formatarMoeda(locacao.valorTotal)}</th>
                </tr>
              </tfoot>
            </table>
          </div>

          <BotaoVoltar link="/locacoes" />
        </div>
      </div>
    </div>
  );
}

export default DetalhesLocacao;
