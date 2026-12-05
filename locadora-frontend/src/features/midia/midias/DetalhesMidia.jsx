import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import BotaoAdicionar from "../../../components/BotaoAdicionar";
import BotaoVoltar from "../../../components/BotaoVoltar";
import BadgeDisponibilidade from "../BadgeDisponibilidade";
import { apiRequest } from "../../../services/api";
import "../midia.css";

function DetalhesMidia() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [midia, setMidia] = useState(null);
  const [exemplares, setExemplares] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarDados() {
      try {
        const [dadosMidia, dadosExemplares] = await Promise.all([
          apiRequest(`/midias/${id}`),
          apiRequest(`/midias/${id}/exemplares`),
        ]);
        setMidia(dadosMidia);
        setExemplares(dadosExemplares);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, [id]);

  if (carregando) {
    return (
      <div className="pagina pagina-midias">
        <p className="text-center mt-4">Carregando mídia...</p>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="pagina pagina-midias">
        <div className="alert alert-danger m-3">{erro}</div>
        <div className="ms-3">
          <BotaoVoltar link="/midias" />
        </div>
      </div>
    );
  }

  const disponiveis = exemplares.filter((exemplar) => exemplar.disponivel).length;

  return (
    <div className="pagina pagina-midias">
      <div className="tabela">
        <div className="card p-3 mb-3">
          <div className="d-flex mb-3 justify-content-between align-items-center gap-3">
            <h2>{midia.titulo}</h2>

            <div className="d-flex gap-2">
              <button
                className="btn btn-danger btn-alterar"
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
            </div>
          </div>

          <dl className="row midia-detalhes mb-0">
            <dt className="col-sm-4">ID</dt>
            <dd className="col-sm-8">{midia.id}</dd>

            <dt className="col-sm-4">Ano de lançamento</dt>
            <dd className="col-sm-8">{midia.anoLancamento}</dd>

            <dt className="col-sm-4">Código de barras</dt>
            <dd className="col-sm-8">{midia.codigoBarras}</dd>

            <dt className="col-sm-4">Duração</dt>
            <dd className="col-sm-8">{midia.duracaoEmMinutos} minutos</dd>

            <dt className="col-sm-4">Gênero</dt>
            <dd className="col-sm-8">{midia.generoDescricao}</dd>

            <dt className="col-sm-4">Ator principal</dt>
            <dd className="col-sm-8">{midia.atorPrincipalNome}</dd>

            <dt className="col-sm-4">Ator coadjuvante</dt>
            <dd className="col-sm-8">{midia.atorCoadjuvanteNome}</dd>

            <dt className="col-sm-4">Tipo</dt>
            <dd className="col-sm-8">{midia.tipoDescricao}</dd>

            <dt className="col-sm-4">Classificação etária</dt>
            <dd className="col-sm-8">{midia.classificacaoEtariaDescricao}</dd>

            <dt className="col-sm-4">Classificação interna</dt>
            <dd className="col-sm-8">{midia.classificacaoInternaDescricao}</dd>

            <dt className="col-sm-4">Valor do aluguel</dt>
            <dd className="col-sm-8">
              {Number(midia.valorAluguel).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </dd>
          </dl>
        </div>

        <div className="card p-3">
          <div className="d-flex mb-3 justify-content-between align-items-center">
            <h2>
              Exemplares{" "}
              <small className="fs-6 text-secondary">
                ({disponiveis} de {exemplares.length} disponíveis)
              </small>
            </h2>
            <BotaoAdicionar link={`/adicionar-exemplar/${midia.id}`} />
          </div>

          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th>Código interno</th>
                  <th>Situação</th>
                  <th className="text-center">Ações</th>
                </tr>
              </thead>

              <tbody>
                {exemplares.length > 0 ? (
                  exemplares.map((exemplar) => (
                    <tr key={exemplar.codigoInterno}>
                      <td>{exemplar.codigoInterno}</td>
                      <td>
                        <BadgeDisponibilidade disponivel={exemplar.disponivel} />
                      </td>
                      <td className="text-center text-nowrap">
                        <button
                          className="btn btn-danger btn-alterar me-2"
                          onClick={() =>
                            navigate(
                              `/alterar-exemplar/${midia.id}/${exemplar.codigoInterno}`
                            )
                          }
                        >
                          Alterar
                        </button>

                        <button
                          className="btn btn-danger"
                          onClick={() =>
                            navigate(
                              `/excluir-exemplar/${midia.id}/${exemplar.codigoInterno}`
                            )
                          }
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center">
                      Nenhum exemplar cadastrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <BotaoVoltar link="/midias" />
        </div>
      </div>
    </div>
  );
}

export default DetalhesMidia;
