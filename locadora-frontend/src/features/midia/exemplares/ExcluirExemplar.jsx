import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioExemplar from "../../../components/forms/FormularioExemplar";
import { apiRequest } from "../../../services/api";
import "../midia.css";

function ExcluirExemplar() {
  const { midiaId, codigo } = useParams();
  const navigate = useNavigate();

  const [exemplar, setExemplar] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const voltarParaMidia = () => navigate(`/detalhes-midia/${midiaId}`);

  useEffect(() => {
    async function carregarExemplar() {
      try {
        const dados = await apiRequest(`/midias/${midiaId}/exemplares/${codigo}`);
        setExemplar(dados);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarExemplar();
  }, [midiaId, codigo]);

  async function confirmarExclusao() {
    try {
      await apiRequest(`/midias/${midiaId}/exemplares/${codigo}`, {
        method: "DELETE",
      });

      voltarParaMidia();
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-midias">
      {carregando ? (
        <p className="text-center mt-4">Carregando exemplar...</p>
      ) : erro && !exemplar ? (
        <div className="alert alert-danger m-3">{erro}</div>
      ) : (
        <>
          {erro && <div className="alert alert-danger m-3 mb-0">{erro}</div>}

          <FormularioExemplar
            titulo="Excluir Exemplar"
            midiaTitulo={exemplar.midiaTitulo}
            exemplarInicial={exemplar}
            somenteLeitura={true}
            onSalvar={confirmarExclusao}
            onCancelar={voltarParaMidia}
          />
        </>
      )}
    </div>
  );
}

export default ExcluirExemplar;
