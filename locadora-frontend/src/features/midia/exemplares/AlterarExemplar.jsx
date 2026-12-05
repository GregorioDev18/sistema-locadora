import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioExemplar from "../../../components/forms/FormularioExemplar";
import { apiRequest } from "../../../services/api";
import "../midia.css";

function AlterarExemplar() {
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

  async function alterarExemplar(dados) {
    try {
      await apiRequest(`/midias/${midiaId}/exemplares/${codigo}`, {
        method: "PUT",
        body: JSON.stringify(dados),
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
            titulo="Alterar Exemplar"
            midiaTitulo={exemplar.midiaTitulo}
            exemplarInicial={exemplar}
            onSalvar={alterarExemplar}
            onCancelar={voltarParaMidia}
          />
        </>
      )}
    </div>
  );
}

export default AlterarExemplar;
