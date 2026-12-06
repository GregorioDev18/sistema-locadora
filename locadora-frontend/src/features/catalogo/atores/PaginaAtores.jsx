import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Tabela from "../../../components/Tabela";
import { apiRequest } from "../../../services/api";

function PaginaAtores() {
  const navigate = useNavigate();

  const [atores, setAtores] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarAtores() {
    try {
      setErro("");
      const dados = await apiRequest("/atores");
      setAtores(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarAtores();
  }, []);

  function alterarAtor(ator) {
    navigate(`/alterar-ator/${ator.id}`);
  }

  function excluirAtor(ator) {
    navigate(`/excluir-ator/${ator.id}`);
  }

  return (
    <div className="pagina pagina-atores">
      {carregando ? (
        <p className="text-center mt-4">Carregando Atores...</p>
      ) : erro ? (
        <div className="alert alert-danger m-4">{erro}</div>
      ) : (
        <Tabela
          titulo="Atores"
          linkAdicionar="/adicionar-ator"
          linkVoltar="/catalogo"
          colunas={[
            { campo: "id", titulo: "ID" },
            { campo: "nome", titulo: "Nome" },
            { campo: "sobrenome", titulo: "Sobrenome" },
            { campo: "dataEstreia", titulo: "Data de estreia" },
          ]}
          dados={atores.map((ator) => ({
            ...ator,
            dataEstreia: ator.dataEstreia
              ? ator.dataEstreia.split("-").reverse().join("/")
              : "",
          }))}
          onAlterar={alterarAtor}
          onExcluir={excluirAtor}
        />
      )}
    </div>
  );
}

export default PaginaAtores;
