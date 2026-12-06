import BotaoVoltar from "../../components/BotaoVoltar";
import RetroCard from "../../components/CardRetro";

function PaginaCatalogo() {
  return (
    <div className="pagina pagina-catalogo">
      <div className="inicio-cards">
        <RetroCard
          titulo="Atores"
          imagem="/images/marilyn.webp"
          link="/atores"
        />
        <RetroCard
          titulo="Gêneros"
          imagem="/images/sexta-feira-13.avif"
          link="/generos"
        />

        <div className="w-100 d-flex justify-content-center btn-voltar-inicio">
          <BotaoVoltar link="/" />
        </div>
      </div>
    </div>
  );
}

export default PaginaCatalogo;
