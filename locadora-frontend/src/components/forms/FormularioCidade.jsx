import { useEffect, useState } from "react";

import { apiRequest } from "../../services/api";

function FormularioCidade({
  titulo,
  cidadeInicial = { nome: "", estadoId: "" },
  somenteLeitura = false,
  onSalvar,
  onCancelar,
}) {
  const [nome, setNome] = useState(cidadeInicial.nome);
  const [estadoId, setEstadoId] = useState(String(cidadeInicial.estadoId ?? ""));
  const [estados, setEstados] = useState([]);
  const [erroEstados, setErroEstados] = useState("");

  useEffect(() => {
    apiRequest("/estados")
      .then(setEstados)
      .catch((error) => setErroEstados(error.message));
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    onSalvar({ nome, estadoId: Number(estadoId) });
  }

  return (
    <div className="tabela">
      <div className="card p-3">
        <div className="mb-3">
          <h2>{titulo}</h2>
        </div>

        {erroEstados && <div className="alert alert-danger">{erroEstados}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row g-3 mb-3">
            <div className="col-md-8">
              <label htmlFor="nome" className="form-label">Nome</label>
              <input
                type="text"
                id="nome"
                className="form-control"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                maxLength={30}
                required
                readOnly={somenteLeitura}
              />
            </div>

            <div className="col-md-4">
              <label htmlFor="estadoId" className="form-label">Estado</label>
              <select
                id="estadoId"
                className="form-select"
                value={estadoId}
                onChange={(event) => setEstadoId(event.target.value)}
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

export default FormularioCidade;
