import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioGenero from "../../../components/forms/FormularioGenero";
import { apiRequest } from "../../../services/api";

function AlterarGenero() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [genero, setGenero] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarGenero() {
    try {
      const dados = await apiRequest(`/generos/${id}`);
      setGenero(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarGenero();
  }, [id]);

  async function alterarGenero(dados) {
    try {
      await apiRequest(`/generos/${id}`, {
        method: "PUT",
        body: JSON.stringify(dados),
      });

      navigate("/generos");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-generos">
      {carregando ? (
        <p className="text-center mt-4">Carregando Gênero...</p>
      ) : erro && !genero ? (
        <div className="alert alert-danger mt-3">{erro}</div>
      ) : (
        <>
          {erro && <div className="alert alert-danger">{erro}</div>}

          <FormularioGenero
            titulo="Alterar Gênero"
            descricaoInicial={genero.descricao}
            onSalvar={alterarGenero}
            onCancelar={() => navigate("/generos")}
          />
        </>
      )}
    </div>
  );
}

export default AlterarGenero;
