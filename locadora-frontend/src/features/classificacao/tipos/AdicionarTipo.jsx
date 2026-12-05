import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormularioClassificacao from "../../../components/forms/FormularioClassificacao";
import { apiRequest } from "../../../services/api";

function AdicionarTipo() {
  const navigate = useNavigate();
  const [erro, setErro] = useState("");

  async function cadastrar(dados) {
    try {
      await apiRequest("/tipos", {
        method: "POST",
        body: JSON.stringify(dados),
      });

      navigate("/tipos");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-tipos">
      {erro && <div className="alert alert-danger">{erro}</div>}

      <FormularioClassificacao
        titulo="Adicionar Tipo"
        onSalvar={cadastrar}
        onCancelar={() => navigate("/tipos")}
      />
    </div>
  );
}

export default AdicionarTipo;
