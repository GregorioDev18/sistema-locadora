import { useState } from "react";

function FormularioEstado({
  titulo,
  estadoInicial = { nome: "", sigla: "" },
  somenteLeitura = false,
  onSalvar,
  onCancelar,
}) {
  const [nome, setNome] = useState(estadoInicial.nome);
  const [sigla, setSigla] = useState(estadoInicial.sigla);

  function handleSubmit(event) {
    event.preventDefault();
    onSalvar({ nome, sigla });
  }

  return (
    <div className="tabela">
      <div className="card p-3">
        <div className="mb-3">
          <h2>{titulo}</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="row g-3 mb-3">
            <div className="col-md-9">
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

            <div className="col-md-3">
              <label htmlFor="sigla" className="form-label">Sigla</label>
              <input
                type="text"
                id="sigla"
                className="form-control text-uppercase"
                value={sigla}
                onChange={(event) =>
                  setSigla(event.target.value.replace(/[^A-Za-z]/g, "").toUpperCase())
                }
                minLength={2}
                maxLength={2}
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

export default FormularioEstado;
