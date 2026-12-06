import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioCliente from "../../components/forms/FormularioCliente";
import { apiRequest } from "../../services/api";
import "./clientes.css";

function ExcluirCliente() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cliente, setCliente] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarCliente() {
      try {
        setCliente(await apiRequest(`/clientes/${id}`));
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarCliente();
  }, [id]);

  async function confirmarExclusao() {
    try {
      await apiRequest(`/clientes/${id}`, { method: "DELETE" });
      navigate("/clientes");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-clientes">
      {carregando ? (
        <p className="text-center mt-4">Carregando cliente...</p>
      ) : erro && !cliente ? (
        <div className="alert alert-danger m-3">{erro}</div>
      ) : (
        <>
          {erro && <div className="alert alert-danger m-3 mb-0">{erro}</div>}

          <FormularioCliente
            titulo="Excluir Cliente"
            clienteInicial={cliente}
            somenteLeitura={true}
            onSalvar={confirmarExclusao}
            onCancelar={() => navigate("/clientes")}
          />
        </>
      )}
    </div>
  );
}

export default ExcluirCliente;