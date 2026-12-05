function BadgeDisponibilidade({ disponivel }) {
  return disponivel ? (
    <span className="badge text-bg-success">Disponível</span>
  ) : (
    <span className="badge text-bg-secondary">Indisponível</span>
  );
}

export default BadgeDisponibilidade;
