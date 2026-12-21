/*! Lucide / Feather · see assets/Lucide-LICENSE.txt */
const glyphs = {
  ShieldCheck:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  House:
    '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  Users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  Bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  Utensils:
    '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  Droplet:
    '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  BedDouble:
    '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
  ArrowLeftRight:
    '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  Images:
    '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect x="8" y="2" width="14" height="14" rx="2"/>',
  History:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  ChartColumn:
    '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  Settings:
    '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
  LockKeyhole:
    '<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',
  Landmark:
    '<path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
  Calendar:
    '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  Clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  ChevronDown: '<path d="m6 9 6 6 6-6"/>',
  Camera:
    '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
  Plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  Siren:
    '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1"/><path d="M18.5 4.5 18 5"/><path d="M2 12h1"/><path d="M12 2v1"/><path d="m4.929 4.929.707.707"/><path d="M12 12v6"/>',
  TriangleAlert:
    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  Search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  ListFilter: '<path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/>',
  CircleCheck: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  OctagonAlert:
    '<path d="M12 16h.01"/><path d="M12 8v4"/><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/>',
  ArrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  UserRound: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  Menu: '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  X: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  ClipboardCheck:
    '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  Eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  EyeOff:
    '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  KeyRound:
    '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
  FileText:
    '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  LogOut:
    '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
  ClipboardList:
    '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  ShieldAlert:
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  ImagePlus:
    '<path d="M16 5h6"/><path d="M19 2v6"/><path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/><circle cx="9" cy="9" r="2"/>',
  CircleUserRound:
    '<path d="M17.925 20.056a6 6 0 0 0-11.851.001"/><circle cx="12" cy="11" r="4"/><circle cx="12" cy="12" r="10"/>',
  Check: '<path d="M20 6 9 17l-5-5"/>',
  CircleAlert:
    '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
};
const $ = (s) => document.querySelector(s),
  box = $("#box"),
  app = $("#app");
const esc = (x) =>
  String(x ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const api = B.api || localApi;
const adm = B.role === "Administrador",
  supervisor = adm || B.role === "Delegado";
const btn = (label, cmd, c = "") =>
  '<button type="button" class="' +
  c +
  '" data-cmd="' +
  cmd +
  '">' +
  label +
  "</button>";
const field = (label, key, type = "text", val = "", extra = "required") =>
  "<label>" +
  label +
  '<input name="' +
  key +
  '" type="' +
  type +
  '" value="' +
  esc(val) +
  '" ' +
  extra +
  "></label>";
const select = (label, key, values, sel) =>
  "<label>" +
  label +
  '<select name="' +
  key +
  '">' +
  values
    .map(
      (v) =>
        "<option " + (v === sel ? "selected" : "") + ">" + esc(v) + "</option>",
    )
    .join("") +
  "</select></label>";
const form = (op, body, submit) =>
  '<form data-op="' +
  op +
  '">' +
  body +
  '<div class="err" role="alert"></div><button class="go full">' +
  submit +
  "</button></form>";
const line = (a, b, c = "") =>
  '<div class="line"><div class="grow"><h3>' +
  esc(a) +
  "</h3><p>" +
  esc(b) +
  "</p></div>" +
  c +
  "</div>";
let S,
  offset = 0,
  view = 0,
  filter = "",
  last = Date.now(),
  lastTouch = Date.now(),
  pending = false,
  toast,
  refreshId = 0;
const now = () => Date.now() + offset,
  ms = (t) => new Date(t).getTime(),
  hour = 3600000;
const iso = (t) => new Date(ms(t) - 4 * hour).toISOString().slice(0, 16);
const day = (t) => iso(t).slice(0, 10),
  clock = (t) => iso(t).slice(11),
  date = (t) => day(t).split("-").reverse().join("/") + " " + clock(t);
let renderedMinute;
function notify(s) {
  clearTimeout(toast);
  $("#notice").textContent = s;
  toast = setTimeout(
    () => $("#notice") && ($("#notice").textContent = ""),
    5500,
  );
}
function error(e) {
  const el = box.open ? box.querySelector(".err") : app.querySelector(".err");
  if (el) {
    el.textContent = e.message;
    el.scrollIntoView({ block: "nearest" });
  } else if (box.open) {
    let p = document.createElement("p");
    p.className = "err";
    p.textContent = e.message;
    box.append(p);
  } else notify(e.message);
}
function modal(title, html) {
  box.innerHTML =
    '<div class="flex"><h2 id="dialog-title" class="grow">' +
    esc(title) +
    "</h2>" +
    btn("Fechar", "close", "ghost") +
    "</div>" +
    html;
  if (!box.open) box.showModal();
  box.scrollTop = 0;
}
async function localApi(op, data = {}) {
  const body = data instanceof FormData ? data : new FormData();
  if (body !== data) for (let k in data) body.set(k, data[k]);
  body.set("op", op);
  body.set("actor", B.actor);
  const r = await fetch("/api", {
    method: "POST",
    body,
    headers: { "X-CSRFToken": B.csrf },
    signal: AbortSignal.timeout(60000),
  });
  if (!r.ok)
    throw Error(
      "Falha " +
        r.status +
        ". Confira a conexão, o tamanho da foto e a sessão.",
    );
  if (!r.headers.get("content-type").includes("json")) return r.blob();
  const out = await r.json();
  if (out.error) throw Error(out.error);
  if (out.expired || out.reload) {
    location.replace("/");
    throw Error("Atualizando sessão…");
  }
  return out;
}
function password() {
  return form(
    "password",
    field("Senha atual ou temporária", "current", "password") +
      field(
        "Nova senha · mínimo de 12 caracteres",
        "password",
        "password",
        "",
        'required minlength="12" autocomplete="new-password"',
      ) +
      field("Repita a nova senha", "confirm", "password"),
    "Salvar nova senha",
  );
}
const icon = (name) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" class="ico">${glyphs[name]}</svg>`;
const action = (name, label, cmd, style = "") =>
  btn(icon(name) + "<span>" + esc(label) + "</span>", cmd, style);
const brand = `<div class="brand">${icon("ShieldCheck")}SICUST</div>`;
const closeMenu = () => {
  document.body.classList.remove("menu-open");
  $("#burger")?.setAttribute("aria-expanded", "false");
};
function access() {
  app.innerHTML = `<main class="login">
    <div class="intro">${brand}<h1>Sistema Integrado de<br>Controle de Custodiados</h1>
      <div class="tagline">${icon("Landmark")} Polícia Judiciária Civil · MT</div>
    </div>
    <section class="auth">
      <div class="kicker">${icon("LockKeyhole")} Acesso restrito</div>
      <h2>${B.temp ? "Defina sua senha" : "Entrar no SICUST"}</h2>
      <p>${B.temp ? "Troca obrigatória no primeiro acesso." : B.cloud ? "Use a conta autorizada para esta unidade." : "Identifique-se para abrir o painel do plantão."}</p>
      ${
        B.temp
          ? password() + btn("Trocar policial", "logout", "ghost")
          : form(
              "login",
              field(
                B.cloud ? "E-mail" : "E-mail ou matrícula",
                "user",
                B.cloud ? "email" : "text",
                "",
                'required autocomplete="username" autocapitalize="off" spellcheck="false" autofocus',
              ) +
                '<div class="pass">' +
                field(
                  "Senha",
                  "password",
                  "password",
                  "",
                  'required autocomplete="current-password"',
                ) +
                '<button type="button" data-cmd="show" aria-label="Mostrar senha">' +
                icon("Eye") +
                "</button></div>",
              "Acessar o plantão " + icon("ArrowRight"),
            )
      }
      <footer>Ambiente piloto · Use apenas dados fictícios</footer>
    </section></main>`;
  app.querySelector("input")?.focus();
}
const sections = [
  ["House", "Visão geral"],
  ["Users", "Custodiados"],
  ["Bell", "Alertas"],
  ["History", "Histórico"],
  ["ChartColumn", "Relatórios"],
  ["ShieldAlert", "Auditoria"],
  ["Settings", "Administração"],
  ["Utensils", "Alimentação"],
  ["Droplet", "Água potável"],
  ["BedDouble", "Higiene e cela"],
  ["ArrowLeftRight", "Transferências"],
  ["Images", "Galeria"],
];
const overview = (i) => i <= 2 || i >= 7;
const pageTitle = (i) => (i === 0 ? "Painel do plantão" : sections[i][1]);
let narrow = "all";
function shell() {
  const navItem = (i) => action(...sections[i], "tab:" + i);
  const user =
    (B.display || B.user)
      .split(" / ")[0]
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .trim()
      .toUpperCase() || "PLANTONISTA";
  const initials = user
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  app.innerHTML = `<button type="button" class="scrim" aria-label="Fechar menu" data-cmd="menu"></button>
 <aside>${brand}<nav><h3>Plantão</h3>${[0, 1, 2, 7, 8, 9, 10].map(navItem).join("")}
 <hr><h3>Registros</h3>${[11, 3, 4].map(navItem).join("")}${supervisor ? navItem(5) : ""}
 </nav><div class="tail"><hr>${action("Settings", "Configurações", adm ? "tab:6" : "account")}${action("LockKeyhole", "Bloquear", "logout")}</div></aside>
 <main class="desktop"><header>
 <button id="burger" aria-expanded="false" aria-label="Abrir menu" data-cmd="menu">${icon("Menu")}</button>
 <div class="site">${icon("Landmark")}<div><strong id="unit">SICUST</strong><span id="city">Mato Grosso</span></div></div>
 <div class="key">
 <span class="good"><b>Verde</b> — permanência inferior a 18h.</span>
 <span class="warn"><b>Laranja</b> — entre 18h e 24h.</span>
 <span class="bad"><b>Vermelho</b> — superior a 24h.</span></div>
 <div id="stamp"></div>
 <button class="user" data-cmd="account" aria-label="Conta e senha"><b>${esc(initials)}</b><span>${esc(user)}<small>${esc(B.cloud ? "Plantonista" : B.role)}</small></span>${icon("ChevronDown")}</button>
 </header>
 <div class="workspace">
 <div id="status" class="err" role="alert"></div>
 <div class="headline"><h1 id="title">Painel do plantão</h1>
 ${action("Camera", "Registrar evento", "pick", "outline")}${action("Plus", "Nova entrada", "entry", "go")}</div>
 <div id="stats"></div>
 <div class="overview" hidden>
 <table aria-label="Resumo de todas as custódias ativas">
 <thead><tr><th scope="col">Custodiado</th><th scope="col">Entrada</th><th scope="col">Permanência</th><th scope="col">Última refeição</th><th scope="col">Situação</th></tr></thead>
 <tbody></tbody></table></div>
 <div class="bar" id="search">
 <h2 id="subtitle">Custódias ativas</h2><label class="find">${icon("Search")}<input name="q" autocomplete="off" type="search" placeholder="Buscar nome ou cela" aria-label="Buscar nome, procedimento ou cela"></label>
 <label class="filter">${icon("ListFilter")}<span>Filtros</span>
 <select id="scope" aria-label="Filtrar permanência"><option value="all">Todas</option><option value="good">Menos de 18h</option><option value="warn">18h a 24h</option><option value="bad">Acima de 24h</option></select></label></div>
 <div class="scale">
 ${[
   ["good", "CircleCheck", "Menos de 18h", "Prazo regular"],
   ["warn", "TriangleAlert", "De 18h a 24h", "Atenção preventiva"],
   ["bad", "OctagonAlert", "Acima de 24h", "Prazo excedido"],
 ]
   .map(
     ([c, i, t, d]) =>
       `<button class="${c}" data-cmd="scope:${c}">${icon(i)}<span><b>${t}</b>${d}</span></button>`,
   )
   .join("")}
 </div><div id="content"></div></div>
 <footer class="tools-footer">
   <a class="tools-link" href="https://delta369369.github.io/central-ferramentas/"
      target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"
      aria-label="Acessar a Central de Ferramentas de Delta Victor em nova aba">
     <img src="./assets/central-ferramentas.webp" alt="Central de Ferramentas · Delta Victor" width="2048" height="512" loading="lazy" decoding="async">
   </a>
 </footer></main>`;
  $("input[name=q]").oninput = (e) => {
    filter = e.target.value;
    draw();
  };
  $("#scope").onchange = (e) => setScope(e.target.value);
  document
    .querySelector('[data-cmd="tab:2"]')
    .insertAdjacentHTML("beforeend", '<b id="total-alerts"></b>');
}
function setScope(v) {
  narrow = v;
  $("#scope").value = v;
  $(".filter span").textContent =
    v === "all" ? "Filtros" : $("#scope").selectedOptions[0].textContent;
  draw();
}
function received(e) {
  return ["Confirmado", "Recebeu"].includes(e.result);
}
const meals = ["Café da manhã", "Almoço", "Jantar"];
const sanitation = [
  "Kit de higiene",
  "Colchão",
  "Banho",
  "Higienização da cela",
];
const movements = ["Solicitação SEJUS", "Transferência", "Saída"];
const range = (h) => (h > 24 ? "bad" : h >= 18 ? "warn" : "good");
function assess(s) {
  const events = s.events.filter(received);
  const h = Math.max(0, (now() - ms(s.start)) / hour);
  const meal = events.find((e) => meals.includes(e.kind));
  const water = events.find((e) => e.kind === "Água potável");
  const has = (k) => events.some((e) => e.kind === k);
  const alerts = [];
  const add = (level, text) => alerts.push({ text, level });
  if (h > 24)
    add(3, "Acima de 24h · conferir comunicação ao juízo e à Diretoria");
  else if (h >= 23) add(3, "Alertar imediatamente o delegado");
  else if (h >= 20) add(2, "Conferir providências antes de 24h");
  else if (h >= 18) add(1, "Verificar transferência");
  if (!has("Colchão") && !has("Colchão, lençol e cobertor")) {
    if (h > 12 || day(s.start) !== day(now())) add(3, "Conferir colchão");
    else if (h >= 10) add(1, "Preparar acomodação");
  }
  if (!has("Kit de higiene")) add(1, "Conferir kit de higiene");
  if (!water || now() - ms(water.at) >= 2 * hour)
    add(1, "Verificar água potável e recipiente individual");
  if (!meal) add(h >= 12 ? 3 : 1, "Conferir horário da última refeição");
  else if (meal.kind === "Jantar" || day(meal.at) < day(now())) {
    const gap = (now() - ms(meal.at)) / hour;
    if (gap >= 10)
      add(
        gap >= 12 ? 3 : 2,
        (gap >= 12 ? "Limite atingido" : "Providenciar alimentação") +
          " · 12h às " +
          clock(ms(meal.at) + 12 * hour),
      );
  }
  for (const k of new Set(s.events.map((e) => e.kind))) {
    const event = s.events.find((e) => e.kind === k);
    if (event.result && !received(event)) add(2, k + " · " + event.result);
  }
  const latest = events.find((e) =>
    [
      "Audiência de custódia",
      "Solicitação SEJUS",
      "Vaga concedida",
      "Sem vaga",
    ].includes(e.kind),
  );
  const stage =
    latest?.kind === "Solicitação SEJUS"
      ? "Solicitação SEJUS"
      : latest?.kind === "Audiência de custódia"
        ? "Audiência registrada"
        : latest
          ? "Consultar histórico"
          : "Aguardando audiência";
  return {
    ...s,
    alerts,
    h,
    meal,
    water,
    stage,
    color: range(h),
    portrait: events.find((e) =>
      (e.kind === "Foto de identificação" || e.kind === "Entrada") && e.photo,
    ),
  };
}
const portraits = new Map();
function clearPortraits() {
  for (const u of portraits.values()) URL.revokeObjectURL(u);
  portraits.clear();
}
async function loadPortrait(img) {
  const id = Number(img.dataset.image);
  if (!portraits.has(id)) {
    try {
      const blob = await api("image", { id });
      if (locking || !img.isConnected) return;
      if (!portraits.has(id)) portraits.set(id, URL.createObjectURL(blob));
    } catch {
      return;
    }
  }
  img.src = portraits.get(id);
  img.hidden = false;
}
function updateClock() {
  const stamp = $("#stamp");
  if (!stamp) return;
  const [d, t] = date(now()).split(" ");
  stamp.innerHTML = icon("Calendar") + d + icon("Clock") + t;
}
function hm(time, round = Math.floor, compact = false) {
  const minutes = Math.max(0, round(time / 60000));
  return (
    String(Math.floor(minutes / 60)).padStart(2, "0") +
    (compact ? "h" : "h ") +
    String(minutes % 60).padStart(2, "0") +
    (compact ? "" : "min")
  );
}
function metric(n, label, ico, tone, cmd) {
  return btn(
    `<i>${icon(ico)}</i><span><strong>${n}</strong>${label}</span>`,
    cmd,
    "metric " + tone,
  );
}
function summaryRow(s) {
  const [state, label, span] =
    s.color === "bad"
      ? ["over", "Excedido", "Acima de 24h"]
      : s.h >= 22
        ? ["urgent", "Urgente", "De 22h a 24h"]
        : s.color === "warn"
          ? ["attention", "Atenção", "De 18h a menos de 22h"]
          : ["regular", "Regular", "Menos de 18h"];
  const time = (at) => {
    if (!at) return '<span aria-label="Sem registro">—</span>';
    const otherDay = day(at) !== day(now());
    return `<time title="${date(at)}">${clock(at).replace(":", "h")}${otherDay ? `<small>${date(at).slice(0, 5)}</small>` : ""}</time>`;
  };
  return `<tr>
    <th scope="row">${esc(s.nome)}</th>
    <td data-label="Entrada">${time(s.start)}</td>
    <td data-label="Permanência">${hm(s.h * hour, Math.floor, true)}</td>
    <td data-label="Última refeição">${time(s.meal?.at)}</td>
    <td><span class="indicator ${state}" title="${span}">${label}</span></td>
  </tr>`;
}
// Keep each card's tint when other stays end or a filter changes.
const papers = new Map();
function syncPapers(rows) {
  const active = new Set(rows.map((s) => s.id));
  for (const id of papers.keys()) if (!active.has(id)) papers.delete(id);
  const used = new Set(papers.values());
  let next = 0;
  for (const s of rows) {
    if (papers.has(s.id)) continue;
    while (used.has(next)) next++;
    papers.set(s.id, next++);
  }
}
function card(s) {
  const elapsed = s.h * hour,
    remaining = 24 * hour - elapsed;
  const meal = s.meal,
    water = s.water;
  const when = (e) =>
    e
      ? `<strong title="${date(e.at)}">${clock(e.at)}</strong>`
      : "<strong>—</strong>";
  const name = esc(s.nome);
  const paper = papers.get(s.id);
  const tint =
    paper === 0
      ? "#f5f2ec"
      : `hsl(${(160 + (paper - 1) * 137.508) % 360} 48% 53%)`;
  return `<article class="card ${s.color}" style="--tint:${tint}">
 <div class="identity">
 <div class="portrait">${icon("UserRound")}${s.portrait ? `<img hidden data-image="${s.portrait.id}" alt="Identificação de ${name}">` : ""}</div>
 <div class="bio"><h3 title="${name}">${name}</h3><p>Cela ${esc(s.cela)}</p><span class="stage">${s.stage}</span><button type="button" class="portrait-edit" data-cmd="portrait:${s.id}" aria-label="Inserir ou trocar foto de identificação de ${name}">${icon("Camera")} Foto de identificação</button></div>
 <div class="timer">Permanência<strong>${hm(elapsed)}</strong>
 <progress max="24" value="${Math.max(0, Math.min(24, s.h))}" aria-label="Permanência em horas"></progress>
 <span>${remaining < 0 ? (-remaining < 60000 ? "Excedeu menos de 1min" : "Excedeu " + hm(-remaining)) : remaining === 0 ? "Limite atingido" : "Restam " + hm(remaining, Math.ceil)}</span></div>
 </div>
 <div class="services"><div>${icon("Utensils")}<span>${meal?.kind || "Refeição"}${when(meal)}</span></div><div>${icon("Droplet")}<span>${water ? "Água verificada" : "Água potável"}${when(water)}</span></div></div>
 <div class="quick">${action("Utensils", "Refeição", "meal:" + s.id)}${action("Droplet", "Água", "event:" + s.id + ":3")}${action("Camera", "Foto", "snap:" + s.id)}${action("ArrowRight", "Ficha", "detail:" + s.id)}</div></article>`;
}
function portraitEditor(id) {
  const s = S.rows.find((row) => row.id === id);
  if (!s) throw Error("Atualize a ficha da custódia.");
  const fields =
    `<input type="hidden" name="id" value="${s.id}">` +
    '<input type="hidden" name="kind" value="Foto de identificação">' +
    `<input type="hidden" name="token" value="${crypto.randomUUID()}">` +
    `<input type="hidden" name="at" value="${iso(now())}">` +
    '<input type="hidden" name="resultado" value="Recebeu">' +
    '<input type="hidden" name="detalhes" value="">' +
    '<label>Fotografar ou anexar foto de identificação<input type="file" name="foto" accept="image/*" required></label>' +
    '<img id="preview" alt="Prévia da nova foto"><p>Até 12 MB. A nova foto será exibida no cartão; as anteriores permanecerão no histórico.</p>';
  modal(
    "Foto de identificação · " + s.nome,
    form("record", fields, "Salvar foto de identificação"),
  );
  const input = box.querySelector('[name="foto"]');
  input.onchange = () => {
    if (input.files[0]) preview(input.files[0]);
    else $("#preview").removeAttribute("src");
  };
}
function photoLines(s) {
  return s.events
    .filter((e) => e.photo)
    .map((e) =>
      line(
        s.nome + " · " + e.kind,
        date(e.at) + " · Cela " + s.cela,
        action("Camera", "Foto", "quick:" + e.id),
      ),
    )
    .join("");
}
const normalize = (x) =>
  x
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
function draw() {
  if (!S) return;
  renderedMinute = Math.floor(now() / 60000);
  updateClock();
  const all = S.rows.map(assess).sort((a, b) => b.h - a.h);
  syncPapers(all);
  const active = new Set(all.map((s) => s.portrait?.id));
  for (const [id, url] of portraits)
    if (!active.has(id)) {
      URL.revokeObjectURL(url);
      portraits.delete(id);
    }
  const total = all.filter((s) => s.alerts.length).length;
  $("#total-alerts").textContent = total || "";
  $("#stats").innerHTML =
    metric(all.length, "Em custódia", "Users", "cyan", "scope:all") +
    metric(total, "Com alertas", "Bell", "blue", "tab:2") +
    metric(
      all.filter((s) => s.color === "warn").length,
      "Próximo de 24h",
      "Siren",
      "warn",
      "scope:warn",
    ) +
    metric(
      all.filter((s) => s.color === "bad").length,
      "Acima de 24h",
      "TriangleAlert",
      "bad",
      "scope:bad",
    );
  const overviewBox = $(".overview");
  overviewBox.hidden = view !== 0 || !all.length;
  if (!overviewBox.hidden) {
    const scroll = overviewBox.scrollTop;
    overviewBox.querySelector("tbody").innerHTML = all.map(summaryRow).join("");
    overviewBox.scrollTop = scroll;
  }
  if (!overview(view)) return;
  const list = all.filter(
    (s) =>
      (narrow === "all" || narrow === s.color) &&
      normalize([s.nome, s.cela, s.procedimento].join(" ")).includes(
        normalize(filter.trim()),
      ),
  );
  const content = $("#content");
  for (const b of document.querySelectorAll(".scale button"))
    b.setAttribute("aria-pressed", b.classList.contains(narrow));
  let html = "";
  if (view === 0)
    html = '<div class="grid">' + list.map(card).join("") + "</div>";
  else if (view === 2)
    html = list
      .flatMap((s) => s.alerts.map((a) => ({ ...a, s })))
      .sort((a, b) => b.level - a.level)
      .map(({ text, s, level }) =>
        line(
          s.nome,
          "Cela " + s.cela + " · " + text,
          btn("Ficha", "detail:" + s.id, "s" + level),
        ),
      )
      .join("");
  else if (view === 11) html = list.map(photoLines).join("");
  else {
    const options = {
      7: meals,
      8: ["Água potável"],
      9: sanitation,
      10: movements,
    }[view];
    html = list
      .map((s) => {
        const lastEvent = s.events.find((e) => options?.includes(e.kind));
        const subtitle =
          "Cela " +
          s.cela +
          " · " +
          hm(s.h * hour) +
          " · " +
          (options
            ? lastEvent
              ? lastEvent.kind +
                " · " +
                lastEvent.result +
                " · " +
                date(lastEvent.at)
              : "Sem registro"
            : s.procedimento);
        return line(
          s.nome,
          subtitle,
          btn("Ficha", "detail:" + s.id) +
            btn("Registrar", "choose:" + s.id, "go"),
        );
      })
      .join("");
  }
  if (!list.length || !html)
    html = `<section class="empty">${icon(view === 11 ? "Images" : view === 2 ? "Bell" : "Users")}<h2>${!all.length ? "Nenhuma custódia ativa" : !list.length ? "Nenhum resultado" : view === 11 ? "Nenhuma foto nas custódias ativas" : "Nenhum alerta ativo"}</h2>${!all.length ? btn("Nova entrada", "entry", "outline") : !list.length ? btn("Limpar filtros", "clear") : ""}</section>`;
  content.innerHTML =
    view === 0 || html.startsWith("<section")
      ? html
      : "<section>" + html + "</section>";
  content.querySelectorAll("img[data-image]").forEach(loadPortrait);
}
async function refresh() {
  const id = ++refreshId;
  const data = await api("state");
  if (id !== refreshId || locking) return;
  const changed =
    !S ||
    JSON.stringify({ ...S, now: clock(S.now) }) !==
      JSON.stringify({ ...data, now: clock(data.now) });
  S = data;
  offset = ms(S.now) - Date.now();
  $("#status").textContent = S.health;
  const [unit, city] = S.unit.split(" | ");
  $("#unit").textContent = unit;
  $("#city").textContent = city || "Mato Grosso";
  if (changed) draw();
}
async function tab(i) {
  if (!sections[i] || (i === 5 && !supervisor) || (i === 6 && !adm)) return;
  view = i;
  closeMenu();
  document
    .querySelectorAll("aside button")
    .forEach((el) =>
      el.classList.toggle("active", el.dataset.cmd === "tab:" + i),
    );
  $("#search").hidden = !overview(i);
  $("#stats").hidden = i !== 0;
  $(".scale").hidden = i !== 0;
  $(".overview").hidden = true;
  $("#title").textContent = pageTitle(i);
  $("#subtitle").textContent =
    i === 11
      ? "Fotos das custódias ativas"
      : i === 2
        ? "Pendências"
        : "Custódias ativas";
  filter = $("input[name=q]").value = "";
  const c = $("#content");
  c.innerHTML = "";
  if (overview(i)) {
    setScope("all");
    return;
  }
  if (i === 3)
    c.innerHTML =
      "<section>" +
      form(
        "archive",
        field("Nome do custodiado", "q", "search", "", ""),
        "Buscar encerradas",
      ) +
      '<div id="past"></div></section>';
  if (i === 4)
    c.innerHTML =
      "<section><h2>Gerar relatório em PDF</h2>" +
      pdfForm() +
      (B.cloud
        ? "<p>PDF gerado neste dispositivo. Guarde em local protegido.</p></section>"
        : "<p>O relatório de cumprimento reúne os registros disponíveis e exige conferência do responsável.</p></section><br><section><h2>Relatórios automáticos · " +
          esc(S.cutoff) +
          "</h2>" +
          S.reports
            .map((d) =>
              line(d, "Corte diário", btn("Baixar PDF", "daily:" + d)),
            )
            .join("") +
          "</section>");
  if (i === 5) {
    let a = await api("audit");
    if (view === i)
      c.innerHTML =
        "<section><h2>Últimas 300 operações</h2>" +
        a.rows
          .map((r) => line(r.action, r.actor + " · " + date(r.stamp)))
          .join("") +
        "</section>";
  }
  if (i === 6) {
    const a = await api("users");
    if (view === i)
      c.innerHTML =
        "<section><h2>Equipe</h2>" +
        a.rows
          .map((u) =>
            line(
              u.name,
              u.role + (u.active ? "" : " · Suspenso"),
              u.name === B.user
                ? ""
                : (u.active ? btn("Redefinir", "reset:" + u.id) : "") +
                    btn(u.active ? "Suspender" : "Reativar", "toggle:" + u.id),
            ),
          )
          .join("") +
        "<details><summary>Novo usuário</summary>" +
        form(
          "create",
          field("Nome funcional", "name") +
            field("E-mail ou matrícula", "user") +
            select("Perfil", "role", ["Policial", "Delegado", "Administrador"]),
          "Criar conta",
        ) +
        "</details></section><br><section><h2>Configurações</h2>" +
        form(
          "config",
          field("Unidade", "name", "text", S.unit) +
            field("Corte do PDF diário", "cutoff", "time", S.cutoff),
          "Salvar",
        ) +
        "<br>" +
        btn("Criar backup local", "backup") +
        "</section>";
  }
}
function pdfForm(s) {
  const mode = s
    ? '<input type="hidden" name="id" value="' +
      s.id +
      '"><input type="hidden" name="mode" value="Individual">'
    : select("Tipo", "mode", [
        "Diário",
        "Fotográfico",
        "Refeições",
        B.cloud ? "Eventos do período" : "Cumprimento",
      ]);
  return form(
    "pdf",
    mode +
      field("De", "start", "date", day(s ? s.start : now())) +
      field("Até", "end", "date", day(now())),
    "Gerar PDF",
  );
}
let current, url;
function preview(blob) {
  if (url) URL.revokeObjectURL(url);
  url = URL.createObjectURL(blob);
  $("#preview").src = url;
}
function download(blob) {
  if (!(blob instanceof Blob)) throw Error("Falha ao gerar PDF.");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "SICUST-" + day(now()) + ".pdf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function detail(id) {
  const s = (current = await api("history", { id }));
  const replaced = new Set(s.events.map((e) => e.old));
  const active = S.rows.find((r) => r.id === s.id);
  const dinner = active && assess(active).meal;
  const plan =
    dinner?.kind === "Jantar"
      ? "<p>Intervalo noturno · preventivo " +
        clock(ms(dinner.at) + 10 * hour) +
        " · urgente " +
        clock(ms(dinner.at) + 11 * hour) +
        " · limite " +
        clock(ms(dinner.at) + 12 * hour) +
        "</p>"
      : "";
  const warnings = active
    ? assess(active)
        .alerts.map(
          (a) => '<p class="s' + a.level + '">' + esc(a.text) + "</p>",
        )
        .join("")
    : "";
  modal(
    s.nome,
    "<p>#" +
      s.id +
      " · Cela " +
      esc(s.cela) +
      " · " +
      esc(s.procedimento) +
      "<br>" +
      esc(s.sexo) +
      " · " +
      esc(s.regime) +
      "<br>Entrada " +
      date(s.start) +
      (s.end ? " · Saída " + date(s.end) : "") +
      "</p>" +
      plan +
      warnings +
      (!s.end
        ? btn("Registrar evento", "choose:" + s.id, "go full") +
          btn("Inserir ou trocar foto de identificação", "portrait:" + s.id, "outline full")
        : "") +
      "<details><summary>Relatório fotográfico individual</summary>" +
      pdfForm(s) +
      "</details><h2>Histórico individual</h2>" +
      s.events
        .map((e) =>
          line(
            "#" +
              e.id +
              " · " +
              e.kind +
              (replaced.has(e.id) ? " · Retificado" : "") +
              (e.old ? " · Corrige #" + e.old : ""),
            [
              date(e.at) + " · " + e.by,
              e.resultado,
              e.quantidade,
              e.detalhes,
              e.motivo ? "Justificativa: " + e.motivo : "",
              e.cadastro
                ? Object.values(JSON.parse(e.cadastro)).join(" · ")
                : "",
              "Gravado em " + date(e.created),
            ]
              .filter(Boolean)
              .join("\n"),
            (e.photo ? btn("Foto", "photo:" + e.id) : "") +
              (supervisor && !replaced.has(e.id)
                ? btn("Corrigir", "fix:" + e.id, "ghost")
                : ""),
          ),
        )
        .join(""),
  );
}
function editor(id, kind, old) {
  const s = S.rows.find((x) => x.id === id) || current;
  const initial = kind === "Entrada";
  let previous;
  const info = old?.cadastro ? JSON.parse(old.cadastro) : {};
  const hidden = (k, v) =>
    '<input type="hidden" name="' + k + '" value="' + esc(v) + '">';
  let fields =
    hidden("id", id) +
    hidden("kind", kind) +
    hidden("old", old?.id || "") +
    hidden("token", crypto.randomUUID());
  const fileField =
    "<label>" +
    (initial
      ? "Foto de identificação (opcional)"
      : "Fotografar ou anexar imagem") +
    '<input type="file" name="foto" accept="image/*" capture="environment"></label><img id="preview" alt=""><p>Até 12 MB. ' +
    (initial
      ? ""
      : "Evite rostos e documentos. " +
        (meals.includes(kind)
          ? "Se não houver foto, justifique nos detalhes. "
          : "") +
        "") +
    (old?.photo ? "Sem novo arquivo, mantém a foto anterior." : "") +
    "</p>";
  if (initial)
    fields +=
      fileField +
      field("Nome do custodiado", "nome", "text", info.nome) +
      field("Cela", "cela", "text", info.cela) +
      field("Procedimento", "procedimento", "text", info.procedimento) +
      select(
        "Sexo",
        "sexo",
        ["Não informado", "Masculino", "Feminino", "Outro"],
        info.sexo,
      ) +
      select("Situação", "regime", B.regimes, info.regime);
  else {
    fields +=
      "<p>" + esc(s.nome) + " · Cela " + esc(s.cela) + "</p>" + fileField;
    previous =
      { Confirmado: "Recebeu", Recusado: "Recusou" }[old?.resultado] ||
      old?.resultado;
    fields += select("Resultado", "resultado", B.results, previous);
    if (["Saída", "Transferência"].includes(kind))
      fields +=
        "<p>Apenas Recebeu, com confirmação, encerra a custódia. Registre o destino ou fundamento nos detalhes.</p>";
    if (kind === B.kinds[3])
      fields += field(
        "Quantidade ou verificação de disponibilidade",
        "quantidade",
        "text",
        old?.quantidade,
      );
  }
  fields +=
    field(
      "Data/Hora do Recebimento",
      "at",
      "datetime-local",
      iso(old?.at || now()),
    ) +
    '<label>Detalhes, protocolo, destino ou motivo da ausência de foto<textarea name="detalhes" maxlength="900">' +
    esc(old?.detalhes) +
    "</textarea></label>";
  if (old) fields += field("Justificativa da retificação", "motivo");
  modal(
    (old ? "Corrigir · " : "") + kind,
    form("record", fields, initial ? "Salvar cadastro" : "Confirmar registro"),
  );
  if (initial) {
    const regime = box.querySelector("[name=regime]");
    regime.required = true;
    // Old classifications do not identify the legal basis of the entry.
    if (!B.regimes.includes(info.regime)) regime.selectedIndex = -1;
  }
  const result = box.querySelector("[name=resultado]");
  // No default acceptance if the previous result no longer exists.
  if (result) {
    result.required = true;
    if (!B.results.includes(previous)) result.selectedIndex = -1;
  }
  const f = box.querySelector("[type=file]");
  const details = box.querySelector("[name=detalhes]");
  const updateRequirements = () => {
    details.required =
      (!initial && !!result.value && result.value !== "Recebeu") ||
      [
        "Intercorrência",
        "Relatório",
        "Solicitação SEJUS",
        "Saída",
        "Transferência",
      ].includes(kind) ||
      (meals.includes(kind) && !old?.photo && !f.files.length);
    details.parentElement.firstChild.textContent = details.required
      ? "Detalhes obrigatórios · motivo, protocolo ou destino"
      : "Detalhes (opcional)";
  };
  if (result) result.onchange = updateRequirements;
  f.onchange = () => {
    if (f.files[0]) preview(f.files[0]);
    else $("#preview").removeAttribute("src");
    updateRequirements();
  };
  updateRequirements();
}
async function userResult(out) {
  await tab(6);
  modal(
    "Controle de acesso",
    out.temp
      ? '<p>Senha temporária · entregue individualmente. Troca obrigatória.</p><h2 class="full">' +
          esc(out.temp) +
          "</h2>"
      : "<p>Conta suspensa.</p>",
  );
}
async function command(cmd) {
  const [op, a] = cmd.split(":"),
    id = Number(a);
  switch (op) {
    case "menu":
      $("#burger").setAttribute(
        "aria-expanded",
        String(document.body.classList.toggle("menu-open")),
      );
      break;
    case "clear":
      filter = $("input[name=q]").value = "";
      setScope("all");
      break;
    case "scope":
      if (view !== 0) await tab(0);
      setScope(narrow === a ? "all" : a);
      break;
    case "meal":
    case "snap":
    case "choose": {
      const s = S.rows.find((x) => x.id === id);
      if (!s) throw Error("Atualize a ficha da custódia.");
      const options =
        op === "meal"
          ? meals
          : op === "snap"
            ? B.kinds
            : { 7: meals, 8: ["Água potável"], 9: sanitation, 10: movements }[
                view
              ] || B.kinds;
      modal(
        s.nome,
        "<p>Cela " +
          esc(s.cela) +
          (op === "snap"
            ? " · Escolha o evento da foto"
            : " · Selecione o evento") +
          "</p><div class='pair'>" +
          options
            .map((k) =>
              btn(
                esc(k),
                "event:" +
                  id +
                  ":" +
                  B.kinds.indexOf(k) +
                  (op === "snap" ? ":camera" : ""),
                meals.includes(k) ? "go" : "",
              ),
            )
            .join("") +
          "</div>",
      );
      break;
    }
    case "close":
      box.close();
      break;
    case "tab":
      return tab(id);
    case "account":
      modal(
        B.user,
        "<p>" +
          B.role +
          "</p>" +
          btn("Trocar policial / Sair", "logout", "full") +
          password(),
      );
      break;
    case "logout":
      return lock();
    case "show": {
      const el = $("[name=password]");
      el.type = el.type === "password" ? "text" : "password";
      const toggle = $("[data-cmd=show]");
      toggle.innerHTML = icon(el.type === "text" ? "EyeOff" : "Eye");
      toggle.setAttribute(
        "aria-label",
        el.type === "text" ? "Ocultar senha" : "Mostrar senha",
      );
      break;
    }
    case "entry":
      editor(0, "Entrada");
      break;
    case "pick":
      if (!S.rows.length)
        return modal(
          "Nenhuma custódia ativa",
          btn("Nova entrada", "entry", "go full"),
        );
      modal(
        "Escolha uma custódia",
        S.rows
          .map((s) =>
            line(
              s.nome,
              "Cela " + s.cela + " · #" + s.id,
              btn("Selecionar", "choose:" + s.id),
            ),
          )
          .join("") || "<p>Cadastre uma entrada primeiro.</p>",
      );
      break;
    case "event":
      editor(id, B.kinds[Number(cmd.split(":")[2])]);
      if (cmd.endsWith(":camera")) box.querySelector("[name=foto]").click();
      break;
    case "portrait":
      portraitEditor(id);
      break;
    case "detail":
      return detail(id);
    case "fix": {
      const e = current.events.find((x) => x.id === id);
      editor(current.id, e.kind, e);
      break;
    }
    case "quick": {
      const blob = await api("image", { id });
      modal(
        "Registro fotográfico · #" + id,
        '<img id="preview" alt="Foto do evento">',
      );
      preview(blob);
      break;
    }
    case "photo": {
      const blob = await api("image", { id });
      modal(
        "Fotografia · #" + id,
        '<img id="preview" alt="Registro fotográfico">' +
          btn("Voltar à ficha", "detail:" + current.id),
      );
      preview(blob);
      break;
    }
    case "daily":
      download(await api("pdf", { mode: "Arquivo", start: a, end: a }));
      break;
    case "backup":
      notify("Backup local criado · " + (await api("backup")).name);
      break;
    case "reset":
    case "toggle":
      if (
        confirm(
          "Confirma a alteração de acesso? Sessões anteriores serão invalidadas.",
        )
      )
        await userResult(await api(op, { id }));
      break;
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-cmd]");
  if (!b || pending || locking) return;
  if (
    !S &&
    $(".desktop") &&
    !["menu", "account", "logout", "close"].includes(b.dataset.cmd)
  )
    return notify("Aguarde a sincronização do plantão.");
  command(b.dataset.cmd).catch(error);
});
box.oncancel = (e) => {
  if (pending) e.preventDefault();
};
document.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (pending) return;
  const f = e.target,
    op = f.dataset.op,
    d = new FormData(f);
  if (op === "record" && d.get("kind") === "Foto de identificação")
    d.set("at", iso(now()));
  if (op === "password" && d.get("password") !== d.get("confirm"))
    return error(Error("As senhas não coincidem."));
  if (d.get("foto")?.size > 12000000)
    return error(Error("Foto acima de 12 MB."));
  if (
    op === "record" &&
    B.kinds.slice(-2).includes(d.get("kind")) &&
    d.get("resultado") === "Recebeu" &&
    !confirm("Confirma o encerramento ou correção da custódia?")
  )
    return;
  pending = true;
  const submit = f.querySelector("button:not([type=button])");
  submit.disabled = true;
  try {
    const out = await api(op, d);
    if (op === "login" && B.cloud) startSession();
    if (op === "record") {
      box.close();
      notify(
        d.get("kind") === "Foto de identificação"
          ? "Foto de identificação atualizada · Custódia #" + out.id
          : "Registro salvo · Custódia #" + out.id,
      );
      await refresh();
      if (!overview(view) || d.get("kind") === "Entrada") await tab(0);
    }
    if (op === "pdf") download(out);
    if (op === "create") await userResult(out);
    if (op === "config") {
      await refresh();
      await tab(6);
      notify("Configuração salva");
    }
    if (op === "archive")
      $("#past").innerHTML =
        out.rows
          .map((s) =>
            line(
              s.nome,
              date(s.start) + " a " + date(s.end),
              btn("Ficha", "detail:" + s.id),
            ),
          )
          .join("") || "<p>Nenhuma custódia encontrada.</p>";
  } catch (e) {
    error(e);
  } finally {
    pending = false;
    submit.disabled = false;
  }
});
let locking = false;
async function lock() {
  if (locking) return;
  locking = true;
  closeMenu();
  clearTimeout(toast);
  clearPortraits();
  if (url) URL.revokeObjectURL(url);
  box.close();
  document.body.innerHTML =
    '<main class="wrap"><h1>Sessão bloqueada</h1><p>Encerrando sessão…</p></main>';
  try {
    await api("logout");
  } catch {
    document.querySelector("p").textContent =
      "Se não houver conexão, feche o navegador e aguarde a expiração da sessão.";
  }
}
box.addEventListener("close", () => {
  if (box.open) return;
  if (url) URL.revokeObjectURL(url);
  url = null;
  box.replaceChildren();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
if (!B.user || B.temp) access();
else startSession();
function startSession() {
  last = lastTouch = Date.now();
  shell();
  tab(0);
  refresh().catch(error);
  for (const ev of ["pointerdown", "keydown", "scroll"])
    document.addEventListener(
      ev,
      () => {
        if (Date.now() - last >= 900000) return lock();
        last = Date.now();
        if (last - lastTouch > 60000) {
          lastTouch = last;
          api("touch").catch(error);
        }
      },
      true,
    );
  setInterval(() => {
    if (locking) return;
    if (Date.now() - last >= 900000) return lock();
    if (S && renderedMinute !== Math.floor(now() / 60000)) draw();
  }, 1000);
  setInterval(() => {
    if (!locking && !pending && !document.hidden)
      refresh().catch(
        () =>
          ($("#status").textContent =
            "Sem atualização · confira a conexão. Dados podem estar desatualizados."),
      );
  }, 2200);
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
}
