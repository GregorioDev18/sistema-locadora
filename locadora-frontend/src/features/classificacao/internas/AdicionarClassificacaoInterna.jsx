import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormularioClassificacao from "../../../components/forms/FormularioClassificacao";
import { apiRequest } from "../../../services/api";

function AdicionarClassificacaoInterna() {
  const navigate = useNavigate();
  const [erro, setErro] = useState("");

  async function cadastrar(dados) {
    try {
      await apiRequest("/classificacoes-internas", {
        method: "POST",
        body: JSON.stringify(dados),
      });

      navigate("/classificacoes-internas");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-classificacoes-internas">
      {erro && <div className="alert alert-danger">{erro}</div>}

      <FormularioClassificacao
        titulo="Adicionar Classificação Interna"
        comValorAluguel
        onSalvar={cadastrar}
        onCancelar={() => navigate("/classificacoes-internas")}
      />
    </div>
  );
}

export default AdicionarClassificacaoInterna;
