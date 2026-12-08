/* Honey poster in the same top-to-bottom layout as the website.
   One point in the PDF is 1/72 inch. No UserUnit.
   Run: node print/build-honey-poster.js
*/
const fs = require('fs');
const path = require('path');
const { PEOPLE, COUPLES } = require('../data.js');
const F = require('../family.js');

const side = F.sideOf(PEOPLE, COUPLES, ['eleanor', 'murray']);
const L = F.layout(side.people, side.couples, { slot: 160, row: 240, gap: 34, root: 'eleanor' });
const G = F.buildGraph(side.people, side.couples);
const pos = L.pos;
const ids = Object.keys(side.people).filter(id => pos[id]);
const nodeR = id => (id === 'eleanor' ? 34 : 28);
const routes = F.routeFamilies(G.families, pos, { radiusOf: nodeR });

const BRANCH = {
  greenwald: [0.184, 0.561, 0.357], weinhaus: [0.290, 0.525, 0.847], gerald: [0.184, 0.561, 0.357],
  center: [0.184, 0.561, 0.357], hoffman: [0.827, 0.329, 0.000], tolarsky: [0.753, 0.224, 0.169],
  reeves: [0.690, 0.341, 0.247], cohens: [0.557, 0.231, 0.165], bloom: [0.769, 0.416, 0.416],
  kapstein: [0.639, 0.255, 0.420], eisenberg: [0.427, 0.173, 0.333],
};
const BG = [1, 1, 1];
const INK = [0.09, 0.10, 0.12];
const MUTED = [0.22, 0.24, 0.27];
const LINE = [0.20, 0.19, 0.17];

const NAME_PT = 28;
const REL_PT = 18;
const X_SCALE = NAME_PT / 14;
const Y_SCALE = X_SCALE;
const MARGIN = 0.75 * 72;
const TITLE_H = 92;

const ys = ids.map(id => pos[id].y);
const xs = ids.map(id => pos[id].x);
const y0 = Math.min(...ys) - 120;
const y1 = Math.max(...ys) + 210;
const x0 = Math.min(...xs) - 240;
const x1 = Math.max(...xs) + 240;
const PAGE_W = (x1 - x0) * X_SCALE + MARGIN * 2;
const PAGE_H = (y1 - y0) * Y_SCALE + MARGIN * 2 + TITLE_H;

const X = wx => MARGIN + (wx - x0) * X_SCALE;
const Y = wy => PAGE_H - MARGIN - TITLE_H - (wy - y0) * Y_SCALE;
const uu = pt => pt;

const eg = pos.eleanor.gen;
const COL_LABEL = {
  3: 'Great-grandparents',
  2: 'Grandparents',
  1: "Parents' generation",
  0: 'Honey and Murray',
  '-1': 'Their children',
  '-2': 'Grandchildren',
};

function relToHoney(id) {
  if (id === 'eleanor') return 'Grandma Honey';
  if (id === 'murray') return 'her husband';
  const t = F.relLabel(G, side.people, 'eleanor', id);
  if (!t || t === 'YOU') return '';
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function wrap(s, n) {
  if (s.length <= n) return [s];
  const w = s.split(' ');
  const out = [''];
  w.forEach(x => {
    if ((out[out.length - 1] + ' ' + x).trim().length > n && out[out.length - 1]) out.push(x);
    else out[out.length - 1] = (out[out.length - 1] + ' ' + x).trim();
  });
  return out.slice(0, 2).map((l, i, arr) => (i === 1 && out.length > 2) ? l + '…' : l);
}
function textW(s, pt) { return s.length * pt * 0.5; }
function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
function n(v) { return (Math.round(v * 100) / 100).toString(); }
function rgb(c) { return `${n(c[0])} ${n(c[1])} ${n(c[2])}`; }

const cmds = [];
function fill(c) { cmds.push(`${rgb(c)} rg`); }
function stroke(c) { cmds.push(`${rgb(c)} RG`); }
function rect(x, y, w, h) { cmds.push(`${n(uu(x))} ${n(uu(y))} ${n(uu(w))} ${n(uu(h))} re f`); }
function circle(cx, cy, r) {
  const k = 0.5522847498;
  const x = uu(cx), y = uu(cy), rr = uu(r);
  cmds.push(`${n(x - rr)} ${n(y)} m`);
  cmds.push(`${n(x - rr)} ${n(y + k * rr)} ${n(x - k * rr)} ${n(y + rr)} ${n(x)} ${n(y + rr)} c`);
  cmds.push(`${n(x + k * rr)} ${n(y + rr)} ${n(x + rr)} ${n(y + k * rr)} ${n(x + rr)} ${n(y)} c`);
  cmds.push(`${n(x + rr)} ${n(y - k * rr)} ${n(x + k * rr)} ${n(y - rr)} ${n(x)} ${n(y - rr)} c`);
  cmds.push(`${n(x - k * rr)} ${n(y - rr)} ${n(x - rr)} ${n(y - k * rr)} ${n(x - rr)} ${n(y)} c f`);
}
function textAt(font, pt, x, y, s, center) {
  const dx = center ? -textW(s, pt) / 2 : 0;
  cmds.push('BT');
  cmds.push(`/${font} ${n(uu(pt))} Tf`);
  cmds.push(`${n(uu(x + dx))} ${n(uu(y))} Td`);
  cmds.push(`(${esc(s)}) Tj`);
  cmds.push('ET');
}
function hLine(x1, x2, y, w) {
  cmds.push(`${n(uu(w))} w ${n(uu(x1))} ${n(uu(y))} m ${n(uu(x2))} ${n(uu(y))} l S`);
}
function vLine(x, y1, y2, w) {
  cmds.push(`${n(uu(w))} w ${n(uu(x))} ${n(uu(y1))} m ${n(uu(x))} ${n(uu(y2))} l S`);
}

fill(BG);
rect(0, 0, PAGE_W, PAGE_H);

fill(INK);
textAt('F2', 48, MARGIN, PAGE_H - MARGIN - 42, 'The Hoffman & Reeves Family', false);
fill(MUTED);
const widthIn = PAGE_W / 72;
const heightIn = PAGE_H / 72;
const sizeLine = `${ids.length} people  ·  ${heightIn.toFixed(1)} in high  ·  ${widthIn.toFixed(1)} in wide  ·  names ${NAME_PT} pt`;
textAt('F1', 18, MARGIN, PAGE_H - MARGIN - 72, sizeLine, false);

stroke(LINE);
routes.forEach(r => {
  if (r.couple) {
    const m = r.couple.match(/M([\d.-]+),([\d.-]+) H([\d.-]+)/);
    if (m) hLine(X(+m[1]), X(+m[3]), Y(+m[2]), 4);
  }
  if (r.kids) {
    const k = r.kids;
    vLine(X(k.px), Y(k.stemTop), Y(k.bus), 3.5);
    if (k.hi - k.lo > 0.5) hLine(X(k.lo), X(k.hi), Y(k.bus), 3.5);
    k.drops.forEach(p => {
      const end = p.y - p.r;
      if (end > k.bus + 0.5) vLine(X(p.x), Y(k.bus), Y(end), 3.5);
    });
  }
});

ids.forEach(id => {
  const p = side.people[id];
  const cx = X(pos[id].x);
  const cy = Y(pos[id].y);
  const r = nodeR(id) * X_SCALE;
  fill(BRANCH[p.branch] || [0.36, 0.38, 0.41]);
  circle(cx, cy, r);
  fill([1, 1, 1]);
  const iniPt = Math.max(18, r * 0.4);
  textAt('F2', iniPt, cx, cy - iniPt * 0.35, p.initials || '', true);
  const lines = wrap(p.name, 18);
  fill(INK);
  lines.forEach((line, i) => textAt('F2', NAME_PT, cx, cy - r - 22 - i * (NAME_PT + 4), line, true));
  fill(MUTED);
  textAt('F1', REL_PT, cx, cy - r - 22 - lines.length * (NAME_PT + 4) - 6, relToHoney(id), true);
  const d = pos[id].gen - eg;
  if (COL_LABEL[d] && Math.abs(pos[id].x - Math.min(...ids.filter(i => pos[i].gen === pos[id].gen).map(i => pos[i].x))) < 1) {
    fill(MUTED);
    textAt('F1', 18, MARGIN, cy + r + 6, COL_LABEL[d], false);
  }
});

const stream = cmds.join('\n');
const Wuu = PAGE_W;
const Huu = PAGE_H;
const objects = [];
function add(body) { objects.push(body); return objects.length; }
const font1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
const font2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
const content = add(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`);
const page = add(`<< /Type /Page /Parent PAGES 0 R /MediaBox [0 0 ${n(Wuu)} ${n(Huu)}] /Contents ${content} 0 R /Resources << /Font << /F1 ${font1} 0 R /F2 ${font2} 0 R >> >> >>`);
const pages = add(`<< /Type /Pages /Count 1 /Kids [${page} 0 R] >>`);
const catalog = add(`<< /Type /Catalog /Pages ${pages} 0 R >>`);
let pdf = '%PDF-1.6\n';
const offsets = [0];
objects.forEach((body, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${body.replace('Parent PAGES 0 R', `Parent ${pages} 0 R`)}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += '0000000000 65535 f \n';
offsets.slice(1).forEach(o => { pdf += `${String(o).padStart(10, '0')} 00000 n \n`; });
pdf += `trailer << /Size ${objects.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

const outDir = __dirname;
fs.writeFileSync(path.join(outDir, 'honey-poster.pdf'), pdf);

const inches = { w: widthIn, h: heightIn };
const meta = {
  people: ids.length,
  namePt: NAME_PT,
  relPt: REL_PT,
  smallestPt: Math.min(REL_PT, 18),
  widthIn: Math.round(inches.w * 10) / 10,
  heightIn: Math.round(inches.h * 10) / 10,
  widthFeet: `${Math.floor(inches.w / 12)} ft ${(inches.w % 12).toFixed(1)} in`,
  heightFeet: `${Math.floor(inches.h / 12)} ft ${(inches.h % 12).toFixed(1)} in`,
  mediaBox: [Math.round(PAGE_W * 100) / 100, Math.round(PAGE_H * 100) / 100],
  yScale: Y_SCALE,
  xScale: X_SCALE,
};
fs.writeFileSync(path.join(outDir, 'honey-poster-size.json'), JSON.stringify(meta, null, 2));
console.log(JSON.stringify(meta));

function svgEsc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
const svg = [];
svg.push(`<?xml version="1.0" encoding="UTF-8"?>`);
svg.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${n(PAGE_W)}pt" height="${n(PAGE_H)}pt" viewBox="0 0 ${n(PAGE_W)} ${n(PAGE_H)}">`);
svg.push(`<rect width="100%" height="100%" fill="#ffffff"/>`);
svg.push(`<text x="${n(MARGIN)}" y="${n(MARGIN + 28)}" font-family="Helvetica, sans-serif" font-size="28" font-weight="700" fill="#1f2328">The Hoffman &amp; Reeves Family</text>`);
svg.push(`<text x="${n(MARGIN)}" y="${n(MARGIN + 48)}" font-family="Helvetica, sans-serif" font-size="12" fill="#6b6f76">${svgEsc(sizeLine)}</text>`);
routes.forEach(r => {
  const parts = [];
  if (r.couple) {
    const m = r.couple.match(/M([\d.-]+),([\d.-]+) H([\d.-]+)/);
    if (m) parts.push(`M ${n(X(+m[1]))} ${n(PAGE_H - Y(+m[2]))} H ${n(X(+m[3]))}`);
  }
  if (r.kids) {
    const k = r.kids;
    parts.push(`M ${n(X(k.px))} ${n(PAGE_H - Y(k.stemTop))} V ${n(PAGE_H - Y(k.bus))}`);
    if (k.hi - k.lo > 0.5) parts.push(`M ${n(X(k.lo))} ${n(PAGE_H - Y(k.bus))} H ${n(X(k.hi))}`);
    k.drops.forEach(p => {
      const end = p.y - p.r;
      if (end > k.bus + 0.5) parts.push(`M ${n(X(p.x))} ${n(PAGE_H - Y(k.bus))} V ${n(PAGE_H - Y(end))}`);
    });
  }
  if (parts.length) svg.push(`<path d="${parts.join(' ')}" fill="none" stroke="#342f2a" stroke-width="3.5"/>`);
});
ids.forEach(id => {
  const p = side.people[id];
  const cx = X(pos[id].x);
  const cy = PAGE_H - Y(pos[id].y);
  const r = nodeR(id) * X_SCALE;
  const col = BRANCH[p.branch] || [0.36, 0.38, 0.41];
  const hex = '#' + col.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
  svg.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${hex}"/>`);
  svg.push(`<text x="${n(cx)}" y="${n(cy + 3)}" text-anchor="middle" font-family="Helvetica, sans-serif" font-size="${n(Math.max(8, r * 0.42))}" font-weight="700" fill="#fff">${svgEsc(p.initials || '')}</text>`);
  const lines = wrap(p.name, 18);
  lines.forEach((line, i) => {
    svg.push(`<text x="${n(cx)}" y="${n(cy + r + 22 + i * (NAME_PT + 4))}" text-anchor="middle" font-family="Helvetica, sans-serif" font-size="${NAME_PT}" font-weight="700" fill="#1f2328">${svgEsc(line)}</text>`);
  });
  svg.push(`<text x="${n(cx)}" y="${n(cy + r + 22 + lines.length * (NAME_PT + 4) + REL_PT)}" text-anchor="middle" font-family="Helvetica, sans-serif" font-size="${REL_PT}" fill="#383c44">${svgEsc(relToHoney(id))}</text>`);
});
svg.push('</svg>');
fs.writeFileSync(path.join(outDir, 'honey-poster.svg'), svg.join('\n'));
