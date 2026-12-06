import { SITUACOES } from "./utils";

function BadgeSituacao({ situacao }) {
  const info = SITUACOES[situacao] ?? { rotulo: situacao, classe: "text-bg-light" };
  return <span className={`badge ${info.classe}`}>{info.rotulo}</span>;
}

export default BadgeSituacao;
