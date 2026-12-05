import BotaoVoltar from "../../components/BotaoVoltar";
import RetroCard from "../../components/CardRetro";

function PaginaClassificacoes() {
  return (
    <div className="pagina pagina-classificacoes">
      <div className="inicio-cards">
        <RetroCard
          titulo="Tipos"
          imagem="/images/vertigo.avif"
          link="/tipos"
        />
        <RetroCard
          titulo="Classificações Etárias"
          imagem="/images/jaws.avif"
          link="/classificacoes-etarias"
        />
        <RetroCard
          titulo="Classificações Internas"
          imagem="/images/raiders.avif"
          link="/classificacoes-internas"
        />

        <div className="w-100 d-flex justify-content-center btn-voltar-inicio">
          <BotaoVoltar link="/" />
        </div>
      </div>
    </div>
  );
}

export default PaginaClassificacoes;
