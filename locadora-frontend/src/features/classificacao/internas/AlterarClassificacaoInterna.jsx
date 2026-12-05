import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import FormularioClassificacao from "../../../components/forms/FormularioClassificacao";
import { apiRequest } from "../../../services/api";

function AlterarClassificacaoInterna() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [registro, setRegistro] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarRegistro() {
    try {
      const dados = await apiRequest(`/classificacoes-internas/${id}`);
      setRegistro(dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarRegistro();
  }, [id]);

  async function salvar(dados) {
    try {
      await apiRequest(`/classificacoes-internas/${id}`, {
        method: "PUT",
        body: JSON.stringify(dados),
      });

      navigate("/classificacoes-internas");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="pagina pagina-classificacoes-internas">
      {carregando ? (
        <p className="text-center mt-4">Carregando classificação interna...</p>
      ) : erro && !registro ? (
        <div className="alert alert-danger mt-3">{erro}</div>
      ) : (
        <>
          {erro && <div className="alert alert-danger">{erro}</div>}

          <FormularioClassificacao
            titulo="Alterar Classificação Interna"
            descricaoInicial={registro.descricao}
            valorAluguelInicial={registro.valorAluguel}
            comValorAluguel
            onSalvar={salvar}
            onCancelar={() => navigate("/classificacoes-internas")}
          />
        </>
      )}
    </div>
  );
}

export default AlterarClassificacaoInterna;
