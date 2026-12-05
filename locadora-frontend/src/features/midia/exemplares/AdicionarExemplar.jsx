import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioExemplar from "../../../components/forms/FormularioExemplar";
import { apiRequest } from "../../../services/api";
import "../midia.css";

function AdicionarExemplar() {
  const { midiaId } = useParams();
  const navigate = useNavigate();

  const [midia, setMidia] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const voltarParaMidia = () => navigate(`/detalhes-midia/${midiaId}`);

  useEffect(() => {
    async function carregarMidia() {
      try {
        const dados = await apiRequest(`/midias/${midiaId}`);
        setMidia(dados);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarMidia();
  }, [midiaId]);

  async function cadastrarExemplar(exemplar) {
    try {
      await apiRequest(`/midias/${midiaId}/exemplares`, {
        method: "POST",
        body: JSON.stringify(exemplar),
      });

      voltarParaMidia();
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

          <FormularioExemplar
            titulo="Adicionar Exemplar"
            midiaTitulo={midia.titulo}
            onSalvar={cadastrarExemplar}
            onCancelar={voltarParaMidia}
          />
        </>
      )}
    </div>
  );
}

export default AdicionarExemplar;
