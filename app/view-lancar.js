/** Formulário para lançar, corrigir e apagar um valor do mês. */

import { ACCOUNTS, EXPENSE_CATEGORIES, INCOME_CATEGORIES, MONTHS } from "./seed.js";
import { brDate, brl, escapeHtml } from "./money.js";
import { monthSnapshot } from "./totals.js";

function options(list) {
  return list.map((item) => `<option value="${item.id}">${escapeHtml(item.name)}</option>`).join("");
}

export function renderLancar(state) {
  const snap = monthSnapshot(state);
  const month = MONTHS.find((item) => item.id === state.viewMonth);
  const defaultDate = state.viewMonth === "2026-11" ? "2026-11-28" : "2026-10-31";
  const lastDay = state.viewMonth === "2026-11" ? "2026-11-30" : "2026-10-31";
  const recent = snap.entries
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 8);
  const account = ACCOUNTS[0].name;

  const list = recent
    .map((item) => {
      const kind = item.kind === "income" ? "Receita" : "Despesa";
      return `<li>
        <span><time datetime="${item.date}">${brDate(item.date)}</time> ${kind} · ${escapeHtml(item.label)}</span>
        <b class="${item.kind === "income" ? "is-in" : ""}">${item.kind === "income" ? "+" : "−"}${brl(item.amount)}</b>
        <button type="button" class="ghost" data-action="delete-entry" data-id="${escapeHtml(item.id)}">Excluir</button>
      </li>`;
    })
    .join("");

  return `<header class="page-head">
      <div>
        <p class="kicker">Ajustar o caderno</p>
        <h1>Lançar valor</h1>
        <p class="lede">Entra em ${escapeHtml(month?.label ?? "mês")} na ${escapeHtml(account)}. O saldo deste mês está em ${brl(snap.balance)}.</p>
      </div>
    </header>
    <section class="split">
      <form class="card form" id="entry-form" data-action="add-entry">
        <label>Data <input name="date" type="date" required value="${defaultDate}" min="${state.viewMonth}-01" max="${lastDay}"></label>
        <fieldset>
          <legend>Tipo</legend>
          <label class="check"><input type="radio" name="kind" value="expense" checked> Despesa</label>
          <label class="check"><input type="radio" name="kind" value="income"> Receita</label>
        </fieldset>
        <label>Categoria
          <select name="category" data-expense="${escapeHtml(options(EXPENSE_CATEGORIES))}" data-income="${escapeHtml(options(INCOME_CATEGORIES))}">
            ${options(EXPENSE_CATEGORIES)}
          </select>
        </label>
        <label>Descrição <input name="label" required minlength="3" maxlength="80" placeholder="Ex.: Feira de sábado" autocomplete="off"></label>
        <label>Valor em reais <input name="amount" inputmode="decimal" required placeholder="0,00" autocomplete="off"></label>
        <p class="form-error" id="form-error" hidden></p>
        <button type="submit">Guardar lançamento</button>
      </form>
      <article class="card">
        <header class="card-head"><h2>Últimos do mês</h2><a href="#/despesas">Ver despesas</a></header>
        <ul class="bills">${list}</ul>
        <form data-action="reset">
          <p class="quiet">Restaurar devolve o caderno de outubro e novembro, como no primeiro dia.</p>
          <button type="submit" class="ghost">Restaurar caderno</button>
        </form>
      </article>
    </section>`;
}

export function fillCategories(select, kind) {
  const raw = kind === "income" ? select.getAttribute("data-income") : select.getAttribute("data-expense");
  if (raw) select.innerHTML = raw;
}
