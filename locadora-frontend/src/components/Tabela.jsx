import BotaoAdicionar from "./BotaoAdicionar";
import BotaoVoltar from "./BotaoVoltar";

function Tabela({ titulo, colunas, dados, linkAdicionar, linkVoltar, onAlterar, onExcluir }) {
  return (
    <div className="tabela">
      <div className="card p-3">
        <div className="d-flex mb-3 justify-content-between align-items-center">
          <h2>{titulo}</h2>
          <BotaoAdicionar link={linkAdicionar} />
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead>
              <tr>
                {colunas.map((coluna) => (
                  <th key={coluna.campo}>{coluna.titulo}</th>
                ))}
                <th className="text-center">Ações</th>
              </tr>
            </thead>

            <tbody>
              {dados.length > 0 ? (
                dados.map((item) => (
                  <tr key={item.id}>
                    {colunas.map((coluna) => (
                      <td key={coluna.campo}>{item[coluna.campo]}</td>
                    ))}

                    <td className="text-center">
                      <button
                        className="btn btn-danger btn-alterar btn-sm me-2"
                        onClick={() => onAlterar(item)}
                      >
                        Alterar
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => onExcluir(item.id)}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={colunas.length + 1} className="text-center">
                    Nenhum registro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <BotaoVoltar link={linkVoltar}/>
      </div>
    </div>
  );
}

export default Tabela;
