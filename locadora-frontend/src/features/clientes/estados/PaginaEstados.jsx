import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Tabela from "../../../components/Tabela";
import { apiRequest } from "../../../services/api";
import "../clientes.css";

function PaginaEstados() {
  const navigate = useNavigate();

  const [estados, setEstados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    apiRequest("/estados")
      .then(setEstados)
      .catch((error) => setErro(error.message))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <div className="pagina pagina-clientes">
      {carregando ? (
        <p className="text-center mt-4">Carregando estados...</p>
      ) : erro ? (
        <div className="alert alert-danger m-4">{erro}</div>
      ) : (
        <Tabela
          titulo="Estados"
          linkAdicionar="/adicionar-estado"
          linkVoltar="/clientes"
          colunas={[
            { campo: "id", titulo: "ID" },
            { campo: "nome", titulo: "Nome" },
            { campo: "sigla", titulo: "Sigla" },
          ]}
          dados={estados}
          onAlterar={(estado) => navigate(`/alterar-estado/${estado.id}`)}
          onExcluir={(estado) => navigate(`/excluir-estado/${estado.id}`)}
        />
      )}
    </div>
  );
}

export default PaginaEstados;
