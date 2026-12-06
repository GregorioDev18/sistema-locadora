import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioAtor from "../../../components/forms/FormularioAtor";
import BotaoVoltar from "../../../components/BotaoVoltar";
import { apiRequest } from "../../../services/api";

function ExcluirAtor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ator, setAtor] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarAtor() {
    try {
      const dados = await apiRequest(`/atores/${id}`);
      setAtor(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarAtor();
  }, [id]);

  async function confirmarExclusao() {
    try {
      await apiRequest(`/atores/${id}`, {
        method: "DELETE",
      });

      navigate("/atores");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-atores">
      {carregando ? (
        <p className="text-center mt-4">Carregando Ator...</p>
      ) : erro && !ator ? (
        <div className="alert alert-danger mt-3">{erro}</div>
      ) : (
        <>
          {erro && <div className="alert alert-danger">{erro}</div>}

          <FormularioAtor
            titulo="Excluir Ator"
            atorInicial={ator}
            somenteLeitura={true}
            onSalvar={confirmarExclusao}
            onCancelar={() => navigate("/atores")}
          />
        </>
      )}
    </div>
  );
}

export default ExcluirAtor;
