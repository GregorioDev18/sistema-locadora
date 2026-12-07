import { useState } from "react";
import { useNavigate } from "react-router-dom";

import FormularioEstado from "../../../components/forms/FormularioEstado";
import { apiRequest } from "../../../services/api";
import "../clientes.css";

function AdicionarEstado() {
  const navigate = useNavigate();
  const [erro, setErro] = useState("");

  async function cadastrarEstado(estado) {
    try {
      await apiRequest("/estados", {
        method: "POST",
        body: JSON.stringify(estado),
      });
      navigate("/estados");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-clientes">
      {erro && <div className="alert alert-danger m-3 mb-0">{erro}</div>}

      <FormularioEstado
        titulo="Adicionar Estado"
        onSalvar={cadastrarEstado}
        onCancelar={() => navigate("/estados")}
      />
    </div>
  );
}

export default AdicionarEstado;
