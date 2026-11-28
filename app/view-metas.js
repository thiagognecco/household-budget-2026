/** Metas de poupança e o aporte de cada caixinha no mês. */

import { brl, escapeHtml, moneyInput } from "./money.js";
import { aportesOfMonth, barPercent, monthSnapshot } from "./totals.js";
import { monthSwitch } from "./view-painel.js";

export function renderMetas(state) {
  const snap = monthSnapshot(state);
  const cards = state.goals
    .map((goal) => {
      const balance = goal.balances[state.viewMonth] ?? 0;
      const aporte = goal.aportes[state.viewMonth] ?? 0;
      const width = barPercent(balance, goal.target);
      const missing = Math.max(0, goal.target - balance);
      return `<article class="card goal">
        <header class="card-head"><h2>${escapeHtml(goal.name)}</h2><b>${width}%</b></header>
        <p>${escapeHtml(goal.note)}</p>
        <div class="bar is-gold" role="img" aria-label="${width}% da meta"><span style="width:${width}%"></span></div>
        <p class="goal-figures"><span>Na caixinha ${brl(balance)}</span><span>Meta ${brl(goal.target)}</span><span>Falta ${brl(missing)}</span></p>
        <form class="inline-form" data-action="aporte" data-goal="${goal.id}">
          <label>Aporte deste mês <input name="amount" inputmode="decimal" value="${moneyInput(aporte)}" autocomplete="off"></label>
          <button type="submit">Salvar aporte</button>
        </form>
      </article>`;
    })
    .join("");

  return `<header class="page-head">
      <div>
        <p class="kicker">Dinheiro separado</p>
        <h1>Metas e caixinhas</h1>
        <p class="lede">O aporte sai do saldo da conta Itaú. A reserva, Gramado e o notebook da Clara andam juntos.</p>
      </div>
      ${monthSwitch(state)}
    </header>
    <section class="stats stats-3">
      <article class="stat"><span>Aportes do mês</span><b>${brl(aportesOfMonth(state))}</b></article>
      <article class="stat"><span>Saldo do mês</span><b>${brl(snap.balance)}</b></article>
      <article class="stat"><span>Na conta depois dos aportes</span><b>${brl(snap.cash)}</b></article>
    </section>
    <div class="goal-grid">${cards}</div>`;
}
