import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioEstado from "../../../components/forms/FormularioEstado";
import { apiRequest } from "../../../services/api";
import "../clientes.css";

function AlterarEstado() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [estado, setEstado] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    apiRequest(`/estados/${id}`)
      .then(setEstado)
      .catch((error) => setErro(error.message))
      .finally(() => setCarregando(false));
  }, [id]);

  async function alterarEstado(dados) {
    try {
      await apiRequest(`/estados/${id}`, {
        method: "PUT",
        body: JSON.stringify(dados),
      });
      navigate("/estados");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-clientes">
      {carregando ? (
        <p className="text-center mt-4">Carregando estado...</p>
      ) : erro && !estado ? (
        <div className="alert alert-danger m-3">{erro}</div>
      ) : (
        <>
          {erro && <div className="alert alert-danger m-3 mb-0">{erro}</div>}

          <FormularioEstado
            titulo="Alterar Estado"
            estadoInicial={estado}
            onSalvar={alterarEstado}
            onCancelar={() => navigate("/estados")}
          />
        </>
      )}
    </div>
  );
}

export default AlterarEstado;
