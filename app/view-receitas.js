/** Receitas do mês, agrupadas por origem. */

import { INCOME_CATEGORIES } from "./seed.js";
import { brDate, brl, escapeHtml } from "./money.js";
import { incomeOf, monthSnapshot } from "./totals.js";
import { monthSwitch } from "./view-painel.js";

export function renderReceitas(state) {
  const snap = monthSnapshot(state);
  const groups = INCOME_CATEGORIES.map((category) => {
    const rows = snap.entries.filter((item) => item.kind === "income" && item.category === category.id);
    const total = incomeOf(snap.entries, category.id);
    const list = rows.length
      ? rows
          .map(
            (item) =>
              `<li><span><time datetime="${item.date}">${brDate(item.date)}</time> ${escapeHtml(item.label)}</span><b>${brl(item.amount)}</b></li>`,
          )
          .join("")
      : `<li class="quiet">Nada nesta origem no mês.</li>`;
    return `<article class="card">
      <header class="card-head"><h2>${escapeHtml(category.name)}</h2><b>${brl(total)}</b></header>
      <ul class="plain">${list}</ul>
    </article>`;
  }).join("");

  return `<header class="page-head">
      <div>
        <p class="kicker">O que entrou</p>
        <h1>Receitas</h1>
        <p class="lede">Salários, a kitnet da avó Lúcia e o freelance da Marina. Total do mês: ${brl(snap.income)}.</p>
      </div>
      ${monthSwitch(state)}
    </header>
    <section class="stats stats-3">
      ${INCOME_CATEGORIES.map((category) => `<article class="stat"><span>${escapeHtml(category.name)}</span><b>${brl(incomeOf(snap.entries, category.id))}</b></article>`).join("")}
    </section>
    <div class="stack">${groups}</div>
    <p class="page-link"><a class="text-link" href="#/lancar">Lançar outra receita</a></p>`;
}
