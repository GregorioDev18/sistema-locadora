import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Tabela from "../../../components/Tabela";
import { apiRequest } from "../../../services/api";

function PaginaGeneros() {
  const [generos, setGeneros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  async function carregarGeneros() {
    try {
      setErro("");
      const dados = await apiRequest("/generos");
      setGeneros(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarGeneros();
  }, []);

  function alterarGenero(genero) {
    navigate(`/alterar-genero/${genero.id}`);
  }

  function excluirGenero(genero) {
    navigate(`/excluir-genero/${genero.id}`);
  }

  return (
    <div className="pagina pagina-generos">
      {carregando ? (
        <p className="text-center mt-4">Carregando gêneros...</p>
      ) : erro ? (
        <div className="alert alert-danger m-4">{erro}</div>
      ) : (
        <Tabela
          titulo="Gêneros"
          linkAdicionar={"/adicionar-genero"}
          linkVoltar={"/catalogo"}
          colunas={[
            { campo: "id", titulo: "ID" },
            { campo: "descricao", titulo: "Descrição" },
          ]}
          dados={generos}
          onAlterar={alterarGenero}
          onExcluir={excluirGenero}
        />
      )}
    </div>
  );
}

export default PaginaGeneros;
