import fs from "node:fs";
import { createHash } from "node:crypto";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const read = (n) => fs.readFileSync(n, "utf8").replace(/^\uFEFF/, "");
// Share the interface with Django. No source-code patching of UI functions.
const views = read("../core/views.py"),
  docs = read("../core/docs.py");
function array(text, key) {
  const line = text.slice(text.indexOf(key + " = "));
  if (!line.startsWith(key + " = ")) throw Error("Lista ausente: " + key);
  return JSON.parse(line.match(/\[[^\]]*\]/)[0].replace(/,\s*\]/, "]"));
}
const kinds = [...array(docs, "MEALS"), ...array(views, "KINDS")];
const dist = "../../web/";
fs.mkdirSync(dist, { recursive: true });
fs.cpSync("../assets", dist + "assets", { recursive: true });
const html = read("../index.html")
  .replace(
    "<head>",
    `<head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' blob: data:; connect-src https://rvqhumbgtzsjxuvxublo.supabase.co; base-uri 'none'; form-action 'none'">`,
  )
  .replace(/<script nonce="NONCE">const B = BOOT;<\/script>/, "")
  .replace(
    '<script nonce="NONCE" src="./ui.js">',
    '<script src="./sicust.js">',
  );
if (html.includes("NONCE") || html.includes("BOOT"))
  throw Error("Modelo inválido");
await build({
  absWorkingDir: process.cwd(),
  stdin: {
    contents: read("cloud.js") + "\n" + read("../ui.js"),
    resolveDir: process.cwd(),
  },
  define: {
    KINDS_LIST: JSON.stringify(kinds),
    RESULT_LIST: JSON.stringify(array(views, "RESULTS")),
    REGIME_LIST: JSON.stringify(array(views, "REGIMES")),
  },
  bundle: true,
  minify: true,
  outfile: dist + "sicust.js",
  legalComments: "eof",
  target: "es2022",
});
const versioned = html.replace(
  /(assets\/painel\.css|sicust\.js)"/g,
  (_, path) => {
    const version = createHash("sha256")
      .update(fs.readFileSync(dist + path))
      .digest("hex")
      .slice(0, 12);
    return path + "?v=" + version + '"';
  },
);
fs.writeFileSync(dist + "index.html", versioned);
