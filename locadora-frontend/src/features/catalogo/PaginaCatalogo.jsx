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
      </div>
    </div>
  );
}

export default PaginaCatalogo;
