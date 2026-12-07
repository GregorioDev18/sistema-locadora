import { useState } from "react";
import { useNavigate } from "react-router-dom";

import FormularioCidade from "../../../components/forms/FormularioCidade";
import { apiRequest } from "../../../services/api";
import "../clientes.css";

function AdicionarCidade() {
  const navigate = useNavigate();
  const [erro, setErro] = useState("");

  async function cadastrarCidade(cidade) {
    try {
      await apiRequest("/cidades", {
        method: "POST",
        body: JSON.stringify(cidade),
      });
      navigate("/cidades");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-clientes">
      {erro && <div className="alert alert-danger m-3 mb-0">{erro}</div>}

      <FormularioCidade
        titulo="Adicionar Cidade"
        onSalvar={cadastrarCidade}
        onCancelar={() => navigate("/cidades")}
      />
    </div>
  );
}

export default AdicionarCidade;
