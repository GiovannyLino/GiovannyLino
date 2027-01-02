// Gera os SVGs estáticos do README:  node scripts/build-assets.mjs
// Para mudar textos do banner ou dos cards, edite aqui e rode de novo.
import { mkdirSync, writeFileSync } from "node:fs";
import { C, esc, svg } from "./theme.mjs";

const dir = new URL("../assets/", import.meta.url);
mkdirSync(dir, { recursive: true });
const out = (name, s) => writeFileSync(new URL(`${name}.svg`, dir), s);
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const r1 = (n) => Math.round(n * 10) / 10;

/* ---------------------------------------------------------------- banner */
function hero() {
  const W = 900, H = 460, deck = 368, top = 232, T1 = 300, T2 = 600;
  let b = `<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080C1E"/><stop offset=".8" stop-color="#1A1F4A"/><stop offset="1" stop-color="#2A2459"/></linearGradient>
<linearGradient id="span" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="780" y2="0"><stop offset="0" stop-color="${C.code}"/><stop offset=".5" stop-color="${C.mid}"/><stop offset="1" stop-color="${C.infra}"/></linearGradient>
<radialGradient id="gl"><stop offset="0" stop-color="${C.code}" stop-opacity=".28"/><stop offset="1" stop-color="${C.code}" stop-opacity="0"/></radialGradient>
<radialGradient id="gr"><stop offset="0" stop-color="${C.infra}" stop-opacity=".26"/><stop offset="1" stop-color="${C.infra}" stop-opacity="0"/></radialGradient>
<clipPath id="clip"><rect width="${W}" height="${H}" rx="16"/></clipPath></defs>
<g clip-path="url(#clip)"><rect width="${W}" height="${H}" fill="url(#sky)"/>
<ellipse cx="90" cy="345" rx="260" ry="170" fill="url(#gl)"/><ellipse cx="810" cy="345" rx="260" ry="170" fill="url(#gr)"/>`;
  for (let i = 0; i < 60; i++)
    b += `<circle cx="${r1(rnd() * W)}" cy="${r1(rnd() * 250)}" r="${r1(0.5 + rnd())}" fill="#fff" opacity="${r1(0.2 + rnd() * 0.5)}"${i % 5 ? "" : ` class="tw" style="animation-delay:${r1(rnd() * 4)}s"`}/>`;
  // água e reflexos
  b += `<rect y="${deck + 26}" width="${W}" height="80" fill="#070A1A"/>`;
  for (let i = 0; i < 46; i++) {
    const x = rnd() * W, w = 14 + rnd() * 46;
    b += `<rect x="${r1(x)}" y="${r1(deck + 34 + rnd() * 54)}" width="${r1(w)}" height="1.6" rx=".8" fill="${x < 330 ? C.code : x > 570 ? C.infra : C.mid}" opacity="${r1(0.15 + rnd() * 0.35)}" class="wv" style="animation-delay:-${r1(rnd() * 5)}s"/>`;
  }
  // margem esquerda: janelas de código
  const win = (x, y, w, h, n) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#0C1434" stroke="${C.code}" stroke-opacity=".6"/><path d="M${x} ${y + 13}h${w}" stroke="${C.code}" stroke-opacity=".35"/>`;
    for (let k = 0; k < 3; k++) s += `<circle cx="${x + 9 + k * 7}" cy="${y + 7}" r="2" fill="${C.code}" opacity=".7"/>`;
    for (let k = 0; k < n; k++) {
      const ind = [0, 8, 16, 16, 8, 0, 8, 16, 0][k % 9], len = 14 + rnd() * (w - ind - 42);
      s += `<rect x="${x + 9 + ind}" y="${y + 22 + k * 10}" width="${r1(len)}" height="3.4" rx="1.7" fill="${k % 3 === 1 ? C.mid : C.code}" opacity="${k % 2 ? 0.55 : 0.9}" class="ty" style="animation-delay:${r1(k * 0.25)}s"/>`;
    }
    return s;
  };
  b += win(-14, 262, 92, 134, 9) + win(62, 296, 96, 100, 7);
  // margem direita: racks
  const rack = (x, y, w, n) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${396 - y}" rx="4" fill="#191634" stroke="${C.infra}" stroke-opacity=".6"/>`;
    for (let k = 0; k < n; k++) {
      const yy = y + 8 + k * 14;
      s += `<rect x="${x + 6}" y="${yy}" width="${w - 12}" height="10" rx="2" fill="#2A2347"/>`;
      for (let j = 0; j < 3; j++) s += `<circle cx="${x + 13 + j * 7}" cy="${yy + 5}" r="1.8" fill="${C.infra}" class="led" style="animation-delay:-${r1(rnd() * 3)}s"/>`;
      s += `<rect x="${x + w - 30}" y="${r1(yy + 3.6)}" width="18" height="2.8" rx="1.4" fill="${C.infra}" opacity=".4"/>`;
    }
    return s;
  };
  b += rack(742, 298, 66, 6) + rack(816, 256, 74, 9);
  // ponte
  const cable = `M120 ${deck} Q232 ${deck - 26} ${T1} ${top} Q450 ${deck + 104} ${T2} ${top} Q668 ${deck - 26} 780 ${deck}`;
  const q = (p0, p1, p2, t) => (1 - t) ** 2 * p0 + 2 * t * (1 - t) * p1 + t * t * p2;
  let hang = "";
  for (let i = 1; i < 20; i++) hang += `M${r1(q(T1, 450, T2, i / 20))} ${r1(q(top, deck + 104, top, i / 20))}V${deck}`;
  for (let i = 1; i < 11; i++) {
    const x = q(120, 232, T1, i / 11), y = q(deck, deck - 26, top, i / 11);
    hang += `M${r1(x)} ${r1(y)}V${deck}M${r1(900 - x)} ${r1(y)}V${deck}`;
  }
  b += `<path d="${hang}" stroke="url(#span)" stroke-opacity=".45" fill="none"/>
<path d="${cable}" stroke="url(#span)" stroke-width="2.6" fill="none"/>`;
  for (const t of [T1, T2])
    b += `<path d="M${t - 9} 404L${t - 6} ${top - 6}M${t + 9} 404L${t + 6} ${top - 6}M${t - 7} ${top + 26}h14M${t - 8} ${top + 74}h16" stroke="url(#span)" stroke-width="3.4" fill="none"/><circle cx="${t}" cy="${top - 12}" r="3" fill="#fff" class="led"/>`;
  // Retângulos, e não linhas: gradiente em stroke horizontal não renderiza em todo navegador.
  b += `<rect x="60" y="${deck - 2}" width="780" height="5" fill="url(#span)"/><rect x="60" y="${deck + 7}" width="780" height="1.4" fill="url(#span)" opacity=".6"/>`;
  // pacotes atravessando: mudam de cor no caminho
  for (let i = 0; i < 6; i++) {
    const back = i % 3 === 2;
    b += `<rect class="move" x="-8" y="${deck - 12}" width="16" height="7" rx="2" fill="${back ? C.infra : C.code}" opacity="0">
<animateTransform attributeName="transform" type="translate" from="${back ? 745 : 155} 0" to="${back ? 155 : 745} 0" dur="6s" begin="${i}s" repeatCount="indefinite"/>
<animate attributeName="fill" values="${back ? `${C.infra};${C.mid};${C.code}` : `${C.code};${C.mid};${C.infra}`}" dur="6s" begin="${i}s" repeatCount="indefinite"/>
<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.06;.94;1" dur="6s" begin="${i}s" repeatCount="indefinite"/></rect>`;
  }
  b += `<text x="450" y="92" text-anchor="middle" font-size="66" font-weight="800" letter-spacing="-1.5" fill="${C.text}">Giovanny Lino</text>
<text x="450" y="134" text-anchor="middle" font-size="25" font-weight="600" fill="${C.text}">Desenvolvedor de Software <tspan fill="${C.mid}">+</tspan> DevOps</text>
<text x="450" y="172" text-anchor="middle" font-size="20" fill="${C.muted}">Eu construo a ponte entre <tspan fill="${C.code}" font-weight="600">código</tspan> e <tspan fill="${C.infra}" font-weight="600">infraestrutura</tspan>.</text></g>`;
  out("hero", svg(W, H, "Giovanny Lino, Desenvolvedor de Software e DevOps. Eu construo a ponte entre código e infraestrutura.",
    `.tw{animation:tw 4s ease-in-out infinite}.led{animation:tw 2.4s steps(3) infinite}.wv{animation:wv 5s ease-in-out infinite}.ty{animation:ty 9s ease-in-out infinite}@keyframes tw{50%{opacity:.15}}@keyframes wv{50%{transform:translateX(12px)}}@keyframes ty{0%,100%{opacity:.9}50%{opacity:.35}}`, b));
}

/* ---------------------------------------------------------------- botões */
function button(name, label, color, w) {
  out(`btn-${name}`, svg(w, 42, label, "", `<rect x="1" y="1" width="${w - 2}" height="40" rx="10" fill="${C.panel}" stroke="${color}" stroke-width="1.5"/>
<text x="${w / 2}" y="27" text-anchor="middle" font-size="16" font-weight="600" fill="${C.text}">${esc(label)}</text>`));
}

/* --------------------------------------------------------------- projetos */
const spokes = [[-44, -28], [44, -28], [-44, 30], [44, 30]];
const boardColumns = [[0, [30, 22]], [33, [18, 30, 14]], [66, [40]]];
const art = {
  radar: `<g transform="translate(338 66)" fill="none" stroke="${C.code}"><circle r="46" stroke-opacity=".35"/><circle r="30" stroke-opacity=".5"/><circle r="14" stroke-opacity=".7"/><path d="M-46 0H46M0-46V46" stroke-opacity=".2"/>
<g class="spin"><path d="M0 0L0-46A46 46 0 0 1 32.5-32.5Z" fill="${C.code}" fill-opacity=".35" stroke="none"/><path d="M0 0L32.5-32.5" stroke-width="2"/></g>
<g stroke="none" fill="${C.infra}"><circle class="bl" cx="18" cy="-22" r="3.6"/><circle class="bl" style="animation-delay:-1.3s" cx="-25" cy="10" r="3"/><circle class="bl" style="animation-delay:-2.6s" cx="10" cy="26" r="3"/></g></g>`,
  gio: `<g transform="translate(338 66)"><path class="bob" d="M-32-32h64a13 13 0 0 1 13 13v32a13 13 0 0 1-13 13h-32l-17 15v-15h-15a13 13 0 0 1-13-13v-32a13 13 0 0 1 13-13z" fill="#1B2450" stroke="${C.mid}" stroke-width="2"/>
<g class="bob" fill="${C.mid}"><rect class="eye" x="-20" y="-13" width="9" height="15" rx="4.5"/><rect class="eye" x="11" y="-13" width="9" height="15" rx="4.5"/><path d="M-9 11q9 7 18 0" fill="none" stroke="${C.mid}" stroke-width="2.4" stroke-linecap="round"/></g></g>`,
  minions: `<g transform="translate(338 66)">${spokes.map(([x, y], i) => `<path d="M0 0L${x} ${y}" stroke="${C.infra}" stroke-opacity=".5" stroke-width="1.6"/><circle class="move" r="3" fill="${C.text}"><animateMotion dur="2.4s" begin="${r1(i * 0.6)}s" repeatCount="indefinite" path="M0 0L${x} ${y}"/></circle><circle cx="${x}" cy="${y}" r="10" fill="#2A2347" stroke="${C.infra}" stroke-width="2"/>`).join("")}<circle r="17" fill="${C.infra}"/><circle r="7" fill="${C.bg}"/></g>`,
  telco: `<g transform="translate(290 28)">${boardColumns.map(([x, heights], c) => {
    let y = 6;
    return `<rect x="${x}" width="28" height="80" rx="4" fill="#1B2450" stroke="${C.code}" stroke-opacity=".5"/>` + heights.map((h, k) => {
      const s = `<rect${c === 1 && k === 1 ? ' class="bl"' : ""} x="${x + 4}" y="${y}" width="20" height="${h}" rx="2.5" fill="${[C.code, C.mid, C.infra][c]}" opacity=".8"/>`;
      y += h + 4;
      return s;
    }).join("");
  }).join("")}</g>`,
};
function card(name, title, kind, lines, stack, color) {
  const W = 410, H = 236;
  out(`card-${name}`, svg(W, H, `${title}: ${lines.join(" ")} ${stack}`,
    `.spin{animation:sp 4s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}.bl{animation:bl 4s ease-in-out infinite}@keyframes bl{50%{opacity:.2}}.bob{animation:bob 4s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-4px)}}.eye{transform-box:fill-box;transform-origin:center;animation:eye 4s infinite}@keyframes eye{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}`,
    `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="14" fill="${C.panel}" stroke="${C.line}" stroke-width="1.5"/>
${art[name]}
<text x="22" y="48" font-size="23" font-weight="700" fill="${C.text}">${esc(title)}</text>
<text x="22" y="72" font-size="14" fill="${color}">${esc(kind)}</text>
${lines.map((l, i) => `<text x="22" y="${136 + i * 21}" font-size="14.5" fill="${C.text}" fill-opacity=".9">${esc(l)}</text>`).join("")}
<text class="m" x="22" y="214" font-size="12" fill="${C.muted}">${esc(stack)}</text>`));
}

hero();
button("portfolio", "Portfólio", C.mid, 124);
button("linkedin", "LinkedIn", C.code, 124);
button("email", "E-mail", C.infra, 124);
button("cv", "Currículo (PDF)", C.text, 164);
card("radar", "Radar de Sorteios", "IA que ouve rádio ao vivo",
  ["Monitora 10 rádios, detecta sorteios no áudio", "com o Gemini e avisa por push. Roda inteiro", "em serviços gratuitos de nuvem."],
  "React · Supabase · pg_cron · Gemini", C.code);
card("gio", "Gio.AI", "Agente do meu portfólio",
  ["Agente com tool calling que responde sobre", "mim, navega pela página e transmite a", "resposta em streaming."],
  "TypeScript · Node.js · Gemini · SSE", C.mid);
card("minions", "Minions", "Conhecimento corporativo",
  ["Cinco agentes de IA sobre uma base RAG, com", "permissões aplicadas no backend e respostas", "com citação das fontes."],
  "Next.js · Postgres/pgvector · Ollama", C.infra);
card("telco", "TelcoForge", "Workspace de pré-vendas",
  ["Gestão de conhecimento, agendamento de", "laboratórios e discovery notes, com regras de", "acesso no próprio banco (RLS)."],
  "React 19 · TypeScript · Supabase", C.code);
