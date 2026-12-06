import { useState } from "react";
import Tabela from "../../components/Tabela";

function PaginaGeneros() {
  const [generos, setGeneros] = useState([
    { id: 1, descricao: "Ação" },
    { id: 2, descricao: "Comédia" },
    { id: 3, descricao: "Drama" },
    { id: 4, descricao: "Terror" },
  ]);

  function alterarGenero(genero) {
    console.log("Alterar gênero:", genero);
  }

  function excluirGenero(id) {
    setGeneros((listaAtual) => listaAtual.filter((genero) => genero.id !== id));
  }

  return (
    <div className="pagina pagina-generos">
      <Tabela
        titulo="Gêneros"
        colunas={[
          { campo: "id", titulo: "ID" },
          { campo: "descricao", titulo: "Descrição" },
        ]}
        dados={generos}
        onAlterar={alterarGenero}
        onExcluir={excluirGenero}
      />
    </div>
  );
}

export default PaginaGeneros;
