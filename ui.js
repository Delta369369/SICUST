const $ = (s) => document.querySelector(s),
  box = $("#box"),
  app = $("#app");
const esc = (x) =>
  String(x ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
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
const duration = (t) =>
  [Math.floor(t / hour), Math.floor(t / 60000) % 60, Math.floor(t / 1000) % 60]
    .map((n) => String(Math.max(n, 0)).padStart(2, "0"))
    .join(":");
function notify(s) {
  clearTimeout(toast);
  $("#notice").textContent = s;
  toast = setTimeout(() => ($("#notice").textContent = ""), 5500);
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
    '<div class="flex"><h2 class="grow">' +
    esc(title) +
    "</h2>" +
    btn("Fechar", "close", "ghost") +
    "</div>" +
    html;
  if (!box.open) box.showModal();
  box.scrollTop = 0;
}
async function api(op, data = {}) {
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
function access() {
  app.innerHTML =
    '<div class="access">' +
    $("#art").innerHTML +
    '<section class="auth"><div class="kicker">◆ &nbsp; Acesso restrito</div><h1>' +
    (B.temp ? "Defina sua senha" : "Entrar no sistema") +
    "</h1><p>" +
    (B.temp
      ? "Troca obrigatória no primeiro acesso."
      : "Identifique-se com sua matrícula funcional.") +
    "</p>" +
    (B.temp
      ? password() + btn("Trocar policial", "logout", "ghost")
      : form(
          "login",
          field(
            "Matrícula",
            "user",
            "text",
            "",
            'required autocomplete="username" autofocus',
          ) +
            field(
              "Senha",
              "password",
              "password",
              "",
              'required autocomplete="current-password"',
            ) +
            btn("Mostrar senha", "show", "ghost"),
          "Acessar o plantão &nbsp; →",
        )) +
    "<footer>Uso exclusivo de pessoal autorizado.<br>Acessos registrados · Ambiente piloto</footer></section></div>";
}
const tabs = [
  "Painel geral",
  "Cartões",
  "Prioridades",
  "Histórico",
  "Relatórios",
  ...(supervisor ? ["Auditoria"] : []),
  ...(adm ? ["Administração"] : []),
];
function shell() {
  app.innerHTML =
    '<div class="wrap"><header><div class="brand">SICUST</div><div class="grow desktop"><small id="unit"></small></div>' +
    btn(esc(B.user), "account", "ghost") +
    btn("Bloquear", "logout") +
    "</header><nav>" +
    tabs.map((s, i) => btn(s, "tab:" + i)).join("") +
    '</nav><div id="status" class="err"></div><div class="flex title"><div class="grow"><div class="kicker" id="stamp"></div><h1 id="title"></h1></div>' +
    btn("+ Entrada", "entry") +
    btn("Registrar evento", "pick", "go") +
    '</div><div id="search">' +
    field(
      "Buscar por nome, procedimento ou cela",
      "q",
      "search",
      "",
      'autocomplete="off"',
    ) +
    '</div><div id="content"></div><footer>Piloto local · Horário de Mato Grosso · Alertas de apoio ao plantão · Sem envio externo automático</footer></div>';
  $("[name=q]").oninput = (e) => {
    filter = e.target.value;
    draw();
  };
}
function assess(s) {
  const events = s.events.filter((e) => e.result === "Confirmado"),
    has = (k) => events.some((e) => e.kind === k),
    meal = events.find((e) => B.kinds.slice(0, 3).includes(e.kind)),
    h = (now() - ms(s.start)) / hour;
  const alerts = [],
    add = (level, text) => alerts.push({ level, text, s });
  if (h > 24)
    add(
      3,
      events.some(
        (e) => e.kind === B.kinds[15] && ms(e.at) - ms(s.start) > 24 * hour,
      )
        ? "Acima de 24 h · comunicação registrada, acompanhar"
        : "Acima de 24 h · registrar comunicação ao juízo e à Diretoria",
    );
  else if (h >= 23) add(3, "Alertar imediatamente o delegado");
  else if (h >= 20 && !has(B.kinds[14]))
    add(2, "Providenciar comunicação preventiva");
  else if (h >= 18) add(1, "Verificar transferência");
  if (!has(B.kinds[5])) {
    if (h > 12 || day(s.start) !== day(now()))
      add(3, "Conferir colchão, lençol e cobertor");
    else if (h >= 10) add(1, "Preparar acomodação");
  }
  if (!has(B.kinds[4])) add(1, "Conferir kit de higiene");
  if (!has(B.kinds[3]))
    add(1, "Verificar água potável e recipiente individual");
  if (!meal)
    add(h >= 12 ? 3 : 1, "Sem refeição confirmada · conferir horário anterior");
  else if (meal.kind === "Jantar" || day(meal.at) < day(now())) {
    let gap = (now() - ms(meal.at)) / hour;
    if (gap >= 10)
      add(
        gap >= 12 ? 3 : gap >= 11 ? 2 : 1,
        (gap >= 12
          ? "Limite atingido"
          : gap >= 11
            ? "Alimentação urgente"
            : "Providenciar alimentação") +
          " · 12 h às " +
          clock(ms(meal.at) + 12 * hour),
      );
  }
  for (const k of new Set(s.events.map((e) => e.kind))) {
    let e = s.events.find((e) => e.kind === k);
    if (e.result && e.result !== "Confirmado") add(2, k + " · " + e.result);
  }
  const vacancy = events.find((e) => B.kinds.slice(11, 14).includes(e.kind));
  return {
    ...s,
    alerts,
    h,
    meal,
    vacancy,
    level: Math.max(0, ...alerts.map((a) => a.level)),
  };
}
function draw() {
  if (!S || view > 2) return;
  const rows = S.rows
    .map(assess)
    .filter((s) =>
      [s.nome, s.procedimento, s.cela]
        .join(" ")
        .toLowerCase()
        .includes(filter.toLowerCase()),
    );
  const badge = (s) =>
    '<span class="badge s' +
    s.level +
    '">' +
    (s.h > 24
      ? "Excedido"
      : ["Regular", "Atenção", "Urgente", "Crítico"][s.level]) +
    "</span>";
  const timer = (s) =>
    '<time data-start="' +
    s.start +
    '">' +
    duration(now() - ms(s.start)) +
    "</time>";
  const meal = (s) =>
    s.meal ? s.meal.kind + " · " + clock(s.meal.at) : "Sem registro";
  const viewPhoto = (s) =>
    s.meal?.photo ? btn("Foto", "quick:" + s.meal.id, "ghost") : "";
  const actions = (s) =>
    btn("Ficha", "detail:" + s.id) + btn("Registrar", "choose:" + s.id, "go");
  const stats = [
    "Em custódia",
    "Com alertas",
    "Aguardando vaga",
    "Acima de 24 h",
  ]
    .map(
      (t, i) =>
        "<article><small>" +
        t +
        '</small><div class="big s' +
        i +
        '">' +
        [
          rows.length,
          rows.filter((s) => s.level).length,
          rows.filter((s) => s.vacancy && s.vacancy.kind !== "Vaga concedida")
            .length,
          rows.filter((s) => s.h > 24).length,
        ][i] +
        "</div></article>",
    )
    .join("");
  let body = "";
  if (view === 0)
    body =
      '<section class="scroll"><table><thead><tr><th>Custodiado<th>Entrada<th>Permanência<th>Última refeição<th>Situação<th>Ações</tr></thead><tbody>' +
      rows
        .map(
          (s) =>
            "<tr><td><b>" +
            esc(s.nome) +
            "</b><p>Cela " +
            esc(s.cela) +
            " · #" +
            s.id +
            '</p><td data-label="Entrada">' +
            date(s.start) +
            '<td data-label="Permanência">' +
            timer(s) +
            '<td data-label="Última refeição">' +
            meal(s) +
            viewPhoto(s) +
            "<td>" +
            btn(badge(s), "detail:" + s.id, "ghost") +
            '<td class="flex">' +
            actions(s) +
            "</tr>",
        )
        .join("") +
      "</tbody></table></section>";
  if (view === 1)
    body =
      '<div class="grid">' +
      rows
        .map(
          (s) =>
            '<article><div class="flex"><h2 class="grow">' +
            esc(s.nome) +
            "</h2>" +
            badge(s) +
            "</div><p>Cela " +
            esc(s.cela) +
            " · " +
            date(s.start) +
            "</p><br>" +
            timer(s) +
            '<div class="bar"><div class="s' +
            s.level +
            '" style="width:' +
            Math.min(100, (s.h / 24) * 100) +
            '%"></div></div>' +
            line("Última refeição", meal(s), viewPhoto(s)) +
            [3, 4, 5]
              .map((i) =>
                line(
                  B.kinds[i],
                  s.events.find((e) => e.kind === B.kinds[i])?.result ||
                    "Sem registro",
                ),
              )
              .join("") +
            '<div class="flex full">' +
            actions(s) +
            "</div></article>",
        )
        .join("") +
      "</div>";
  if (view === 2) {
    const tasks = rows
      .flatMap((s) => s.alerts)
      .sort((a, b) => b.level - a.level);
    body =
      "<section><h2>Providências · " +
      tasks.length +
      "</h2>" +
      tasks
        .map((a) =>
          line(
            a.s.nome,
            a.text,
            btn(
              '<span class="s' +
                a.level +
                '">' +
                ["", "Atenção", "Urgente", "Crítico"][a.level] +
                " →</span>",
              "detail:" + a.s.id,
            ),
          ),
        )
        .join("") +
      "</section><br><section><h2>Últimos eventos</h2>" +
      rows
        .flatMap((s) => s.events.map((e) => ({ ...e, s })))
        .sort((a, b) => ms(b.at) - ms(a.at))
        .slice(0, 12)
        .map((e) =>
          line(
            e.s.nome,
            e.kind + " · " + date(e.at),
            btn("Ficha", "detail:" + e.s.id),
          ),
        )
        .join("") +
      "</section>";
  }
  const alert =
    clock(now()) >= "16:45"
      ? "Conferir encaminhamento do relatório à Diretoria"
      : clock(now()) >= "16:00"
        ? "Preparar relatório diário"
        : "";
  $("#content").innerHTML =
    (alert ? '<div class="s2">' + alert + "</div>" : "") +
    '<div class="grid stats">' +
    stats +
    "</div>" +
    (rows.length
      ? body
      : "<section><h2>" +
        (filter ? "Nenhum resultado" : "Nenhuma custódia ativa") +
        "</h2><p>Use + Entrada para iniciar uma custódia.</p></section>");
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
  $("#unit").textContent = S.unit;
  $("#stamp").textContent = date(now()) + " · MT";
  if (changed) draw();
}
async function tab(i) {
  view = i;
  document
    .querySelectorAll("nav button")
    .forEach((el, j) => el.classList.toggle("active", j === i));
  $("#search").hidden = i > 2;
  $("#title").textContent = tabs[i];
  const c = $("#content");
  c.innerHTML = "";
  if (i <= 2) {
    draw();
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
      "<p>O relatório de cumprimento reúne os registros disponíveis e exige conferência do responsável.</p></section><br><section><h2>Relatórios automáticos · " +
      esc(S.cutoff) +
      "</h2>" +
      S.reports
        .map((d) => line(d, "Corte diário", btn("Baixar PDF", "daily:" + d)))
        .join("") +
      "</section>";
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
            field("Matrícula", "user") +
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
        "Cumprimento",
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
      (!s.end ? btn("Registrar evento", "choose:" + s.id, "go full") : "") +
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
  const info = old?.cadastro ? JSON.parse(old.cadastro) : {};
  const hidden = (k, v) =>
    '<input type="hidden" name="' + k + '" value="' + esc(v) + '">';
  let fields =
    hidden("id", id) +
    hidden("kind", kind) +
    hidden("old", old?.id || "") +
    hidden("token", crypto.randomUUID());
  if (initial)
    fields +=
      field("Nome do custodiado", "nome", "text", info.nome) +
      field("Cela", "cela", "text", info.cela) +
      field("Procedimento", "procedimento", "text", info.procedimento) +
      select(
        "Sexo",
        "sexo",
        ["Não informado", "Masculino", "Feminino", "Outro"],
        info.sexo,
      ) +
      select(
        "Situação",
        "regime",
        ["Provisório", "Condenado", "A confirmar"],
        info.regime,
      );
  else {
    fields +=
      "<p>" +
      esc(s.nome) +
      " · Cela " +
      esc(s.cela) +
      '</p><label>Fotografar ou anexar imagem<input type="file" name="foto" accept="image/*" capture="environment"></label><img id="preview" alt=""><p>Até 12 MB. Evite rostos e documentos. ' +
      (old?.photo ? "Sem novo arquivo, mantém a foto anterior." : "") +
      "</p>";
    fields += select("Resultado", "resultado", B.results, old?.resultado);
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
      "Data e hora do fato · MT",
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
  const f = box.querySelector("[type=file]");
  if (f)
    f.onchange = () => {
      if (f.files[0]) preview(f.files[0]);
    };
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
      $("[data-cmd=show]").textContent =
        el.type === "text" ? "Ocultar senha" : "Mostrar senha";
      break;
    }
    case "entry":
      editor(0, "Entrada");
      break;
    case "pick":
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
    case "choose": {
      const s = S.rows.find((x) => x.id === id);
      if (!s) throw Error("Atualize a ficha da custódia.");
      modal(
        s.nome,
        "<p>Cela " +
          esc(s.cela) +
          ' · Selecione o evento</p><br><div class="pair">' +
          B.kinds
            .map((k, i) =>
              btn(esc(k), "event:" + id + ":" + i, i < 3 ? "go" : ""),
            )
            .join("") +
          "</div>",
      );
      break;
    }
    case "event":
      editor(id, B.kinds[Number(cmd.split(":")[2])]);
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
        "Foto da refeição · #" + id,
        '<img id="preview" alt="Foto da refeição">',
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
  if (b && !pending) command(b.dataset.cmd).catch(error);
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
  if (op === "password" && d.get("password") !== d.get("confirm"))
    return error(Error("As senhas não coincidem."));
  if (d.get("foto")?.size > 12000000)
    return error(Error("Foto acima de 12 MB."));
  if (
    op === "record" &&
    B.kinds.slice(-2).includes(d.get("kind")) &&
    !confirm("Confirma o encerramento ou correção da custódia?")
  )
    return;
  pending = true;
  const submit = f.querySelector("button:not([type=button])");
  submit.disabled = true;
  try {
    const out = await api(op, d);
    if (op === "record") {
      box.close();
      notify("Registro salvo · Custódia #" + out.id);
      await refresh();
      if (view > 2) await tab(0);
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
if (!B.user || B.temp) access();
else {
  shell();
  refresh()
    .then(() => tab(innerWidth < 720 ? 1 : 0))
    .catch(error);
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
    document
      .querySelectorAll("time")
      .forEach((t) => (t.textContent = duration(now() - ms(t.dataset.start))));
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
