import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioCidade from "../../../components/forms/FormularioCidade";
import { apiRequest } from "../../../services/api";
import "../clientes.css";

function ExcluirCidade() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cidade, setCidade] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    apiRequest(`/cidades/${id}`)
      .then(setCidade)
      .catch((error) => setErro(error.message))
      .finally(() => setCarregando(false));
  }, [id]);

  async function confirmarExclusao() {
    try {
      await apiRequest(`/cidades/${id}`, { method: "DELETE" });
      navigate("/cidades");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-clientes">
      {carregando ? (
        <p className="text-center mt-4">Carregando cidade...</p>
      ) : erro && !cidade ? (
        <div className="alert alert-danger m-3">{erro}</div>
      ) : (
        <>
          {erro && <div className="alert alert-danger m-3 mb-0">{erro}</div>}

          <FormularioCidade
            titulo="Excluir Cidade"
            cidadeInicial={cidade}
            somenteLeitura={true}
            onSalvar={confirmarExclusao}
            onCancelar={() => navigate("/cidades")}
          />
        </>
      )}
    </div>
  );
}

export default ExcluirCidade;
