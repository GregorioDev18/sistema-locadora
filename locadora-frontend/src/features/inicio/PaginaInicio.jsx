import RetroCard from "../../../components/CardRetro";

function PaginaInicio() {
  return (
    <div className="pagina pagina-inicio">
      <div className="inicio-cards">
        <RetroCard
          titulo="Locações"
          imagem="/images/jaws.avif"
          link="/locacoes"
        />
        <RetroCard
          titulo="Mídias"
          imagem="/images/raiders.avif"
          link="/midias"
        />
        <RetroCard
          titulo="Clientes"
          imagem="/images/starwars.avif"
          link="/clientes"
        />
        <RetroCard
          titulo="Classificações"
          imagem="/images/vertigo.avif"
          link="/classificacoes"
        />
        <RetroCard
          titulo="Catálogo"
          imagem="/images/et.avif"
          link="/catalogo"
        />
      </div>
    </div>
  );
}

export default PaginaInicio;
