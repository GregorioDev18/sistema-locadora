import { useState } from "react";
import { useNavigate } from "react-router-dom";

import FormularioCliente from "../../components/forms/FormularioCliente";
import { apiRequest } from "../../services/api";
import "./clientes.css";

function AdicionarCliente() {
  const navigate = useNavigate();
  const [erro, setErro] = useState("");

  async function cadastrarCliente(cliente) {
    try {
      const salvo = await apiRequest("/clientes", {
        method: "POST",
        body: JSON.stringify(cliente),
      });

      navigate(`/detalhes-cliente/${salvo.id}`);
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-clientes">
      {erro && <div className="alert alert-danger m-3 mb-0">{erro}</div>}

      <FormularioCliente
        titulo="Adicionar Cliente"
        onSalvar={cadastrarCliente}
        onCancelar={() => navigate("/clientes")}
      />
    </div>
  );
}

export default AdicionarCliente;