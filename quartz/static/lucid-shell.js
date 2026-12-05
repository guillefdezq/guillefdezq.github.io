/* LucidOS shell: only local, allowlisted UI actions. No OS command execution. */
(() => {
  if (window.__lucidShell) return;
  window.__lucidShell = true;
  const aliases = {home:"index",inicio:"index",index:"index",tech:"tecnologia",wiki:"tecnologia",tecnologia:"tecnologia",projects:"proyectos",proyectos:"proyectos",lab:"laboratorio",laboratorio:"laboratorio",hobbies:"hobbies",about:"identidad",identidad:"identidad"};
  const select = s => document.querySelector(s);
  function openPage(key) {
    const link = select('[data-lucid-page="' + key + '"]');
    if (!link) return false;
    link.click();
    return true;
  }
  function graph() {
    const panel = select(".graph");
    if (!panel) { openPage("index"); return; }
    const global = panel.querySelector(".global-graph-icon");
    if (global) global.click();
    else panel.scrollIntoView({block:"start"});
  }
  function focusShell() {
    select("#lucid-command")?.focus();
    select("#lucid-shell")?.scrollIntoView({block:"nearest"});
  }
  document.addEventListener("click", event => {
    const action = event.target.closest?.("[data-lucid-action]")?.dataset.lucidAction;
    if (action === "graph") graph();
    if (action === "shell") focusShell();
  });
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest?.("input,textarea,[contenteditable=true]")) return;
    if (!["F1","F2","F3","F4"].includes(event.key)) return;
    const control = select('[data-lucid-key="' + event.key + '"]');
    if (control) { event.preventDefault(); control.click(); }
  });
  document.addEventListener("submit", event => {
    if (event.target.id !== "lucid-command-form") return;
    event.preventDefault();
    const input = select("#lucid-command"), out = select("#lucid-output");
    const command = input.value.trim();
    input.value = "";
    if (!command) return;
    const [verb, ...args] = command.toLowerCase().split(/\s+/);
    let response = "";
    if (verb === "clear") { out.textContent = ""; return; }
    if (verb === "help") response = "help | ls | cd <sección> | whoami | pwd | graph | clear";
    else if (verb === "ls") response = "index  tecnologia  proyectos  laboratorio  hobbies  identidad";
    else if (verb === "pwd") response = "~/" + (document.body.dataset.slug || "index") + ".md";
    else if (verb === "whoami") response = "Guillermo Fernández Quesada / Lucidtypist";
    else if (verb === "graph") { graph(); response = "Abriendo grafo."; }
    else if (verb === "cd") {
      const key = aliases[args.join(" ")] || (["", "/", "~", ".."].includes(args.join(" ")) ? "index" : null);
      if (key && Object.values(aliases).includes(key)) { openPage(key); response = "Abriendo " + key + ".md"; }
      else response = "Sección no encontrada. Usa ls.";
    } else response = "Comando desconocido. Usa help.";
    out.textContent = (out.textContent + "\n$ " + command + "\n" + response).slice(-6000);
    out.scrollTop = out.scrollHeight;
  });
})();
