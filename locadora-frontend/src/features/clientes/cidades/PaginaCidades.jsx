import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Tabela from "../../../components/Tabela";
import { apiRequest } from "../../../services/api";
import "../clientes.css";

function PaginaCidades() {
  const navigate = useNavigate();

  const [cidades, setCidades] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    apiRequest("/cidades")
      .then(setCidades)
      .catch((error) => setErro(error.message))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <div className="pagina pagina-clientes">
      {carregando ? (
        <p className="text-center mt-4">Carregando cidades...</p>
      ) : erro ? (
        <div className="alert alert-danger m-4">{erro}</div>
      ) : (
        <Tabela
          titulo="Cidades"
          linkAdicionar="/adicionar-cidade"
          linkVoltar="/clientes"
          colunas={[
            { campo: "id", titulo: "ID" },
            { campo: "nome", titulo: "Nome" },
            { campo: "estadoSigla", titulo: "Estado" },
          ]}
          dados={cidades}
          onAlterar={(cidade) => navigate(`/alterar-cidade/${cidade.id}`)}
          onExcluir={(cidade) => navigate(`/excluir-cidade/${cidade.id}`)}
        />
      )}
    </div>
  );
}

export default PaginaCidades;
