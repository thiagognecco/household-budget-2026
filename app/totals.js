/** Soma o mês aberto: receitas, despesas, teto, saldo e dinheiro na conta. */

import { EXPENSE_CATEGORIES } from "./seed.js";

export function monthEntries(state) {
  return state.entries.filter((item) => item.month === state.viewMonth);
}

export function sumKind(entries, kind) {
  return entries.filter((item) => item.kind === kind).reduce((total, item) => total + item.amount, 0);
}

export function spentOf(entries, categoryId) {
  return entries
    .filter((item) => item.kind === "expense" && item.category === categoryId)
    .reduce((total, item) => total + item.amount, 0);
}

export function incomeOf(entries, categoryId) {
  return entries
    .filter((item) => item.kind === "income" && item.category === categoryId)
    .reduce((total, item) => total + item.amount, 0);
}

export function budgetRows(state) {
  const entries = monthEntries(state);
  const budgets = state.budgets[state.viewMonth] ?? {};
  return EXPENSE_CATEGORIES.map((category) => {
    const budget = budgets[category.id] ?? 0;
    const spent = spentOf(entries, category.id);
    return { ...category, budget, spent, left: budget - spent };
  });
}

export function aportesOfMonth(state) {
  return state.goals.reduce((total, goal) => total + (goal.aportes[state.viewMonth] ?? 0), 0);
}

export function monthSnapshot(state) {
  const entries = monthEntries(state);
  const income = sumKind(entries, "income");
  const expense = sumKind(entries, "expense");
  const rows = budgetRows(state);
  const budget = rows.reduce((total, row) => total + row.budget, 0);
  const aportes = aportesOfMonth(state);
  const opening = state.openingCash[state.viewMonth] ?? 0;
  return {
    entries,
    income,
    expense,
    balance: income - expense,
    budget,
    left: budget - expense,
    aportes,
    cash: opening + income - expense - aportes,
    rows,
    over: rows.filter((row) => row.spent > row.budget),
  };
}

export function billsOfMonth(state) {
  return state.bills
    .filter((item) => item.showIn === state.viewMonth)
    .slice()
    .sort((a, b) => a.due.localeCompare(b.due));
}

export function barPercent(spent, budget) {
  if (budget <= 0) return spent > 0 ? 100 : 0;
  return Math.max(0, Math.min(100, Math.round((spent / budget) * 100)));
}
