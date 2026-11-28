/** Contas a pagar: o que já saiu e o que ainda vence. */

import { categoryById } from "./seed.js";
import { brDateFull, brl, escapeHtml } from "./money.js";
import { billsOfMonth } from "./totals.js";
import { monthSwitch } from "./view-painel.js";

function row(state, bill, open) {
  const category = categoryById(bill.category);
  const undo = state.entries.some((item) => item.id === `pago-${bill.id}`);
  const action = open
    ? `<button type="button" data-action="pay-bill" data-id="${bill.id}">Marcar como paga</button>`
    : undo
      ? `<button type="button" class="ghost" data-action="undo-bill" data-id="${bill.id}">Desfazer pagamento</button>`
      : `<span class="badge">Pago em ${brDateFull(bill.paidOn || bill.due)}</span>`;
  return `<li class="bill">
    <div>
      <strong>${escapeHtml(bill.label)}</strong>
      <span>${escapeHtml(bill.payee)} · ${escapeHtml(category?.name ?? "")} · vence ${brDateFull(bill.due)}</span>
    </div>
    <b>${brl(bill.amount)}</b>
    ${action}
  </li>`;
}

export function renderContas(state) {
  const bills = billsOfMonth(state);
  const open = bills.filter((item) => item.status === "aberto");
  const paid = bills.filter((item) => item.status === "pago");
  const pending = open.reduce((total, item) => total + item.amount, 0);
  const settled = paid.reduce((total, item) => total + item.amount, 0);

  return `<header class="page-head">
      <div>
        <p class="kicker">Vencimentos</p>
        <h1>Contas a pagar</h1>
        <p class="lede">Marcar como paga lança o valor nas despesas deste mês e tira a conta da fila.</p>
      </div>
      ${monthSwitch(state)}
    </header>
    <section class="stats stats-3">
      <article class="stat"><span>Em aberto</span><b>${brl(pending)}</b></article>
      <article class="stat"><span>Já pagas no mês</span><b>${brl(settled)}</b></article>
      <article class="stat"><span>Contas na lista</span><b>${bills.length}</b></article>
    </section>
    <article class="card">
      <h2>Em aberto</h2>
      <ul class="bills">${open.length ? open.map((item) => row(state, item, true)).join("") : `<li class="quiet">Nada em aberto.</li>`}</ul>
    </article>
    <article class="card">
      <h2>Pagas</h2>
      <ul class="bills">${paid.length ? paid.map((item) => row(state, item, false)).join("") : `<li class="quiet">Nenhuma conta paga neste mês.</li>`}</ul>
    </article>`;
}
