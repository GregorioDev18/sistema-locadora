import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioMidia from "../../../components/forms/FormularioMidia";
import { apiRequest } from "../../../services/api";
import "../midia.css";

function ExcluirMidia() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [midia, setMidia] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarMidia() {
      try {
        const dados = await apiRequest(`/midias/${id}`);
        setMidia(dados);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarMidia();
  }, [id]);

  async function confirmarExclusao() {
    try {
      await apiRequest(`/midias/${id}`, {
        method: "DELETE",
      });

      navigate("/midias");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-midias">
      {carregando ? (
        <p className="text-center mt-4">Carregando mídia...</p>
      ) : erro && !midia ? (
        <div className="alert alert-danger m-3">{erro}</div>
      ) : (
        <>
          {erro && <div className="alert alert-danger m-3 mb-0">{erro}</div>}

          <FormularioMidia
            titulo="Excluir Mídia"
            midiaInicial={midia}
            somenteLeitura={true}
            onSalvar={confirmarExclusao}
            onCancelar={() => navigate("/midias")}
          />
        </>
      )}
    </div>
  );
}

export default ExcluirMidia;
