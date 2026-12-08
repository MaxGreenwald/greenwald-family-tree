/* Honey poster: generations packed independently, top to bottom.
   One PDF point is 1/72 inch. No UserUnit.
   Run: node print/build-honey-poster.js
*/
const fs = require('fs');
const path = require('path');
const { PEOPLE, COUPLES } = require('../data.js');
const F = require('../family.js');

const side = F.sideOf(PEOPLE, COUPLES, ['eleanor', 'murray']);
const L = F.layout(side.people, side.couples, { slot: 160, row: 240, gap: 34, root: 'eleanor' });
const G = F.buildGraph(side.people, side.couples);
const ids = Object.keys(side.people).filter(id => L.pos[id]);

const BRANCH = {
  greenwald: [0.184, 0.561, 0.357], weinhaus: [0.290, 0.525, 0.847], gerald: [0.184, 0.561, 0.357],
  center: [0.184, 0.561, 0.357], hoffman: [0.827, 0.329, 0.000], tolarsky: [0.753, 0.224, 0.169],
  reeves: [0.690, 0.341, 0.247], cohens: [0.557, 0.231, 0.165], bloom: [0.769, 0.416, 0.416],
  kapstein: [0.639, 0.255, 0.420], eisenberg: [0.427, 0.173, 0.333],
};
const BG = [1, 1, 1];
const INK = [0.09, 0.10, 0.12];
const MUTED = [0.16, 0.17, 0.20];
const LINE = [0.18, 0.17, 0.15];

const NAME_PT = 28;
const REL_PT = 28;
const CAPTION_PT = 18;
const PERSON_GAP = 12;
const FAMILY_GAP = 22;
const PAD = 8;
const R = id => (id === 'eleanor' ? 68 : 56);

function cap(s) {
  return s.replace(/(^|\s)([a-z])/g, (m, sp, ch) => sp + ch.toUpperCase());
}
function pick(gender, m, f, x) { return gender === 'M' ? m : gender === 'F' ? f : x; }

function fromHusband(term, gender) {
  const table = {
    father: ['father-in-law', 'mother-in-law', 'parent-in-law'],
    mother: ['father-in-law', 'mother-in-law', 'parent-in-law'],
    grandfather: ['grandfather-in-law', 'grandmother-in-law', 'grandparent-in-law'],
    grandmother: ['grandfather-in-law', 'grandmother-in-law', 'grandparent-in-law'],
    'great-grandfather': ['great-grandfather-in-law', 'great-grandmother-in-law', 'great-grandparent-in-law'],
    'great-grandmother': ['great-grandfather-in-law', 'great-grandmother-in-law', 'great-grandparent-in-law'],
    brother: ['brother-in-law', 'sister-in-law', 'sibling-in-law'],
    sister: ['brother-in-law', 'sister-in-law', 'sibling-in-law'],
    son: ['stepson', 'stepdaughter', 'stepchild'],
    daughter: ['stepson', 'stepdaughter', 'stepchild'],
    grandson: ['step-grandson', 'step-granddaughter', 'step-grandchild'],
    granddaughter: ['step-grandson', 'step-granddaughter', 'step-grandchild'],
    uncle: ['uncle-in-law', 'aunt-in-law', 'aunt/uncle-in-law'],
    aunt: ['uncle-in-law', 'aunt-in-law', 'aunt/uncle-in-law'],
    'great-uncle': ['great-uncle-in-law', 'great-aunt-in-law', 'great-aunt/uncle-in-law'],
    'great-aunt': ['great-uncle-in-law', 'great-aunt-in-law', 'great-aunt/uncle-in-law'],
    nephew: ['nephew-in-law', 'niece-in-law', 'nephew/niece-in-law'],
    niece: ['nephew-in-law', 'niece-in-law', 'nephew/niece-in-law'],
  };
  if (term.startsWith('half ')) return 'half ' + fromHusband(term.slice(5), gender);
  if (table[term]) return pick(gender, ...table[term]);
  if (/cousin/.test(term)) return term.replace('cousin', 'cousin-in-law');
  return term + '-in-law';
}
function spouseOfKin(term, gender) {
  if (term.startsWith('half ')) return spouseOfKin(term.slice(5), gender);
  if (/^(great-)?(aunt|uncle)$/.test(term)) return pick(gender, 'uncle by marriage', 'aunt by marriage', 'relative by marriage');
  if (term === 'brother' || term === 'sister') return pick(gender, 'brother-in-law', 'sister-in-law', 'sibling-in-law');
  if (/cousin/.test(term)) return term.replace(/cousin.*/, 'cousin by marriage');
  if (term === 'nephew' || term === 'niece') return pick(gender, 'nephew-in-law', 'niece-in-law', 'relative by marriage');
  return 'relative by marriage';
}
function honeyLabel(id) {
  if (id === 'eleanor') return 'Grandma Honey';
  const direct = F.relLabel(G, side.people, 'eleanor', id);
  if (direct && direct !== 'YOU' && direct !== 'not linked' && direct !== 'relative by marriage' && direct !== 'related by marriage' && !direct.includes("'s ")) {
    return cap(direct);
  }
  if (direct && direct.includes("'s ")) return cap(direct.split("'s ")[0] + ' by marriage');
  const blood = F.bloodRelation(G, side.people, 'murray', id);
  if (blood) return cap(fromHusband(blood.term, side.people[id].gender));
  for (const s of (G.spouses[id] || [])) {
    const bm = F.bloodRelation(G, side.people, 'murray', s);
    if (bm) return cap(spouseOfKin(bm.term, side.people[id].gender));
    const be = F.bloodRelation(G, side.people, 'eleanor', s);
    if (be) return cap(spouseOfKin(be.term, side.people[id].gender));
  }
  return 'Relative';
}

const labels = {};
const labelCount = {};
ids.forEach(id => {
  labels[id] = honeyLabel(id);
  labelCount[labels[id]] = (labelCount[labels[id]] || 0) + 1;
});
const relatives = ids.filter(id => labels[id] === 'Relative' || /relative by marriage/i.test(labels[id]));
if (relatives.length) console.log('RELATIVE', relatives.map(id => side.people[id].name + ' => ' + labels[id]).join(' | '));

function textW(s, pt) { return s.length * pt * 0.56; }
function wrapBalanced(s) {
  const words = String(s).split(/\s+/).filter(Boolean);
  if (words.length < 2) return [s];
  let best = [s];
  let bestW = textW(s, NAME_PT);
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ');
    const b = words.slice(i).join(' ');
    const w = Math.max(textW(a, NAME_PT), textW(b, NAME_PT));
    if (w < bestW) { bestW = w; best = [a, b]; }
  }
  if (best.length === 1 && textW(s, NAME_PT) > 220) {
    const mid = Math.ceil(words.length / 2);
    best = [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
  }
  return best;
}
function lineH(pt) { return pt + 6; }

const genOf = {};
ids.forEach(id => { genOf[id] = L.pos[id].gen; });
const genKeys = [...new Set(ids.map(id => genOf[id]))].sort((a, b) => b - a);

const people = {};
ids.forEach(id => {
  const nameLines = wrapBalanced(side.people[id].name);
  const relLines = wrapBalanced(labels[id]);
  const r = R(id);
  const nameW = Math.max(...nameLines.map(l => textW(l, NAME_PT)));
  const relW = Math.max(...relLines.map(l => textW(l, REL_PT)));
  people[id] = {
    id, r,
    nameLines, relLines,
    nameH: nameLines.length * lineH(NAME_PT),
    relH: relLines.length * lineH(REL_PT),
    w: Math.max(r * 2, nameW, relW),
  };
});

function unitsFor(gen) {
  const members = ids.filter(id => genOf[id] === gen).sort((a, b) => L.pos[a].x - L.pos[b].x);
  const seen = new Set();
  const units = [];
  members.forEach(id => {
    if (seen.has(id)) return;
    const mates = (G.spouses[id] || []).filter(s => genOf[s] === gen && people[s]);
    const group = [id, ...mates].sort((a, b) => L.pos[a].x - L.pos[b].x);
    group.forEach(m => seen.add(m));
    units.push(group);
  });
  return units;
}

const rows = genKeys.map(gen => ({ gen, units: unitsFor(gen), people: [] }));
rows.forEach(row => {
  let x = 0;
  row.units.forEach((unit, ui) => {
    unit.forEach((id, i) => {
      const p = people[id];
      p.cx = x + p.w / 2;
      p.left = x;
      row.people.push(p);
      x += p.w;
      if (i < unit.length - 1) x += PERSON_GAP;
    });
    if (ui < row.units.length - 1) x += FAMILY_GAP;
  });
  row.width = x;
  const above = Math.max(...row.people.map(p => p.nameH + PAD + p.r));
  const below = Math.max(...row.people.map(p => p.r + PAD + p.relH));
  row.above = above;
  row.below = below;
  row.height = above + below;
});

const families = G.families.filter(f => people[f.a] && (f.kids || []).some(k => people[k])).map(f => {
  const parents = [f.a, f.b].filter(id => id && people[id]);
  const kids = (f.kids || []).filter(id => people[id]);
  return { parents, kids };
}).filter(f => f.kids.length);

const maxTracks = Math.max(...rows.slice(0, -1).map((row, i) => {
  const childGen = rows[i + 1].gen;
  return families.filter(f => genOf[f.parents[0]] === row.gen && f.kids.some(k => genOf[k] === childGen)).length;
}), 1);
const TRACK = 14;
const GUTTER = 24 + maxTracks * TRACK;

const MARGIN = 0.75 * 72;
const TITLE_H = 100;
const maxRowW = Math.max(...rows.map(r => r.width));
const PAGE_W = maxRowW + MARGIN * 2;
const PAGE_H = MARGIN * 2 + TITLE_H + rows.reduce((s, r) => s + r.height, 0) + GUTTER * (rows.length - 1);

let top = PAGE_H - MARGIN - TITLE_H;
rows.forEach((row, i) => {
  const shift = MARGIN + (maxRowW - row.width) / 2;
  row.people.forEach(p => { p.cx += shift; p.left += shift; });
  row.cy = top - row.above;
  row.namePeak = Math.max(...row.people.map(p => row.cy + p.r + PAD + p.nameH));
  row.relFloor = Math.min(...row.people.map(p => row.cy - p.r - PAD - p.relH));
  row.people.forEach(p => {
    p.nameTop = row.cy + p.r + PAD + p.nameH;
    p.nameBottom = row.cy + p.r + PAD;
    p.relTop = row.cy - p.r - PAD;
    p.relBottom = row.cy - p.r - PAD - p.relH;
  });
  if (i < rows.length - 1) {
    const next = rows[i + 1];
    const tracks = families.filter(f => genOf[f.parents[0]] === row.gen && f.kids.some(k => genOf[k] === next.gen));
    tracks.sort((a, b) => {
      const ax = a.parents.reduce((s, id) => s + people[id].cx, 0) / a.parents.length;
      const bx = b.parents.reduce((s, id) => s + people[id].cx, 0) / b.parents.length;
      return ax - bx;
    });
    tracks.forEach((f, t) => { f.busY = row.relFloor - 18 - t * TRACK; });
    top = row.relFloor - GUTTER;
  }
});

const cmds = [];
const segments = [];
function fill(c) { cmds.push(`${c.map(v => n(v)).join(' ')} rg`); }
function stroke(c) { cmds.push(`${c.map(v => n(v)).join(' ')} RG`); }
function n(v) { return (Math.round(v * 100) / 100).toString(); }
function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
function rect(x, y, w, h) { cmds.push(`${n(x)} ${n(y)} ${n(w)} ${n(h)} re f`); }
function circle(cx, cy, r) {
  const k = 0.5522847498;
  cmds.push(`${n(cx - r)} ${n(cy)} m`);
  cmds.push(`${n(cx - r)} ${n(cy + k * r)} ${n(cx - k * r)} ${n(cy + r)} ${n(cx)} ${n(cy + r)} c`);
  cmds.push(`${n(cx + k * r)} ${n(cy + r)} ${n(cx + r)} ${n(cy + k * r)} ${n(cx + r)} ${n(cy)} c`);
  cmds.push(`${n(cx + r)} ${n(cy - k * r)} ${n(cx + k * r)} ${n(cy - r)} ${n(cx)} ${n(cy - r)} c`);
  cmds.push(`${n(cx - k * r)} ${n(cy - r)} ${n(cx - r)} ${n(cy - k * r)} ${n(cx - r)} ${n(cy)} c f`);
}
function textAt(font, pt, x, y, s, center) {
  const dx = center ? -textW(s, pt) / 2 : 0;
  cmds.push('BT');
  cmds.push(`/${font} ${n(pt)} Tf`);
  cmds.push(`${n(x + dx)} ${n(y)} Td`);
  cmds.push(`(${esc(s)}) Tj`);
  cmds.push('ET');
}
function hSeg(x1, x2, y, w) {
  if (Math.abs(x2 - x1) < 0.4) return;
  cmds.push(`${n(w)} w ${n(x1)} ${n(y)} m ${n(x2)} ${n(y)} l S`);
  segments.push({ x1: Math.min(x1, x2), y1: y - w / 2, x2: Math.max(x1, x2), y2: y + w / 2 });
}
function vSeg(x, y1, y2, w) {
  if (Math.abs(y2 - y1) < 0.4) return;
  cmds.push(`${n(w)} w ${n(x)} ${n(y1)} m ${n(x)} ${n(y2)} l S`);
  segments.push({ x1: x - w / 2, y1: Math.min(y1, y2), x2: x + w / 2, y2: Math.max(y1, y2) });
}

const textBoxes = [];
function addTextBox(cx, baseline, pt, s) {
  const w = textW(s, pt);
  textBoxes.push({ x1: cx - w / 2 - 1, y1: baseline - pt * 0.25, x2: cx + w / 2 + 1, y2: baseline + pt * 0.85 });
}

fill(BG);
rect(0, 0, PAGE_W, PAGE_H);
fill(INK);
textAt('F2', 48, MARGIN, PAGE_H - MARGIN - 46, 'The Hoffman & Reeves Family', false);
addTextBox(MARGIN + textW('The Hoffman & Reeves Family', 48) / 2, PAGE_H - MARGIN - 46, 48, 'The Hoffman & Reeves Family');
fill(MUTED);
const widthIn = PAGE_W / 72;
const heightIn = PAGE_H / 72;
const sizeLine = `${ids.length} people  ·  ${heightIn.toFixed(1)} in high  ·  ${widthIn.toFixed(1)} in wide  ·  names ${NAME_PT} pt`;
textAt('F1', CAPTION_PT, MARGIN, PAGE_H - MARGIN - 78, sizeLine, false);

stroke(LINE);
families.forEach(f => {
  if (f.busY == null) return;
  const pcs = f.parents.map(id => people[id]);
  const px = pcs.reduce((s, p) => s + p.cx, 0) / pcs.length;
  const parentBottom = Math.min(...pcs.map(p => p.relBottom));
  vSeg(px, parentBottom - 8, f.busY, 3.5);
  const xs = f.kids.map(id => people[id].cx);
  const lo = Math.min(px, ...xs);
  const hi = Math.max(px, ...xs);
  hSeg(lo, hi, f.busY, 3.5);
  f.kids.forEach(id => {
    const child = people[id];
    vSeg(child.cx, f.busY, child.nameTop + 10, 3.5);
  });
});
rows.forEach(row => {
  row.units.forEach(unit => {
    for (let i = 0; i < unit.length - 1; i++) {
      const a = people[unit[i]];
      const b = people[unit[i + 1]];
      if (!(G.spouses[a.id] || []).includes(b.id)) continue;
      hSeg(a.cx + a.r, b.cx - b.r, row.cy, 4);
    }
  });
});

rows.forEach(row => {
  row.people.forEach(p => {
    const col = BRANCH[side.people[p.id].branch] || [0.36, 0.38, 0.41];
    fill(col);
    circle(p.cx, row.cy, p.r);
    fill([1, 1, 1]);
    const ini = side.people[p.id].initials || '';
    const iniPt = Math.max(20, p.r * 0.38);
    textAt('F2', iniPt, p.cx, row.cy - iniPt * 0.35, ini, true);
    fill(INK);
    p.nameLines.forEach((line, i) => {
      const baseline = p.nameBottom + (p.nameLines.length - 1 - i) * lineH(NAME_PT) + 4;
      textAt('F2', NAME_PT, p.cx, baseline, line, true);
      addTextBox(p.cx, baseline, NAME_PT, line);
    });
    fill(MUTED);
    p.relLines.forEach((line, i) => {
      const baseline = p.relTop - REL_PT - i * lineH(REL_PT);
      textAt('F1', REL_PT, p.cx, baseline, line, true);
      addTextBox(p.cx, baseline, REL_PT, line);
    });
  });
});

let hits = 0;
segments.forEach(s => {
  textBoxes.forEach(t => {
    if (s.x2 > t.x1 && s.x1 < t.x2 && s.y2 > t.y1 && s.y1 < t.y2) hits++;
  });
});
console.log('line/text overlaps', hits);

const stream = cmds.join('\n');
const objects = [];
function add(body) { objects.push(body); return objects.length; }
const font1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
const font2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
const content = add(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`);
const page = add(`<< /Type /Page /Parent PAGES 0 R /MediaBox [0 0 ${n(PAGE_W)} ${n(PAGE_H)}] /Contents ${content} 0 R /Resources << /Font << /F1 ${font1} 0 R /F2 ${font2} 0 R >> >> >>`);
const pagesId = add(`<< /Type /Pages /Count 1 /Kids [${page} 0 R] >>`);
const catalog = add(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);
let pdf = '%PDF-1.6\n';
const offsets = [0];
objects.forEach((body, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${body.replace('Parent PAGES 0 R', `Parent ${pagesId} 0 R`)}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
offsets.slice(1).forEach(o => { pdf += `${String(o).padStart(10, '0')} 00000 n \n`; });
pdf += `trailer << /Size ${objects.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

const outDir = __dirname;
fs.writeFileSync(path.join(outDir, 'honey-poster.pdf'), pdf);

function svgEsc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
const svgY = y => PAGE_H - y;
const svg = [];
svg.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${n(PAGE_W)}pt" height="${n(PAGE_H)}pt" viewBox="0 0 ${n(PAGE_W)} ${n(PAGE_H)}">`);
svg.push(`<rect width="100%" height="100%" fill="#ffffff"/>`);
svg.push(`<text x="${n(MARGIN)}" y="${n(svgY(PAGE_H - MARGIN - 46))}" font-family="Helvetica, sans-serif" font-size="48" font-weight="700" fill="#17191e">The Hoffman &amp; Reeves Family</text>`);
families.forEach(f => {
  if (f.busY == null) return;
  const pcs = f.parents.map(id => people[id]);
  const px = pcs.reduce((s, p) => s + p.cx, 0) / pcs.length;
  const parentBottom = Math.min(...pcs.map(p => p.relBottom));
  const xs = f.kids.map(id => people[id].cx);
  const lo = Math.min(px, ...xs);
  const hi = Math.max(px, ...xs);
  const d = [`M ${n(px)} ${n(svgY(parentBottom - 8))} V ${n(svgY(f.busY))}`, `M ${n(lo)} ${n(svgY(f.busY))} H ${n(hi)}`];
  f.kids.forEach(id => d.push(`M ${n(people[id].cx)} ${n(svgY(f.busY))} V ${n(svgY(people[id].nameTop + 10))}`));
  svg.push(`<path d="${d.join(' ')}" fill="none" stroke="#2e2a26" stroke-width="3.5"/>`);
});
rows.forEach(row => {
  row.units.forEach(unit => {
    for (let i = 0; i < unit.length - 1; i++) {
      const a = people[unit[i]], b = people[unit[i + 1]];
      if (!(G.spouses[a.id] || []).includes(b.id)) continue;
      svg.push(`<path d="M ${n(a.cx + a.r)} ${n(svgY(row.cy))} H ${n(b.cx - b.r)}" fill="none" stroke="#2e2a26" stroke-width="4"/>`);
    }
  });
  row.people.forEach(p => {
    const col = BRANCH[side.people[p.id].branch] || [0.36, 0.38, 0.41];
    const hex = '#' + col.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
    svg.push(`<circle cx="${n(p.cx)}" cy="${n(svgY(row.cy))}" r="${n(p.r)}" fill="${hex}"/>`);
    svg.push(`<text x="${n(p.cx)}" y="${n(svgY(row.cy) + 8)}" text-anchor="middle" font-family="Helvetica, sans-serif" font-size="${n(Math.max(20, p.r * 0.38))}" font-weight="700" fill="#fff">${svgEsc(side.people[p.id].initials || '')}</text>`);
    p.nameLines.forEach((line, i) => {
      const baseline = p.nameBottom + (p.nameLines.length - 1 - i) * lineH(NAME_PT) + 4;
      svg.push(`<text x="${n(p.cx)}" y="${n(svgY(baseline))}" text-anchor="middle" font-family="Helvetica, sans-serif" font-size="${NAME_PT}" font-weight="700" fill="#17191e">${svgEsc(line)}</text>`);
    });
    p.relLines.forEach((line, i) => {
      const baseline = p.relTop - REL_PT - i * lineH(REL_PT);
      svg.push(`<text x="${n(p.cx)}" y="${n(svgY(baseline))}" text-anchor="middle" font-family="Helvetica, sans-serif" font-size="${REL_PT}" fill="#292c33">${svgEsc(line)}</text>`);
    });
  });
});
svg.push('</svg>');
fs.writeFileSync('/tmp/honey-poster.svg', svg.join('\n'));

const cropIds = ['harold_k', 'sayde_k', 'florence_r', 'edward_k', 'charles_r', 'minnie_c', 'william_r', 'eleanor', 'murray', 'norma_r'];
const crop = {};
cropIds.forEach(id => { if (people[id]) crop[id] = { x: people[id].cx, y: PAGE_H - people[people[id].id ? id : id].nameTop }; });
rows.forEach(row => {
  if (!row.people.some(p => p.id === 'charles_r' || p.id === 'harold_k')) return;
  crop.row = {
    x1: Math.min(...row.people.filter(p => ['kapstein', 'reeves', 'cohens'].includes(side.people[p.id].branch) || p.id === 'minnie_c').map(p => p.left)) - 20,
    x2: Math.max(...row.people.filter(p => p.id === 'charles_r' || p.id === 'minnie_c' || side.people[p.id].branch === 'kapstein').map(p => p.left + p.w)) + 40,
    y1: PAGE_H - row.namePeak - 30,
    y2: PAGE_H - row.relFloor + 30,
  };
});
const meta = {
  people: ids.length,
  namePt: NAME_PT,
  relPt: REL_PT,
  smallestPt: CAPTION_PT,
  widthIn: Math.round(widthIn * 10) / 10,
  heightIn: Math.round(heightIn * 10) / 10,
  widthFeet: `${Math.floor(widthIn / 12)} ft ${(widthIn % 12).toFixed(1)} in`,
  heightFeet: `${Math.floor(heightIn / 12)} ft ${(heightIn % 12).toFixed(1)} in`,
  mediaBox: [Math.round(PAGE_W * 100) / 100, Math.round(PAGE_H * 100) / 100],
  overlaps: hits,
  relativeOnly: relatives.map(id => side.people[id].name),
  sample: ['eleanor', 'murray', 'mother', 'max', 'herschel_h', 'rose_t', 'charles_r', 'minnie_c', 'william_r', 'e_reeves', 'bradley', 'eric_h'].map(id => [side.people[id].name, labels[id]]),
  crop,
  page: { w: PAGE_W, h: PAGE_H },
};
fs.writeFileSync('/tmp/honey-poster-meta.json', JSON.stringify(meta, null, 2));
console.log(JSON.stringify({ ...meta, crop: undefined, sample: meta.sample }, null, 2));
