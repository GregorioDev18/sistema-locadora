import { useEffect, useState } from "react";

import { apiRequest } from "../../services/api";
import {
  hojeIso,
  mascararCep,
  mascararCpf,
} from "../../features/clientes/formatadores";

function FormularioCliente({
  titulo,
  clienteInicial = {},
  somenteLeitura = false,
  onSalvar,
  onCancelar,
}) {
  const [nome, setNome] = useState(clienteInicial.nome || "");
  const [sobrenome, setSobrenome] = useState(clienteInicial.sobrenome || "");
  const [dataNascimento, setDataNascimento] = useState(clienteInicial.dataNascimento || "");
  const [cpf, setCpf] = useState(clienteInicial.cpf || "");
  const [email, setEmail] = useState(clienteInicial.email || "");
  const [logradouro, setLogradouro] = useState(clienteInicial.logradouro || "");
  const [numero, setNumero] = useState(clienteInicial.numero || "");
  const [bairro, setBairro] = useState(clienteInicial.bairro || "");
  const [cep, setCep] = useState(clienteInicial.cep || "");
  const [estadoId, setEstadoId] = useState(clienteInicial.estadoId ?? "");
  const [cidadeId, setCidadeId] = useState(clienteInicial.cidadeId ?? "");

  const [estados, setEstados] = useState([]);
  const [cidades, setCidades] = useState([]);
  const [erroOpcoes, setErroOpcoes] = useState("");

  useEffect(() => {
    apiRequest("/estados")
      .then(setEstados)
      .catch((error) => setErroOpcoes(error.message));
  }, []);

  // Sempre que o estado muda, recarrega as cidades daquele estado.
  useEffect(() => {
    if (!estadoId) return;

    apiRequest(`/estados/${estadoId}/cidades`)
      .then(setCidades)
      .catch((error) => setErroOpcoes(error.message));
  }, [estadoId]);

  function alterarEstado(event) {
    setEstadoId(event.target.value);
    setCidadeId("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    onSalvar({
      nome,
      sobrenome,
      dataNascimento,
      cpf,
      email,
      logradouro,
      numero,
      bairro,
      cep,
      cidadeId: Number(cidadeId),
    });
  }

  return (
    <div className="tabela">
      <div className="card p-3">
        <div className="mb-3">
          <h2>{titulo}</h2>
        </div>

        {erroOpcoes && (
          <div className="alert alert-danger">
            Não foi possível carregar estados/cidades: {erroOpcoes}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <h5 className="mb-3">Dados pessoais</h5>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="nome" className="form-label">Nome</label>
              <input
                type="text"
                id="nome"
                className="form-control"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                maxLength={45}
                required
                readOnly={somenteLeitura}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="sobrenome" className="form-label">Sobrenome</label>
              <input
                type="text"
                id="sobrenome"
                className="form-control"
                value={sobrenome}
                onChange={(event) => setSobrenome(event.target.value)}
                maxLength={45}
                required
                readOnly={somenteLeitura}
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="dataNascimento" className="form-label">Data de nascimento</label>
              <input
                type="date"
                id="dataNascimento"
                className="form-control"
                value={dataNascimento}
                onChange={(event) => setDataNascimento(event.target.value)}
                max={hojeIso()}
                required
                readOnly={somenteLeitura}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="cpf" className="form-label">CPF</label>
              <input
                type="text"
                id="cpf"
                className="form-control"
                value={cpf}
                onChange={(event) => setCpf(mascararCpf(event.target.value))}
                placeholder="000.000.000-00"
                pattern="\d{3}\.\d{3}\.\d{3}-\d{2}"
                title="CPF no formato 000.000.000-00"
                required
                readOnly={somenteLeitura}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="email" className="form-label">E-mail</label>
              <input
                type="email"
                id="email"
                className="form-control"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                maxLength={60}
                required
                readOnly={somenteLeitura}
              />
            </div>
          </div>

          <h5 className="mb-3 mt-2">Endereço</h5>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label htmlFor="estadoId" className="form-label">Estado</label>
              <select
                id="estadoId"
                className="form-select"
                value={estadoId}
                onChange={alterarEstado}
                required
                disabled={somenteLeitura}
              >
                <option value="">Selecione...</option>
                {estados.map((estado) => (
                  <option key={estado.id} value={estado.id}>
                    {estado.nome} ({estado.sigla})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-5 mb-3">
              <label htmlFor="cidadeId" className="form-label">Cidade</label>
              <select
                id="cidadeId"
                className="form-select"
                value={cidadeId}
                onChange={(event) => setCidadeId(event.target.value)}
                required
                disabled={somenteLeitura || !estadoId}
              >
                <option value="">
                  {estadoId ? "Selecione..." : "Selecione o estado primeiro"}
                </option>
                {(estadoId ? cidades : []).map((cidade) => (
                  <option key={cidade.id} value={cidade.id}>
                    {cidade.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3 mb-3">
              <label htmlFor="cep" className="form-label">CEP</label>
              <input
                type="text"
                id="cep"
                className="form-control"
                value={cep}
                onChange={(event) => setCep(mascararCep(event.target.value))}
                placeholder="00000-000"
                pattern="\d{5}-\d{3}"
                title="CEP no formato 00000-000"
                required
                readOnly={somenteLeitura}
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="logradouro" className="form-label">Logradouro</label>
              <input
                type="text"
                id="logradouro"
                className="form-control"
                value={logradouro}
                onChange={(event) => setLogradouro(event.target.value)}
                maxLength={50}
                required
                readOnly={somenteLeitura}
              />
            </div>

            <div className="col-md-2 mb-3">
              <label htmlFor="numero" className="form-label">Número</label>
              <input
                type="text"
                id="numero"
                className="form-control"
                value={numero}
                onChange={(event) => setNumero(event.target.value)}
                maxLength={6}
                required
                readOnly={somenteLeitura}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label htmlFor="bairro" className="form-label">Bairro</label>
              <input
                type="text"
                id="bairro"
                className="form-control"
                value={bairro}
                onChange={(event) => setBairro(event.target.value)}
                maxLength={30}
                required
                readOnly={somenteLeitura}
              />
            </div>
          </div>

          {!somenteLeitura && (
            <div className="d-flex gap-2 mb-3">
              <button type="submit" className="btn btn-danger btn-alterar">
                Salvar
              </button>

              <button type="button" className="btn btn-danger" onClick={onCancelar}>
                Cancelar
              </button>
            </div>
          )}
        </form>

        {somenteLeitura && (
          <div className="d-flex gap-2 mb-3">
            <button type="button" className="btn btn-danger btn-alterar" onClick={onSalvar}>
              Excluir
            </button>

            <button type="button" className="btn btn-danger" onClick={onCancelar}>
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FormularioCliente;