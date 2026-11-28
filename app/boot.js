/** Primeiro arquivo que o navegador executa. O restante entra só depois. */

const root = document.querySelector("#app");
if (!root) throw new Error("Caderno Lume: falta #app");
const { start } = await import("./app.js");
start(root);
