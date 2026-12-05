import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Tabela from "../../../components/Tabela";
import { apiRequest } from "../../../services/api";

function PaginaClassificacoesInternas() {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  async function carregarRegistros() {
    try {
      setErro("");
      const dados = await apiRequest("/classificacoes-internas");
      setRegistros(
        dados.map((item) => ({
          ...item,
          valorAluguelFormatado: Number(item.valorAluguel).toLocaleString(
            "pt-BR",
            { style: "currency", currency: "BRL" }
          ),
        }))
      );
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
    navigate(`/alterar-classificacao-interna/${item.id}`);
  }

  function excluir(item) {
    navigate(`/excluir-classificacao-interna/${item.id}`);
  }

  return (
    <div className="pagina pagina-classificacoes-internas">
      {carregando ? (
        <p className="text-center mt-4">Carregando classificações internas...</p>
      ) : erro ? (
        <div className="alert alert-danger m-4">{erro}</div>
      ) : (
        <Tabela
          titulo="Classificações Internas"
          linkAdicionar={"/adicionar-classificacao-interna"}
          linkVoltar={"/classificacoes"}
          colunas={[
            { campo: "id", titulo: "ID" },
            { campo: "descricao", titulo: "Descrição" },
            { campo: "valorAluguelFormatado", titulo: "Valor do Aluguel" },
          ]}
          dados={registros}
          onAlterar={alterar}
          onExcluir={excluir}
        />
      )}
    </div>
  );
}

export default PaginaClassificacoesInternas;
