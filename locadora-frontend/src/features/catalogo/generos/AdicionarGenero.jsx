import { useNavigate } from "react-router-dom";
import FormularioGenero from "../../../components/forms/FormularioGenero";
import BotaoVoltar from "../../../components/BotaoVoltar";
import { apiRequest } from "../../../services/api";

function AdicionarGenero() {
  const navigate = useNavigate();

  async function cadastrarGenero(genero) {
    try {
      await apiRequest("/generos", {
        method: "POST",
        body: JSON.stringify(genero),
      });

      navigate("/generos");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="pagina pagina-generos">
      <FormularioGenero
        titulo={"Adicionar Gênero"}
        onSalvar={cadastrarGenero}
        onCancelar={() => navigate("/generos")}
      />
    </div>
  );
}

export default AdicionarGenero;
