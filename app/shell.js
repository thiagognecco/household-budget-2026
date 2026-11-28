/** Moldura do site: marca, navegação e a seção aberta. */

import { escapeHtml } from "./money.js";
import { renderContas } from "./view-contas.js";
import { renderDespesas } from "./view-despesas.js";
import { renderLancar } from "./view-lancar.js";
import { renderMetas } from "./view-metas.js";
import { renderOrcamento } from "./view-orcamento.js";
import { renderPainel } from "./view-painel.js";
import { renderReceitas } from "./view-receitas.js";

export const NAV = [
  { href: "#/", id: "painel", label: "Painel" },
  { href: "#/receitas", id: "receitas", label: "Receitas" },
  { href: "#/despesas", id: "despesas", label: "Despesas" },
  { href: "#/orcamento", id: "orcamento", label: "Orçamento" },
  { href: "#/contas", id: "contas", label: "Contas" },
  { href: "#/metas", id: "metas", label: "Metas" },
  { href: "#/lancar", id: "lancar", label: "Lançar" },
];

const VIEWS = {
  painel: renderPainel,
  receitas: renderReceitas,
  despesas: renderDespesas,
  orcamento: renderOrcamento,
  contas: renderContas,
  metas: renderMetas,
  lancar: renderLancar,
};

export function currentRoute() {
  const path = (location.hash || "#/").replace(/^#/, "").split("?")[0];
  const name = path === "/" || path === "" ? "painel" : path.replace(/^\//, "");
  return VIEWS[name] ? name : "painel";
}

export function renderShell(state, route, filter) {
  const view = route === "despesas" ? renderDespesas(state, filter) : VIEWS[route](state);
  const links = NAV.map((item) => {
    const on = item.id === route;
    return `<a href="${item.href}"${on ? ' aria-current="page"' : ""}>${item.label}</a>`;
  }).join("");
  const notice = state.notice
    ? `<p class="notice" role="status">${escapeHtml(state.notice)}</p>`
    : "";
  return `<div class="layout">
    <aside>
      <a class="brand" href="#/"><span class="mark" aria-hidden="true"></span> lume</a>
      <p class="family-name">${escapeHtml(state.household.name)}</p>
      <p class="family-meta">${escapeHtml(state.household.people)}</p>
      <nav aria-label="Seções">${links}</nav>
      <p class="aside-note">Números guardados neste navegador.</p>
    </aside>
    <main id="conteudo">
      ${notice}
      ${view}
    </main>
  </div>`;
}
