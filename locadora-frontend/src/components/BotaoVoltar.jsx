import { Link } from "react-router-dom";

function BotaoVoltar({ link }) {
  return (
    <h5 className="btn-voltar">
      <Link to={link}>Voltar</Link>
    </h5>
  );
}

export default BotaoVoltar;