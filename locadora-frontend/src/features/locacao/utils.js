// Formatações e utilitários usados nas telas de locação.

// "2026-12-06" -> "06/12/2026" (sem passar por Date, evitando erro de fuso)
export function formatarData(dataIso) {
  if (!dataIso) return "";
  const [ano, mes, dia] = dataIso.split("-");
  return `${dia}/${mes}/${ano}`;
}

export function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Data de hoje no formato yyyy-MM-dd (fuso local)
export function hojeIso() {
  return somarDias(new Date(), 0);
}

export function somarDias(base, dias) {
  const data = typeof base === "string" ? new Date(`${base}T00:00:00`) : new Date(base);
  data.setDate(data.getDate() + dias);
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${data.getFullYear()}-${mes}-${dia}`;
}

export const SITUACOES = {
  AGENDADA: { rotulo: "Agendada", classe: "text-bg-info" },
  EM_ANDAMENTO: { rotulo: "Em andamento", classe: "text-bg-success" },
  ATRASADA: { rotulo: "Atrasada", classe: "text-bg-warning" },
  DEVOLVIDA: { rotulo: "Devolvida", classe: "text-bg-dark" },
  CANCELADA: { rotulo: "Cancelada", classe: "text-bg-secondary" },
};
