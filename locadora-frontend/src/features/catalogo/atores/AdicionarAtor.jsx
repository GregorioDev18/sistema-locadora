import { useNavigate } from "react-router-dom";

import FormularioAtor from "../../../components/forms/FormularioAtor";
import BotaoVoltar from "../../../components/BotaoVoltar";
import { apiRequest } from "../../../services/api";

function AdicionarAtor() {
  const navigate = useNavigate();

  async function cadastrarAtor(ator) {
    try {
      await apiRequest("/atores", {
        method: "POST",
        body: JSON.stringify(ator),
      });

      navigate("/atores");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="pagina pagina-atores">
      <FormularioAtor
        titulo="Adicionar Ator"
        onSalvar={cadastrarAtor}
        onCancelar={() => navigate("/atores")}
      />
    </div>
  );
}

export default AdicionarAtor;
