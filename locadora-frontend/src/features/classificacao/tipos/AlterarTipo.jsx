import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioClassificacao from "../../../components/forms/FormularioClassificacao";
import { apiRequest } from "../../../services/api";

function AlterarTipo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [registro, setRegistro] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarRegistro() {
    try {
      const dados = await apiRequest(`/tipos/${id}`);
      setRegistro(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarRegistro();
  }, [id]);

  async function salvar(dados) {
    try {
      await apiRequest(`/tipos/${id}`, {
        method: "PUT",
        body: JSON.stringify(dados),
      });

      navigate("/tipos");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-tipos">
      {carregando ? (
        <p className="text-center mt-4">Carregando tipo...</p>
      ) : erro && !registro ? (
        <div className="alert alert-danger mt-3">{erro}</div>
      ) : (
        <>
          {erro && <div className="alert alert-danger">{erro}</div>}

          <FormularioClassificacao
            titulo="Alterar Tipo"
            descricaoInicial={registro.descricao}
            onSalvar={salvar}
            onCancelar={() => navigate("/tipos")}
          />
        </>
      )}
    </div>
  );
}

export default AlterarTipo;
