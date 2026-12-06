// Funções auxiliares do módulo de locações.
export { formatarData, formatarMoeda, hojeIso } from "../clientes/formatadores";

export const SITUACOES = {
  AGENDADA: { rotulo: "Agendada", classe: "text-bg-info" },
  EM_ANDAMENTO: { rotulo: "Em andamento", classe: "text-bg-success" },
  ENCERRADA: { rotulo: "Encerrada", classe: "text-bg-dark" },
  CANCELADA: { rotulo: "Cancelada", classe: "text-bg-secondary" },
};

// Soma dias a uma data "AAAA-MM-DD" (em UTC, sem problemas de fuso).
export function somarDias(dataIso, dias) {
  const [ano, mes, dia] = dataIso.split("-").map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia + dias));
  return data.toISOString().slice(0, 10);
}
