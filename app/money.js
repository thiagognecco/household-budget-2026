/** Formata e lê reais. Todo valor interno continua em centavos. */

export function brl(cents) {
  const sign = cents < 0 ? "−" : "";
  const abs = Math.abs(Math.trunc(cents));
  const reais = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, "0");
  const grouped = String(reais).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}R$ ${grouped},${frac}`;
}

export function brDate(iso) {
  const parts = String(iso).split("-");
  if (parts.length < 3) return iso;
  return `${parts[2]}/${parts[1]}`;
}

export function brDateFull(iso) {
  const parts = String(iso).split("-");
  if (parts.length < 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** Aceita 1.234,56 ou 1234.56. Vazio ou inválido devolve null. Zero só se allowZero. */
export function parseMoney(raw, allowZero = false) {
  let text = String(raw ?? "").trim().replace(/\s/g, "").replace(/^R\$/i, "");
  if (!text) return null;
  if (text.includes(",")) text = text.replaceAll(".", "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return null;
  const [reais, frac = ""] = text.split(".");
  const cents = Number(reais) * 100 + Number(frac.padEnd(2, "0").slice(0, 2));
  if (!Number.isSafeInteger(cents)) return null;
  if (cents === 0) return allowZero ? 0 : null;
  if (cents < 0 || cents > 100000000) return null;
  return cents;
}

export function moneyInput(cents) {
  const abs = Math.abs(Math.trunc(cents));
  const reais = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, "0");
  return `${reais},${frac}`;
}
