import { useState } from "react";
import { useNavigate } from "react-router-dom";

import FormularioMidia from "../../../components/forms/FormularioMidia";
import { apiRequest } from "../../../services/api";
import "../midia.css";

function AdicionarMidia() {
  const navigate = useNavigate();
  const [erro, setErro] = useState("");

  async function cadastrarMidia(midia) {
    try {
      const salva = await apiRequest("/midias", {
        method: "POST",
        body: JSON.stringify(midia),
      });

      navigate(`/detalhes-midia/${salva.id}`);
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-midias">
      {erro && <div className="alert alert-danger m-3 mb-0">{erro}</div>}

      <FormularioMidia
        titulo="Adicionar Mídia"
        onSalvar={cadastrarMidia}
        onCancelar={() => navigate("/midias")}
      />
    </div>
  );
}

export default AdicionarMidia;
