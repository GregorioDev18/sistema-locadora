import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormularioClassificacao from "../../../components/forms/FormularioClassificacao";
import { apiRequest } from "../../../services/api";

function AdicionarClassificacaoEtaria() {
  const navigate = useNavigate();
  const [erro, setErro] = useState("");

  async function cadastrar(dados) {
    try {
      await apiRequest("/classificacoes-etarias", {
        method: "POST",
        body: JSON.stringify(dados),
      });

      navigate("/classificacoes-etarias");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-classificacoes-etarias">
      {erro && <div className="alert alert-danger">{erro}</div>}

      <FormularioClassificacao
        titulo="Adicionar Classificação Etária"
        onSalvar={cadastrar}
        onCancelar={() => navigate("/classificacoes-etarias")}
      />
    </div>
  );
}

export default AdicionarClassificacaoEtaria;
