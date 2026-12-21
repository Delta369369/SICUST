import { createClient } from "@supabase/supabase-js";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
const db = createClient(
  "https://rvqhumbgtzsjxuvxublo.supabase.co",
  "sb_publishable_iHZfWwViMS7BuJMQe6sw1A_Y263EPB8",
  { auth: { persistSession: false, detectSessionInUrl: false } },
);
const photos = db.storage.from("sicust-fotos");
let sessionUser = null,
  items = [],
  revision = -1,
  delta = 0;
const B = {
  user: "",
  role: "Plantonista",
  cloud: true,
  api: cloudApi,
  kinds: KINDS_LIST,
  results: RESULT_LIST,
  regimes: REGIME_LIST,
};
async function checked(query) {
  const { data, error } = await query;
  if (error)
    throw Error(
      error.code === "23505"
        ? "Registro duplicado. Confira a ficha antes de repetir."
        : error.code === "P0001"
          ? error.message
          : "Não foi possível concluir a operação. Confira a conexão e o acesso.",
    );
  return data;
}
async function authorize(email, password) {
  const { data, error } = await db.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) throw Error("Confira o e-mail e a senha da conta do SICUST.");
  try {
    const status = await checked(db.rpc("sc_access"));
    if (!status.ok) throw Error("Conta sem autorização para o SICUST.");
    delta = Date.parse(status.now) - Date.now();
    sessionUser = data.user;
    B.user = sessionUser.email;
    B.display = String(sessionUser.user_metadata?.full_name || B.user);
    B.unit = String(status.unit || "Central de Flagrantes | Mato Grosso");
  } catch (e) {
    await db.auth.signOut({ scope: "local" });
    throw e;
  }
}
async function fetchRows(force = false) {
  const top = await checked(
    db
      .from("sc_events")
      .select("id")
      .order("id", { ascending: false })
      .limit(1),
  );
  const lastId = top[0]?.id || 0;
  if (!force && revision === lastId) return;
  const rows = [];
  let cursor = 0;
  while (cursor < lastId) {
    const page = await checked(
      db
        .from("sc_events")
        .select("*")
        .gt("id", cursor)
        .lte("id", lastId)
        .order("id")
        .limit(500),
    );
    if (!page.length) break;
    rows.push(...page);
    cursor = page.at(-1).id;
  }
  const map = new Map();
  for (const row of rows) {
    const p = row.payload;
    if (row.kind === "Entrada")
      map.set(row.id, {
        id: row.id,
        nome: String(p.nome),
        cela: String(p.cela || ""),
        procedimento: String(p.procedimento || ""),
        regime: String(p.regime || ""),
        sexo: String(p.sexo || ""),
        start: row.at,
        end: null,
        events: [],
      });
    const s = map.get(row.stay);
    if (!s) continue;
    const result =
      p.resultado || (row.kind === "Entrada" ? "Recebeu" : "Sem resultado");
    if (
      ["Saída", "Transferência"].includes(row.kind) &&
      ["Recebeu", "Confirmado"].includes(result)
    )
      s.end = row.at;
    s.events.push({
      id: row.id,
      at: row.at,
      created: row.created,
      kind: row.kind,
      by: row.actor === sessionUser.id ? B.user : row.actor,
      photo: row.photo,
      result,
      resultado: result,
      quantidade: p.quantidade,
      detalhes: p.detalhes,
    });
  }
  for (const s of map.values())
    s.events.sort((a, b) => Date.parse(b.at) - Date.parse(a.at) || b.id - a.id);
  items = [...map.values()];
  revision = lastId;
}
async function jpeg(file) {
  const im = await createImageBitmap(file);
  const c = document.createElement("canvas"),
    k = Math.min(1, 1500 / Math.max(im.width, im.height));
  c.width = Math.max(1, Math.round(im.width * k));
  c.height = Math.max(1, Math.round(im.height * k));
  c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
  im.close();
  const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.82));
  if (!blob || blob.size > 3145728) throw Error("Tente uma imagem menor.");
  return blob;
}
async function saveEvent(d) {
  const { kind, at, id, token, foto, old, ...payload } = d;
  if (old) throw Error("Correção indisponível.");
  if (kind === "Entrada" && !B.regimes.includes(payload.regime))
    throw Error("Selecione a situação do recebimento.");
  if (
    kind === "Entrada" &&
    ["nome", "cela", "procedimento"].some(
      (k) => !payload[k]?.trim() || payload[k].trim().length > 100,
    )
  )
    throw Error("Confira nome, cela e procedimento (até 100 caracteres).");
  if (
    kind !== "Entrada" &&
    ((!B.kinds.includes(kind) && kind !== "Foto de identificação") ||
      !B.results.includes(payload.resultado))
  )
    throw Error("Confira o evento e o resultado.");
  if (kind === "Foto de identificação" && (!foto?.size || payload.resultado !== "Recebeu"))
    throw Error("Selecione uma foto de identificação válida.");
  if (kind === "Água potável" && !payload.quantidade?.trim())
    throw Error("Informe a quantidade ou verificação.");
  const when = Date.parse(at + ":00-04:00");
  if (
    !Number.isFinite(when) ||
    when > Date.now() + delta ||
    when < Date.UTC(2000, 0, 1)
  )
    throw Error("Confira a data e hora do evento (MT).");
  const existing = async () =>
    (await checked(db.from("sc_events").select("stay").eq("token", token)))[0];
  const prior = await existing();
  if (prior) return { id: prior.stay };
  const stay = items.find((s) => s.id === Number(id));
  if (
    kind !== "Entrada" &&
    (!stay || stay.end || when < Date.parse(stay.start))
  )
    throw Error("Confira a custódia e o horário da entrada.");
  if (
    B.kinds.slice(-2).includes(kind) &&
    payload.resultado === "Recebeu" &&
    stay.events.some((e) => Date.parse(e.at) > when)
  )
    throw Error("Há evento posterior à saída.");
  if (
    ((B.kinds.slice(0, 3).includes(kind) && !foto?.size) ||
      (payload.resultado && payload.resultado !== "Recebeu") ||
      [
        "Transferência",
        "Saída",
        "Intercorrência",
        "Relatório",
        "Solicitação SEJUS",
      ].includes(kind)) &&
    !payload.detalhes.trim()
  )
    throw Error("Informe detalhes, protocolo ou motivo da ausência de foto.");
  const row = { kind, stay: Number(id), at: at + ":00-04:00", token, payload };
  if (foto?.size) {
    const blob = await jpeg(foto);
    row.photo = sessionUser.id + "/" + token + ".jpg";
    const upload = await photos.upload(row.photo, blob, {
      contentType: "image/jpeg",
      cacheControl: "0",
      upsert: false,
    });
    if (upload.error) {
      const stored = await checked(photos.download(row.photo));
      const hash = async (b) =>
        String(
          new Uint8Array(
            await crypto.subtle.digest("SHA-256", await b.arrayBuffer()),
          ),
        );
      if ((await hash(stored)) !== (await hash(blob)))
        throw Error(
          "Foto diferente da tentativa anterior. Reabra o formulário.",
        );
    }
  }
  const e = await checked(
    db.from("sc_events").insert(row).select("stay").single(),
  );
  revision = -1;
  return { id: e.stay };
}
async function cloudApi(op, form = {}) {
  const d = form instanceof FormData ? Object.fromEntries(form) : form;
  if (op === "login") {
    await authorize(d.user, d.password);

    return {};
  }
  if (op === "logout") {
    try {
      await db.auth.signOut({ scope: "local" });
    } finally {
      location.reload();
    }
    return {};
  }
  if (!sessionUser) throw Error("Entre novamente.");
  if (op === "touch") return {};
  if (op === "password") {
    await authorize(B.user, d.current);
    await checked(db.auth.updateUser({ password: d.password }));
    box.close();
    notify("Senha alterada.");
    return {};
  }
  if (op === "record") return saveEvent(d);
  if (op === "state") {
    await fetchRows();
    return {
      now: new Date(Date.now() + delta).toISOString(),
      rows: items.filter((s) => !s.end),
      unit: B.unit,
      health: "",
    };
  }
  if (op === "archive") {
    await fetchRows(true);
    return {
      rows: items
        .filter(
          (s) => s.end && s.nome.toLowerCase().includes(d.q.toLowerCase()),
        )
        .reverse(),
    };
  }
  if (op === "history") {
    await fetchRows(true);
    return items.find((s) => s.id == d.id);
  }
  if (op === "image") {
    const e = items.flatMap((s) => s.events).find((e) => e.id == d.id);
    return checked(photos.download(e.photo));
  }
  if (op === "pdf") {
    await fetchRows(true);
    return makePDF(d);
  }
  throw Error("Opção indisponível.");
}
async function makePDF(d) {
  if (d.start > d.end) throw Error("Confira o período.");
  const doc = await PDFDocument.create(),
    font = await doc.embedFont(StandardFonts.Helvetica);
  let page,
    y,
    count = 0;
  function room(n) {
    if (!page || y < n + 45) {
      page = doc.addPage([595, 842]);
      y = 748;
      page.drawRectangle({
        x: 0,
        y: 770,
        width: 595,
        height: 72,
        color: rgb(0.04, 0.13, 0.22),
      });
      page.drawText("SICUST   /   " + d.mode, {
        x: 32,
        y: 810,
        size: 16,
        font,
        color: rgb(0.3, 1, 0.85),
      });
      page.drawText(
        d.start +
          "   a   " +
          d.end +
          "    |    Horário de MT    |    Página " +
          doc.getPageCount(),
        { x: 32, y: 786, size: 10, font, color: rgb(1, 1, 1) },
      );
    }
  }
  function line(text, size = 10) {
    for (const part of text.replace(/[^ -~À-ÿ·]/g, " ").match(/.{1,54}/g) ||
      []) {
      room(17);
      page.drawText(part, { x: 34, y, size, font });
      y -= 17;
    }
  }
  for (const s of items) {
    if (d.id && s.id != d.id) continue;
    for (const e of [...s.events].reverse()) {
      if (day(e.at) < d.start || day(e.at) > d.end) continue;
      if (d.mode === "Refeições" && !B.kinds.slice(0, 3).includes(e.kind))
        continue;
      if (["Individual", "Fotográfico"].includes(d.mode) && !e.photo) continue;
      room(e.photo ? 295 : 115);
      count++;
      line("#" + s.id + " " + s.nome + " · Cela " + s.cela, 12);
      line(date(e.at) + " · " + e.kind + " · " + e.resultado);
      line("Registro " + date(e.created) + " · " + e.by);
      line([e.quantidade, e.detalhes].filter(Boolean).join(" "));
      if (e.photo) {
        const image = await doc.embedJpg(
          await (await checked(photos.download(e.photo))).arrayBuffer(),
        );
        const dims = image.scaleToFit(490, 185);
        room(dims.height + 22);
        line("Foto do evento #" + e.id + " · " + date(e.at));
        y -= dims.height;
        page.drawImage(image, { x: 34, y, ...dims });
      }
      y -= 18;
    }
  }
  line("Total de eventos: " + count);
  return new Blob([await doc.save()], { type: "application/pdf" });
}
