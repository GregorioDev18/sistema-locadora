import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import BotaoVoltar from "../../components/BotaoVoltar";
import { apiRequest } from "../../services/api";
import { formatarData, formatarMoeda } from "./formatadores";
import "./clientes.css";

function DetalhesCliente() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cliente, setCliente] = useState(null);
  const [locacoes, setLocacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarDados() {
      try {
        const [dadosCliente, dadosLocacoes] = await Promise.all([
          apiRequest(`/clientes/${id}`),
          apiRequest(`/clientes/${id}/locacoes`),
        ]);
        setCliente(dadosCliente);
        setLocacoes(dadosLocacoes);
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
      <div className="pagina pagina-clientes">
        <p className="text-center mt-4">Carregando cliente...</p>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="pagina pagina-clientes">
        <div className="alert alert-danger m-3">{erro}</div>
        <div className="ms-3">
          <BotaoVoltar link="/clientes" />
        </div>
      </div>
    );
  }

  const ativas = locacoes.filter((locacao) => !locacao.cancelada);
  const totalGasto = ativas.reduce((soma, locacao) => soma + Number(locacao.valorTotal), 0);

  return (
    <div className="pagina pagina-clientes">
      <div className="tabela">
        <div className="card p-3 mb-3">
          <div className="d-flex mb-3 justify-content-between align-items-center gap-3">
            <h2>{cliente.nomeCompleto}</h2>

            <div className="d-flex gap-2">
              <button
                className="btn btn-danger btn-alterar"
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
            </div>
          </div>

          <div className="row">
            <dl className="row col-lg-6 cliente-detalhes mb-0">
              <dt className="col-sm-5">ID</dt>
              <dd className="col-sm-7">{cliente.id}</dd>

              <dt className="col-sm-5">CPF</dt>
              <dd className="col-sm-7">{cliente.cpf}</dd>

              <dt className="col-sm-5">E-mail</dt>
              <dd className="col-sm-7">{cliente.email}</dd>

              <dt className="col-sm-5">Nascimento</dt>
              <dd className="col-sm-7">
                {formatarData(cliente.dataNascimento)} ({cliente.idade} anos)
              </dd>
            </dl>

            <dl className="row col-lg-6 cliente-detalhes mb-0">
              <dt className="col-sm-5">Endereço</dt>
              <dd className="col-sm-7">
                {cliente.logradouro}, {cliente.numero}
              </dd>

              <dt className="col-sm-5">Bairro</dt>
              <dd className="col-sm-7">{cliente.bairro}</dd>

              <dt className="col-sm-5">Cidade</dt>
              <dd className="col-sm-7">
                {cliente.cidadeNome} - {cliente.estadoNome} ({cliente.estadoSigla})
              </dd>

              <dt className="col-sm-5">CEP</dt>
              <dd className="col-sm-7">{cliente.cep}</dd>
            </dl>
          </div>
        </div>

        <div className="card p-3">
          <h2 className="mb-3">
            Histórico de locações{" "}
            <small className="fs-6 text-secondary">
              ({ativas.length} ativas, total {formatarMoeda(totalGasto)})
            </small>
          </h2>

          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  <th>Locação</th>
                  <th>Início</th>
                  <th>Fim</th>
                  <th className="text-center">Itens</th>
                  <th className="text-end">Valor</th>
                  <th className="text-center">Situação</th>
                </tr>
              </thead>

              <tbody>
                {locacoes.length > 0 ? (
                  locacoes.map((locacao) => (
                    <tr key={locacao.id}>
                      <td>#{locacao.id}</td>
                      <td>{formatarData(locacao.dataInicio)}</td>
                      <td>{formatarData(locacao.dataFim)}</td>
                      <td className="text-center">{locacao.quantidadeItens}</td>
                      <td className="text-end">{formatarMoeda(locacao.valorTotal)}</td>
                      <td className="text-center">
                        <span
                          className={`badge ${
                            locacao.cancelada ? "text-bg-secondary" : "text-bg-success"
                          }`}
                        >
                          {locacao.cancelada ? "Cancelada" : "Ativa"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center">
                      Este cliente ainda não possui locações.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <BotaoVoltar link="/clientes" />
        </div>
      </div>
    </div>
  );
}

export default DetalhesCliente;