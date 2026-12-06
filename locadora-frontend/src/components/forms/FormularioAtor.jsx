import { useState } from "react";

function FormularioAtor({
  titulo,
  atorInicial = {},
  somenteLeitura = false,
  onSalvar,
  onCancelar,
}) {
  const [nome, setNome] = useState(atorInicial.nome || "");
  const [sobrenome, setSobrenome] = useState(atorInicial.sobrenome || "");
  const [dataEstreia, setDataEstreia] = useState(atorInicial.dataEstreia || "");

  function handleSubmit(event) {
    event.preventDefault();

    onSalvar({ nome, sobrenome, dataEstreia });
  }

  return (
    <div className="tabela">
      <div className="card p-3">
        <div className="mb-3">
          <h2>{titulo}</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="nome" className="form-label">
              Nome
            </label>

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

          <div className="mb-3">
            <label htmlFor="sobrenome" className="form-label">
              Sobrenome
            </label>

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

          <div className="mb-3">
            <label htmlFor="dataEstreia" className="form-label">
              Data de estreia
            </label>

            <input
              type="date"
              id="dataEstreia"
              className="form-control"
              value={dataEstreia}
              onChange={(event) => setDataEstreia(event.target.value)}
              readOnly={somenteLeitura}
            />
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

export default FormularioAtor;
