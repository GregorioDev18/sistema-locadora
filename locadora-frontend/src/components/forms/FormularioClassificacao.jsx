import { useState } from "react";

function FormularioClassificacao({
  titulo,
  descricaoInicial = "",
  valorAluguelInicial = "",
  comValorAluguel = false,
  somenteLeitura = false,
  onSalvar,
  onCancelar,
}) {
  const [descricao, setDescricao] = useState(descricaoInicial);
  const [valorAluguel, setValorAluguel] = useState(valorAluguelInicial ?? "");

  function handleSubmit(event) {
    event.preventDefault();

    const dados = { descricao };

    if (comValorAluguel) {
      dados.valorAluguel = Number(valorAluguel);
    }

    onSalvar(dados);
  }

  return (
    <div className="tabela">
      <div className="card p-3">
        <div className="mb-3">
          <h2>{titulo}</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="descricao" className="form-label">
              Descrição
            </label>

            <input
              type="text"
              id="descricao"
              className="form-control"
              value={descricao}
              onChange={(event) => setDescricao(event.target.value)}
              maxLength={45}
              required
              readOnly={somenteLeitura}
            />
          </div>

          {comValorAluguel && (
            <div className="mb-3">
              <label htmlFor="valorAluguel" className="form-label">
                Valor do aluguel (R$)
              </label>

              <input
                type="number"
                id="valorAluguel"
                className="form-control"
                value={valorAluguel}
                onChange={(event) => setValorAluguel(event.target.value)}
                min="0.01"
                step="0.01"
                required
                readOnly={somenteLeitura}
              />
            </div>
          )}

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

export default FormularioClassificacao;
