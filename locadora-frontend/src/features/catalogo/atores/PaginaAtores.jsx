import { useState } from "react";
import Tabela from "../../../components/Tabela";

function PaginaAtores() {
  const [atores, setAtores] = useState([
    { id: 1, descricao: "Ação" },
    { id: 2, descricao: "Comédia" },
    { id: 3, descricao: "Drama" },
    { id: 4, descricao: "Terror" },
  ]);

  function alterarAtor(ator) {
    console.log("Alterar gênero:", ator);
  }

  function excluirAtor(id) {
    setAtores((listaAtual) => listaAtual.filter((ator) => ator.id !== id));
  }

  return (
    <div className="pagina pagina-atores">
      <Tabela
        titulo="Atores"
        colunas={[
          { campo: "id", titulo: "ID" },
          { campo: "descricao", titulo: "Descrição" },
        ]}
        dados={atores}
        onAlterar={alterarAtor}
        onExcluir={excluirAtor}
      />
    </div>
  );
}

export default PaginaAtores;
