/** Despesas por categoria, com filtro e a fatia de cada uma no mês. */

import { brDate, brl, escapeHtml } from "./money.js";
import { budgetRows, monthSnapshot } from "./totals.js";
import { monthSwitch } from "./view-painel.js";

function wheelStyle(rows, total) {
  if (total <= 0) return "background:#e7dccb";
  let cursor = 0;
  const stops = rows
    .filter((row) => row.spent > 0)
    .map((row) => {
      const start = cursor;
      cursor += (row.spent / total) * 100;
      return `${row.tint} ${start.toFixed(2)}% ${cursor.toFixed(2)}%`;
    });
  return `background:conic-gradient(${stops.join(",")})`;
}

export function renderDespesas(state, filter) {
  const snap = monthSnapshot(state);
  const active = filter || "todas";
  const chips = [`<button type="button" class="chip${active === "todas" ? " is-on" : ""}" data-action="filter" data-category="todas" aria-pressed="${active === "todas"}">Todas</button>`]
    .concat(
      snap.rows.map(
        (row) =>
          `<button type="button" class="chip${active === row.id ? " is-on" : ""}" data-action="filter" data-category="${row.id}" aria-pressed="${active === row.id}">${escapeHtml(row.name)}</button>`,
      ),
    )
    .join("");

  const visible = snap.entries
    .filter((item) => item.kind === "expense" && (active === "todas" || item.category === active))
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date) || a.label.localeCompare(b.label));

  const list = visible.length
    ? visible
        .map((item) => {
          const category = snap.rows.find((row) => row.id === item.category);
          return `<li>
            <span><time datetime="${item.date}">${brDate(item.date)}</time> ${escapeHtml(item.label)} <em>${escapeHtml(category?.name ?? "")}</em></span>
            <b>${brl(item.amount)}</b>
          </li>`;
        })
        .join("")
    : `<li class="quiet">Nenhuma despesa neste filtro.</li>`;

  const legend = snap.rows
    .map(
      (row) =>
        `<li><i style="background:${row.tint}"></i><span>${escapeHtml(row.name)}</span><b>${brl(row.spent)}</b></li>`,
    )
    .join("");

  const shown = visible.reduce((total, item) => total + item.amount, 0);

  return `<header class="page-head">
      <div>
        <p class="kicker">Para onde foi</p>
        <h1>Despesas</h1>
        <p class="lede">Cada compra do mês, da feira ao IPVA ainda por vir. Total lançado: ${brl(snap.expense)}.</p>
      </div>
      ${monthSwitch(state)}
    </header>
    <section class="split">
      <article class="card wheel-card">
        <h2>Por categoria</h2>
        <div class="wheel" style="${wheelStyle(budgetRows(state), snap.expense)}" role="img" aria-label="Divisão das despesas"></div>
        <ul class="legend">${legend}</ul>
      </article>
      <article class="card">
        <header class="card-head"><h2>Lançamentos</h2><b>${brl(shown)}</b></header>
        <div class="chips" role="group" aria-label="Filtrar categoria">${chips}</div>
        <ul class="plain">${list}</ul>
      </article>
    </section>`;
}
