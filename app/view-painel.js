/** Painel do mês: saldo, teto contra gasto, contas e caixinhas. */

import { MONTHS } from "./seed.js";
import { brl, escapeHtml } from "./money.js";
import { aportesOfMonth, barPercent, billsOfMonth, monthSnapshot } from "./totals.js";

function monthSwitch(state) {
  const buttons = MONTHS.map((month) => {
    const on = month.id === state.viewMonth;
    return `<button type="button" class="month-btn${on ? " is-on" : ""}" data-action="month" data-month="${month.id}" aria-pressed="${on ? "true" : "false"}">${month.label}</button>`;
  }).join("");
  return `<div class="month-switch" role="group" aria-label="Mês do caderno">${buttons}</div>`;
}

function lede(state, snap) {
  const month = MONTHS.find((item) => item.id === state.viewMonth);
  const label = month?.label ?? "Este mês";
  if (snap.over.length) {
    const names = snap.over.map((row) => row.name.toLowerCase()).join(" e ");
    return `${label}: ${names} passou do teto. O saldo do mês segue positivo.`;
  }
  if (month?.closed) return "Outubro fechado, dentro dos tetos. Neste mês não entrou freelance.";
  return "Novembro dentro dos tetos. O que sobra pode ir para as caixinhas.";
}

export function renderPainel(state) {
  const snap = monthSnapshot(state);
  const month = MONTHS.find((item) => item.id === state.viewMonth);
  const bars = snap.rows
    .map((row) => {
      const over = row.spent > row.budget;
      const width = barPercent(row.spent, row.budget);
      return `<li>
        <div class="bar-label"><span>${escapeHtml(row.name)}</span><span>${brl(row.spent)} <em>de ${brl(row.budget)}</em></span></div>
        <div class="bar${over ? " is-over" : ""}" role="img" aria-label="${escapeHtml(row.name)} ${width}%"><span style="width:${width}%"></span></div>
      </li>`;
    })
    .join("");

  const openBills = billsOfMonth(state).filter((item) => item.status === "aberto");
  const billList = openBills.length
    ? openBills
        .slice(0, 4)
        .map(
          (item) =>
            `<li><span>${escapeHtml(item.label)}</span><b>${brl(item.amount)}</b></li>`,
        )
        .join("")
    : `<li class="quiet">Nenhuma conta em aberto neste mês.</li>`;
  const extra =
    openBills.length > 4 ? `<p class="quiet">+ ${openBills.length - 4} contas na lista completa.</p>` : "";
  const pending = openBills.reduce((total, item) => total + item.amount, 0);

  const goals = state.goals
    .map((goal) => {
      const balance = goal.balances[state.viewMonth] ?? 0;
      const width = barPercent(balance, goal.target);
      return `<li>
        <div class="bar-label"><span>${escapeHtml(goal.name)}</span><span>${brl(balance)}</span></div>
        <div class="bar is-gold" role="img" aria-label="${escapeHtml(goal.name)} ${width}%"><span style="width:${width}%"></span></div>
      </li>`;
    })
    .join("");

  return `<header class="page-head">
      <div>
        <p class="kicker">${escapeHtml(month?.label ?? "")} 2026 · ${escapeHtml(state.household.place)}</p>
        <h1>Painel do mês</h1>
        <p class="lede">${escapeHtml(lede(state, snap))}</p>
      </div>
      ${monthSwitch(state)}
    </header>
    <section class="stats" aria-label="Resumo do mês">
      <article class="stat"><span>Receitas</span><b>${brl(snap.income)}</b></article>
      <article class="stat"><span>Despesas</span><b>${brl(snap.expense)}</b></article>
      <article class="stat stat-balance"><span>Saldo do mês</span><b>${brl(snap.balance)}</b></article>
      <article class="stat"><span>Na conta Itaú</span><b>${brl(snap.cash)}</b></article>
    </section>
    <section class="split">
      <article class="card">
        <header class="card-head"><h2>Orçamento × gasto</h2><a href="#/orcamento">Ajustar tetos</a></header>
        <ul class="bars">${bars}</ul>
        <p class="quiet">Teto do mês ${brl(snap.budget)} · folga ${brl(snap.left)}</p>
      </article>
      <div class="stack">
        <article class="card">
          <header class="card-head"><h2>Contas a pagar</h2><a href="#/contas">Ver lista</a></header>
          <p class="figure">${brl(pending)} <span>em aberto</span></p>
          <ul class="plain">${billList}</ul>
          ${extra}
        </article>
        <article class="card">
          <header class="card-head"><h2>Caixinhas</h2><a href="#/metas">Ajustar aportes</a></header>
          <p class="figure">${brl(aportesOfMonth(state))} <span>separados neste mês</span></p>
          <ul class="bars">${goals}</ul>
        </article>
      </div>
    </section>`;
}

export { monthSwitch };
