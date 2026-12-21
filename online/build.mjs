import fs from "node:fs";
import { build } from "esbuild";
const read = (n) => fs.readFileSync(n, "utf8").replace(/^\uFEFF/, "");
let ui = read("../ui.js");
function sub(a, b, text) {
  let i = ui.indexOf(a),
    j = ui.indexOf(b, i + 1);
  if (i < 0 || j < 0) throw Error(a);
  ui = ui.slice(0, i) + text + ui.slice(j);
}
sub("async function api", "function password", "");
sub(
  '    field(\n            "Matrícula",',
  '            field(\n              "Senha",',
  '    field("E-mail","user","email","","required autocomplete=username autofocus") +\n',
);
sub(
  '      "<p>O relatório',
  "function pdfForm",
  '      "<p>Os PDFs são gerados neste dispositivo. Guarde-os em local protegido.</p></section>";\n}\n',
);
sub("async function userResult", "async function command", "");
sub('    case "daily":', 'document.addEventListener("click"', "  }\n}\n");
sub('    if (op === "create")', '    if (op === "archive")', "");
sub(
  "if (!B.user || B.temp) access();",
  "  shell();",
  "access();\nfunction startSession(){\n last=lastTouch=Date.now();\n",
);
ui = ui
  .replace("Piloto local", "SICUST online")
  .replace(
    "Identifique-se com sua matrícula funcional.",
    "Use o e-mail autorizado e sua senha.",
  )
  .replace(
    "Uso exclusivo de pessoal autorizado.<br>Acessos registrados · Ambiente piloto",
    "Uso pessoal · Acesso restrito<br>Ambiente piloto · Use somente dados fictícios",
  )
  .replace('"Cumprimento",', '"Eventos do período",')
  .replace("2200);", "3000);");
const kinds = [
  "Café da manhã",
  "Almoço",
  "Jantar",
  ...JSON.parse(
    read("../core/views.py")
      .split("KINDS = MEALS + ")[1]
      .split("RESULTS =")[0]
      .trim()
      .replace(/,\s*\]/, "]"),
  ),
];
const dist = "../../web/";
const html = read("../index.html")
  .split("<script nonce=")[0]
  .replace(
    '<html lang="pt-BR">',
    "<html lang=\"pt-BR\"><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src blob: data:; connect-src https://rvqhumbgtzsjxuvxublo.supabase.co; base-uri 'none'; form-action 'none'\">",
  );
await build({
  stdin: {
    contents:
      read("cloud.js").replace("KINDS_LIST", JSON.stringify(kinds)) + "\n" + ui,
    resolveDir: process.cwd(),
  },
  bundle: true,
  minify: true,
  outfile: dist + "sicust.js",
  legalComments: "eof",
  target: "es2022",
});
fs.writeFileSync(
  dist + "index.html",
  html + '<script src="./sicust.js?v=2"></script></html>',
);
