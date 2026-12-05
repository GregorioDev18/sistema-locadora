import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Tabela from "../../../components/Tabela";
import { apiRequest } from "../../../services/api";

function PaginaClassificacoesEtarias() {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  async function carregarRegistros() {
    try {
      setErro("");
      const dados = await apiRequest("/classificacoes-etarias");
      setRegistros(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarRegistros();
  }, []);

  function alterar(item) {
    navigate(`/alterar-classificacao-etaria/${item.id}`);
  }

  function excluir(item) {
    navigate(`/excluir-classificacao-etaria/${item.id}`);
  }

  return (
    <div className="pagina pagina-classificacoes-etarias">
      {carregando ? (
        <p className="text-center mt-4">Carregando classificações etárias...</p>
      ) : erro ? (
        <div className="alert alert-danger m-4">{erro}</div>
      ) : (
        <Tabela
          titulo="Classificações Etárias"
          linkAdicionar={"/adicionar-classificacao-etaria"}
          linkVoltar={"/classificacoes"}
          colunas={[
            { campo: "id", titulo: "ID" },
            { campo: "descricao", titulo: "Descrição" },
          ]}
          dados={registros}
          onAlterar={alterar}
          onExcluir={excluir}
        />
      )}
    </div>
  );
}

export default PaginaClassificacoesEtarias;
