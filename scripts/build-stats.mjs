// Gera o card de atividade com dados reais da API do GitHub.
// Uso: node scripts/build-stats.mjs <saida.svg>   (GITHUB_TOKEN é opcional)
import { writeFileSync } from "node:fs";
import { C, esc, svg } from "./theme.mjs";

const USER = process.env.GH_USER || "GiovannyLino";
const file = process.argv[2] || "assets/stats.svg";
const headers = { Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
const api = async (path) => {
  const r = await fetch(`https://api.github.com${path}`, { headers });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.json();
};

const repos = (await api(`/users/${USER}/repos?per_page=100&sort=pushed`)).filter((r) => !r.fork && r.name !== USER);
const bytes = {};
for (const r of repos)
  for (const [lang, n] of Object.entries(await api(`/repos/${USER}/${r.name}/languages`)))
    // Notebooks guardam as saídas no arquivo e distorcem a contagem.
    if (lang !== "Jupyter Notebook") bytes[lang] = (bytes[lang] || 0) + n;

const total = Object.values(bytes).reduce((a, b) => a + b, 0);
if (!total) throw new Error("nenhuma linguagem encontrada");
const sorted = Object.entries(bytes).sort((a, b) => b[1] - a[1]);
const langs = sorted.slice(0, 5);
const rest = sorted.slice(5).reduce((a, [, n]) => a + n, 0);
if (rest) langs.push(["Outras", rest]);
const colors = [C.code, C.infra, C.mid, "#7CE3B1", "#FF7F9F", "#7583B5"];
const pct = (n) => `${((n / total) * 100).toFixed(1).replace(".", ",")}%`;
const date = (d) => new Date(d).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
const short = (s) => (s.length > 27 ? `${s.slice(0, 26)}…` : s);

const W = 840, H = 262, bw = W - 56;
let x = 28, bar = "";
langs.forEach(([, n], i) => {
  const w = (n / total) * bw;
  bar += `<rect x="${x.toFixed(1)}" y="62" width="${Math.max(w - 2, 1).toFixed(1)}" height="14" fill="${colors[i]}"/>`;
  x += w;
});
const legend = langs.map(([l, n], i) => {
  const cx = 28 + (i % 2) * 190, cy = 118 + Math.floor(i / 2) * 32;
  return `<circle cx="${cx + 6}" cy="${cy - 5}" r="6" fill="${colors[i]}"/><text x="${cx + 20}" y="${cy}" font-size="15.5" fill="${C.text}">${esc(l)} <tspan fill="${C.muted}">${pct(n)}</tspan></text>`;
}).join("");
const pushes = repos.slice(0, 3).map((r, i) =>
  `<text x="452" y="${148 + i * 28}" font-size="15" fill="${C.text}">${esc(short(r.name))}</text><text x="${W - 28}" y="${148 + i * 28}" text-anchor="end" font-size="15" fill="${C.muted}">${date(r.pushed_at)}</text>`).join("");

writeFileSync(file, svg(W, H, `Linguagens: ${langs.map(([l, n]) => `${l} ${pct(n)}`).join(", ")}`, "",
  `<defs><clipPath id="b"><rect x="28" y="62" width="${bw}" height="14" rx="7"/></clipPath></defs>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" fill="${C.panel}" stroke="${C.line}" stroke-width="1.5"/>
<text x="28" y="42" font-size="18" font-weight="700" fill="${C.text}">Linguagens em ${repos.length} repositórios públicos</text>
<g clip-path="url(#b)">${bar}</g>
${legend}
<path d="M424 102V212" stroke="${C.line}" stroke-width="1.5"/>
<text x="452" y="118" font-size="15.5" font-weight="700" fill="${C.text}">Últimos pushes</text>
${pushes}
<text x="28" y="240" font-size="13" fill="${C.muted}">Participação por bytes de código, sem notebooks. Atualizado em ${date(Date.now())}.</text>`));
console.log(langs.map(([l, n]) => `${l} ${pct(n)}`).join(", "));
