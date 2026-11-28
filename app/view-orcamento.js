/** Teto de cada categoria contra o que já foi gasto, com ajuste do valor. */

import { brl, escapeHtml, moneyInput } from "./money.js";
import { barPercent, monthSnapshot } from "./totals.js";
import { monthSwitch } from "./view-painel.js";

export function renderOrcamento(state) {
  const snap = monthSnapshot(state);
  const rows = snap.rows
    .map((row) => {
      const over = row.spent > row.budget;
      const width = barPercent(row.spent, row.budget);
      const status = over ? `passou ${brl(row.spent - row.budget)}` : `folga ${brl(row.left)}`;
      return `<li class="budget-row">
        <div class="budget-name">
          <strong>${escapeHtml(row.name)}</strong>
          <span class="${over ? "is-over-text" : ""}">${status}</span>
        </div>
        <div class="bar${over ? " is-over" : ""}"><span style="width:${width}%"></span></div>
        <p class="spent-line">Gasto ${brl(row.spent)}</p>
        <form class="inline-form" data-action="budget" data-category="${row.id}">
          <label>Teto <input name="amount" inputmode="decimal" value="${moneyInput(row.budget)}" autocomplete="off"></label>
          <button type="submit">Salvar teto</button>
        </form>
      </li>`;
    })
    .join("");

  return `<header class="page-head">
      <div>
        <p class="kicker">Combinado × realizado</p>
        <h1>Orçamento</h1>
        <p class="lede">Gasto ${brl(snap.expense)} de um teto de ${brl(snap.budget)}. Salvar o teto muda a folga na hora.</p>
      </div>
      ${monthSwitch(state)}
    </header>
    <section class="stats stats-3">
      <article class="stat"><span>Teto do mês</span><b>${brl(snap.budget)}</b></article>
      <article class="stat"><span>Gasto</span><b>${brl(snap.expense)}</b></article>
      <article class="stat"><span>Folga</span><b>${brl(snap.left)}</b></article>
    </section>
    <ul class="budget-list">${rows}</ul>`;
}
