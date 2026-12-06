import { Link } from "react-router-dom";

function BotaoAdicionar({ link }) {
  return (
    <h5>
      <Link to={link}>Adicionar</Link>
    </h5>
  );
}

export default BotaoAdicionar;