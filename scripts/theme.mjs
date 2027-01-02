// Paleta e utilitários compartilhados pelos SVGs do perfil.
// Ciano = código, âmbar = infraestrutura.
export const C = {
  bg: "#0A0F24", panel: "#101735", line: "#263056",
  text: "#EEF2FF", muted: "#A9B4D9", code: "#5CD6FF", infra: "#FFB454", mid: "#C58CFF",
};
export const SANS = "'Segoe UI',system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif";
export const MONO = "ui-monospace,SFMono-Regular,Consolas,Menlo,monospace";
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const svg = (w, h, label, css, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
<style>text{font-family:${SANS}}.m{font-family:${MONO}}${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}.move{display:none}}</style>
${body}
</svg>
`;
