/** Estado do caderno: nasce do seed e fica só no localStorage deste navegador. */

import { buildSeed } from "./seed.js";

const KEY = "lume-nogueira-v1";

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return buildSeed();
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.entries) || !Array.isArray(parsed.goals)) {
      return buildSeed();
    }
    return parsed;
  } catch {
    return buildSeed();
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
  return state;
}

export function resetState() {
  localStorage.removeItem(KEY);
  return buildSeed();
}

export function setMonth(state, month) {
  if (!state.budgets[month]) return state;
  return { ...state, viewMonth: month, notice: "" };
}

export function addEntry(state, draft) {
  const entry = {
    id: `lan-${state.nextId}`,
    month: state.viewMonth,
    date: draft.date,
    kind: draft.kind,
    category: draft.category,
    label: draft.label.trim(),
    amount: draft.amount,
    account: "itau",
  };
  return {
    ...state,
    nextId: state.nextId + 1,
    entries: [...state.entries, entry],
    notice: `Lançado: ${entry.label}.`,
  };
}

export function deleteEntry(state, id) {
  const entry = state.entries.find((item) => item.id === id);
  if (!entry) return state;
  let bills = state.bills;
  if (entry.billId) {
    bills = state.bills.map((item) =>
      item.id === entry.billId ? { ...item, status: "aberto", paidOn: null } : item,
    );
  }
  return {
    ...state,
    entries: state.entries.filter((item) => item.id !== id),
    bills,
    notice: "Lançamento excluído.",
  };
}

export function setBudget(state, categoryId, cents) {
  const month = state.viewMonth;
  return {
    ...state,
    budgets: {
      ...state.budgets,
      [month]: { ...state.budgets[month], [categoryId]: cents },
    },
    notice: "Teto atualizado.",
  };
}

export function setAporte(state, goalId, cents) {
  return {
    ...state,
    goals: state.goals.map((goal) => {
      if (goal.id !== goalId) return goal;
      const previous = goal.aportes[state.viewMonth] ?? 0;
      const delta = cents - previous;
      return {
        ...goal,
        aportes: { ...goal.aportes, [state.viewMonth]: cents },
        balances: {
          ...goal.balances,
          [state.viewMonth]: (goal.balances[state.viewMonth] ?? 0) + delta,
        },
      };
    }),
    notice: "Aporte da caixinha atualizado.",
  };
}

export function payBill(state, billId) {
  const bill = state.bills.find((item) => item.id === billId);
  if (!bill || bill.status === "pago") return state;
  const entryId = `pago-${bill.id}`;
  const already = state.entries.some((item) => item.id === entryId);
  const entries = already
    ? state.entries
    : [
        ...state.entries,
        {
          id: entryId,
          month: state.viewMonth,
          date: bill.due.startsWith(state.viewMonth) ? bill.due : `${state.viewMonth}-28`,
          kind: "expense",
          category: bill.category,
          label: `${bill.label} (conta paga)`,
          amount: bill.amount,
          account: "itau",
          billId: bill.id,
        },
      ];
  return {
    ...state,
    entries,
    bills: state.bills.map((item) =>
      item.id === billId ? { ...item, status: "pago", paidOn: bill.due } : item,
    ),
    notice: `${bill.label} marcada como paga e lançada nas despesas.`,
  };
}

export function undoBill(state, billId) {
  const bill = state.bills.find((item) => item.id === billId);
  if (!bill || bill.status !== "pago") return state;
  const entryId = `pago-${bill.id}`;
  return {
    ...state,
    entries: state.entries.filter((item) => item.id !== entryId),
    bills: state.bills.map((item) =>
      item.id === billId ? { ...item, status: "aberto", paidOn: null } : item,
    ),
    notice: `${bill.label} voltou para em aberto.`,
  };
}
