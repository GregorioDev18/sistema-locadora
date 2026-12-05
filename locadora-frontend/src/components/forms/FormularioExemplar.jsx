import { useState } from "react";

function FormularioExemplar({
  titulo,
  midiaTitulo,
  exemplarInicial = {},
  somenteLeitura = false,
  onSalvar,
  onCancelar,
}) {
  const [disponivel, setDisponivel] = useState(
    exemplarInicial.disponivel === false ? "false" : "true"
  );

  function handleSubmit(event) {
    event.preventDefault();

    onSalvar({ disponivel: disponivel === "true" });
  }

  return (
    <div className="tabela">
      <div className="card p-3">
        <div className="mb-3">
          <h2>{titulo}</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="midia" className="form-label">
              Mídia
            </label>
            <input
              type="text"
              id="midia"
              className="form-control"
              value={midiaTitulo || ""}
              readOnly
            />
          </div>

          {exemplarInicial.codigoInterno && (
            <div className="mb-3">
              <label htmlFor="codigoInterno" className="form-label">
                Código interno
              </label>
              <input
                type="text"
                id="codigoInterno"
                className="form-control"
                value={exemplarInicial.codigoInterno}
                readOnly
              />
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="disponivel" className="form-label">
              Disponibilidade
            </label>
            <select
              id="disponivel"
              className="form-select"
              value={disponivel}
              onChange={(event) => setDisponivel(event.target.value)}
              disabled={somenteLeitura}
            >
              <option value="true">Disponível</option>
              <option value="false">Indisponível</option>
            </select>
          </div>

          {!somenteLeitura && (
            <div className="d-flex gap-2 mb-3">
              <button type="submit" className="btn btn-danger btn-alterar">
                Salvar
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={onCancelar}
              >
                Cancelar
              </button>
            </div>
          )}
        </form>

        {somenteLeitura && (
          <div className="d-flex gap-2 mb-3">
            <button
              type="button"
              className="btn btn-danger btn-alterar"
              onClick={onSalvar}
            >
              Excluir
            </button>

            <button
              type="button"
              className="btn btn-danger"
              onClick={onCancelar}
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FormularioExemplar;
