function RetroCard({ titulo, imagem, link }) {
  return (
    <div className="retro-card">
      <img src={imagem} alt={titulo} />

      <div className="retro-card-overlay"></div>

      <a href={link}>{titulo}</a>
    </div>
  );
}

export default RetroCard;
