import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import BotaoVoltar from "../../components/BotaoVoltar";
import { apiRequest } from "../../services/api";
import BadgeSituacao from "./BadgeSituacao";
import { formatarData, formatarMoeda } from "./utils";
import "./locacao.css";

function DetalhesLocacao() {
  const { id } = useParams();

  const [locacao, setLocacao] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [confirmando, setConfirmando] = useState(false);
  const [cancelando, setCancelando] = useState(false);

  useEffect(() => {
    async function carregarLocacao() {
      try {
        setLocacao(await apiRequest(`/locacoes/${id}`));
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarLocacao();
  }, [id]);

  async function cancelarLocacao() {
    setCancelando(true);
    try {
      setLocacao(await apiRequest(`/locacoes/${id}/cancelar`, { method: "PATCH" }));
      setErro("");
    } catch (error) {
      setErro(error.message);
    } finally {
      setCancelando(false);
      setConfirmando(false);
    }
  }

  if (carregando) {
    return (
      <div className="pagina pagina-locacoes">
        <p className="text-center mt-4">Carregando locação...</p>
      </div>
    );
  }

  if (!locacao) {
    return (
      <div className="pagina pagina-locacoes">
        <div className="alert alert-danger m-3">{erro}</div>
        <div className="ms-3">
          <BotaoVoltar link="/locacoes" />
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

            {locacao.podeCancelar && !confirmando && (
              <button className="btn btn-danger" onClick={() => setConfirmando(true)}>
                Cancelar locação
              </button>
            )}
          </div>

          {confirmando && (
            <div className="alert alert-warning d-flex justify-content-between align-items-center gap-3">
              <span>
                Confirma o cancelamento? Os exemplares voltarão a ficar disponíveis.
              </span>
              <div className="d-flex gap-2">
                <button
                  className="btn btn-danger"
                  onClick={cancelarLocacao}
                  disabled={cancelando}
                >
                  {cancelando ? "Cancelando..." : "Sim, cancelar"}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setConfirmando(false)}
                  disabled={cancelando}
                >
                  Não
                </button>
              </div>
            </div>
          )}

          {erro && <div className="alert alert-danger">{erro}</div>}

          <dl className="row locacao-detalhes mb-0">
            <dt className="col-sm-3">Cliente</dt>
            <dd className="col-sm-9">
              {locacao.clienteNome} ({locacao.clienteCpf})
            </dd>

            <dt className="col-sm-3">Período</dt>
            <dd className="col-sm-9">
              {formatarData(locacao.dataInicio)} a {formatarData(locacao.dataFim)} (
              {locacao.quantidadeDiarias}{" "}
              {locacao.quantidadeDiarias === 1 ? "diária" : "diárias"})
            </dd>
          </dl>
        </div>

        <div className="card p-3">
          <h2 className="mb-3">Itens</h2>

          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th>Exemplar</th>
                  <th>Mídia</th>
                  <th className="text-end">Valor</th>
                </tr>
              </thead>

              <tbody>
                {locacao.itens.map((item) => (
                  <tr key={item.exemplarCodigoInterno}>
                    <td>{item.exemplarCodigoInterno}</td>
                    <td>{item.midiaTitulo}</td>
                    <td className="text-end">{formatarMoeda(item.valor)}</td>
                  </tr>
                ))}
              </tbody>

              <tfoot>
                <tr>
                  <th colSpan={2} className="text-end">Total</th>
                  <th className="text-end">{formatarMoeda(locacao.valorTotal)}</th>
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
