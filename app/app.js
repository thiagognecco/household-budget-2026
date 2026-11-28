/** Liga as seções, grava o caderno e faz cada controle mudar os números. */

import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "./seed.js";
import { parseMoney } from "./money.js";
import { currentRoute, renderShell } from "./shell.js";
import {
  addEntry,
  deleteEntry,
  loadState,
  payBill,
  resetState,
  saveState,
  setAporte,
  setBudget,
  setMonth,
  undoBill,
} from "./store.js";
import { fillCategories } from "./view-lancar.js";

function showError(form, message) {
  const slot = form.querySelector(".form-error");
  if (!slot) return;
  slot.hidden = !message;
  slot.textContent = message || "";
}

function readAmount(form, allowZero) {
  const input = form.querySelector('input[name="amount"]');
  const cents = parseMoney(input.value, allowZero);
  if (cents === null) {
    input.setCustomValidity(allowZero ? "Use um valor como 400,00." : "Informe um valor maior que zero.");
    input.reportValidity();
    input.setCustomValidity("");
    return null;
  }
  return cents;
}

export function start(root) {
  let state = loadState();
  let filter = "todas";

  function redraw() {
    root.innerHTML = renderShell(state, currentRoute(), filter);
  }

  function commit(next) {
    state = next;
    saveState(state);
    redraw();
  }

  root.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    if (!target || target.tagName === "FORM") return;
    const action = target.dataset.action;
    if (action === "month") {
      commit(setMonth(state, target.dataset.month));
      return;
    }
    if (action === "filter") {
      filter = target.dataset.category || "todas";
      redraw();
      return;
    }
    if (action === "pay-bill") {
      commit(payBill(state, target.dataset.id));
      return;
    }
    if (action === "undo-bill") {
      commit(undoBill(state, target.dataset.id));
      return;
    }
    if (action === "delete-entry") {
      const entry = state.entries.find((item) => item.id === target.dataset.id);
      if (!entry) return;
      if (!window.confirm(`Excluir "${entry.label}"?`)) return;
      commit(deleteEntry(state, entry.id));
    }
  });

  root.addEventListener("change", (event) => {
    if (event.target.name !== "kind") return;
    const select = root.querySelector('select[name="category"]');
    if (select) fillCategories(select, event.target.value);
  });

  root.addEventListener("submit", (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    const action = form.dataset.action;
    if (!action) return;
    event.preventDefault();

    if (action === "reset") {
      if (!window.confirm("Restaurar o caderno original da família Nogueira?")) return;
      state = resetState();
      filter = "todas";
      redraw();
      return;
    }

    if (action === "budget") {
      const cents = readAmount(form, true);
      if (cents === null) return;
      commit(setBudget(state, form.dataset.category, cents));
      return;
    }

    if (action === "aporte") {
      const cents = readAmount(form, true);
      if (cents === null) return;
      commit(setAporte(state, form.dataset.goal, cents));
      return;
    }

    if (action === "add-entry") {
      const kind = new FormData(form).get("kind") === "income" ? "income" : "expense";
      const allowed = kind === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
      const category = String(new FormData(form).get("category") || "");
      const label = String(new FormData(form).get("label") || "").trim();
      const date = String(new FormData(form).get("date") || "");
      if (!date.startsWith(state.viewMonth)) {
        showError(form, "A data precisa cair no mês que está aberto.");
        return;
      }
      if (!allowed.some((item) => item.id === category)) {
        showError(form, "Escolha uma categoria deste tipo.");
        return;
      }
      if (label.length < 3) {
        showError(form, "Descreva o lançamento com pelo menos 3 letras.");
        return;
      }
      const amount = parseMoney(form.querySelector('input[name="amount"]').value, false);
      if (amount === null) {
        showError(form, "Informe um valor maior que zero, como 86,90.");
        return;
      }
      showError(form, "");
      commit(addEntry(state, { kind, category, label, date, amount }));
    }
  });

  window.addEventListener("hashchange", () => {
    state = { ...state, notice: "" };
    redraw();
  });

  redraw();
}
