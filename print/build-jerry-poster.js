/* Jerry poster: Gerald Greenwald's side, same panel format as Honey.
   One PDF point is 1/72 inch. No UserUnit.
   Run: node print/build-jerry-poster.js
*/
const fs = require('fs');
const path = require('path');
const { PEOPLE, COUPLES } = require('../data.js');
const F = require('../family.js');

const side = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
const L = F.layout(side.people, side.couples, { slot: 160, row: 240, gap: 34, root: 'gerald' });
const G = F.buildGraph(side.people, side.couples);
const ids = Object.keys(side.people).filter(id => L.pos[id]);

// Distinct hues so neighboring branches do not read as one family.
// White initials need a mid-to-dark swatch. Lines use a darker shade of the same hue.
const BRANCH = {
  hoffman: [0.855, 0.396, 0.000],
  reeves: [0.102, 0.404, 0.710],
  kapstein: [0.416, 0.165, 0.576],
  cohens: [0.102, 0.541, 0.278],
  tolarsky: [0.769, 0.133, 0.153],
  bloom: [0.000, 0.478, 0.518],
  eisenberg: [0.545, 0.420, 0.039],
  gerstein: [0.478, 0.298, 0.133],
  greenwald: [0.063, 0.345, 0.208],
  gerald: [0.063, 0.345, 0.208],
  center: [0.063, 0.345, 0.208],
  weinhaus: [0.275, 0.435, 0.710],
};
const BRANCH_LABEL = {
  hoffman: 'Hoffman', reeves: 'Reeves', kapstein: 'Kapstein', cohens: 'Cahners',
  tolarsky: 'Tokarsky', bloom: 'Bloom', eisenberg: 'Eisenberg', gerstein: 'Gerstein',
  greenwald: 'Greenwald', gerald: 'Greenwald', center: 'Greenwald', weinhaus: 'Weinhaus',
};
const GRAY = [0.431, 0.451, 0.478];
const BG = [1, 1, 1];
const INK = [0.09, 0.10, 0.12];
const MUTED = [0.16, 0.17, 0.20];
const NAME_PT = 28;
const REL_PT = 28;
const CAPTION_PT = 18;
const KEY_PT = 26;
const PERSON_GAP = 14;
const NODE = 112;
const PAD = 10;
const STROKE = 3.75;
const MARGIN = 0.5 * 72;
const COUPLE_LEFT = 'gerrie';
const COUPLE_RIGHT = 'gerald';
const HIGHLIGHT = [0.690, 0.090, 0.320];
const HIGHLIGHT_RING = [0.910, 0.620, 0.720];
const R = id => (id === COUPLE_LEFT || id === COUPLE_RIGHT ? 84 : 56);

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
function kinByMarriage(term, gender) {
  if (term.startsWith('half ')) return 'half ' + kinByMarriage(term.slice(5), gender);
  if (term === 'father' || term === 'mother') return pick(gender, 'stepfather', 'stepmother', 'stepparent');
  if (term === 'son' || term === 'daughter') return pick(gender, 'son-in-law', 'daughter-in-law', 'child-in-law');
  if (term === 'brother' || term === 'sister') return pick(gender, 'brother-in-law', 'sister-in-law', 'sibling-in-law');
  if (/niece|nephew/.test(term)) {
    const flipped = gender === 'M' ? term.replace(/niece/g, 'nephew') : gender === 'F' ? term.replace(/nephew/g, 'niece') : term;
    return flipped + ' by marriage';
  }
  if (/cousin/.test(term)) return term + ' by marriage';
  return 'relative by marriage';
}
function isDescendantOf(id, root) {
  const seen = new Set();
  const stack = [root];
  while (stack.length) {
    const x = stack.pop();
    if (!x || seen.has(x)) continue;
    seen.add(x);
    (G.children[x] || []).forEach(c => stack.push(c));
  }
  return seen.has(id);
}
function stripInLaw(term) {
  return String(term).replace(/-in-law/gi, '').replace(/\bin-law\b/gi, '').replace(/\s+by marriage/gi, '').replace(/\s+/g, ' ').trim();
}
function jerryLabel(id) {
  if (id === 'gerald' || id === 'gerrie') return '';
  const gigiBlood = F.bloodRelation(G, side.people, 'gerrie', id);
  if (gigiBlood && !isDescendantOf(id, 'gerald') && !isDescendantOf(id, 'gerrie')) {
    return cap(stripInLaw(gigiBlood.term));
  }
  const direct = F.relLabel(G, side.people, 'gerald', id);
  if (direct && direct !== 'YOU' && direct !== 'not linked' && direct !== 'relative by marriage' && direct !== 'related by marriage') {
    if (direct.includes("'s ")) return cap(direct.split("'s ")[0] + ' by marriage');
    return cap(direct);
  }
  for (const s of (G.spouses[id] || [])) {
    const term = F.relLabel(G, side.people, 'gerald', s);
    if (term && term !== 'YOU' && term !== 'not linked' && term !== 'relative by marriage' && term !== 'related by marriage' && !term.includes("'s ")) {
      return cap(kinByMarriage(term, side.people[id].gender));
    }
  }
  for (const child of (G.children[id] || [])) {
    const term = F.relLabel(G, side.people, 'gerald', child);
    if (term === 'father-in-law' || term === 'mother-in-law') {
      return cap(pick(side.people[id].gender, 'grandfather-in-law', 'grandmother-in-law', 'grandparent-in-law'));
    }
  }
  return 'Relative';
}

const labels = {};
ids.forEach(id => { labels[id] = jerryLabel(id); });
const relatives = ids.filter(id => labels[id] === 'Relative' || /relative by marriage/i.test(labels[id]));
if (relatives.length) console.log('RELATIVE', relatives.map(id => side.people[id].name + ' => ' + labels[id]).join(' | '));
const genderBugs = ids.filter(id => {
  const label = labels[id];
  const g = side.people[id].gender;
  if (!label || (g !== 'M' && g !== 'F')) return false;
  const hasM = /(father|grandfather|son|grandson|brother|uncle|nephew|husband)/i.test(label);
  const hasF = /(mother|grandmother|daughter|granddaughter|sister|aunt|niece|wife)/i.test(label);
  return (g === 'F' && hasM && !hasF) || (g === 'M' && hasF && !hasM);
});
if (genderBugs.length) console.log('GENDER', genderBugs.map(id => side.people[id].name + ' ' + side.people[id].gender + ' => ' + labels[id]).join(' | '));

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
  if (best.length === 1 && textW(s, NAME_PT) > 240) {
    const mid = Math.ceil(s.length / 2);
    best = [s.slice(0, mid), s.slice(mid)];
  }
  return best;
}
function lineH(pt) { return pt + 6; }
function darker(rgb) { return rgb.map(v => Math.max(0, v * 0.78)); }
function hex(rgb) { return '#' + rgb.map(v => Math.round(Math.min(1, v) * 255).toString(16).padStart(2, '0')).join(''); }

const genOf = {};
ids.forEach(id => { genOf[id] = L.pos[id].gen; });
const genKeys = [...new Set(ids.map(id => genOf[id]))].sort((a, b) => b - a);

const people = {};
ids.forEach(id => {
  const nameLines = wrapBalanced(side.people[id].name);
  const relLines = labels[id] ? wrapBalanced(labels[id]) : [];
  const r = R(id);
  const nameW = Math.max(...nameLines.map(l => textW(l, NAME_PT)));
  const relW = relLines.length ? Math.max(...relLines.map(l => textW(l, REL_PT))) : 0;
  people[id] = {
    id, r, nameLines, relLines, nameW, relW,
    nameH: nameLines.length * lineH(NAME_PT),
    relH: relLines.length * lineH(REL_PT),
    w: Math.max(r * 2, nameW, relW),
  };
});

const rawFamilies = G.families.filter(f => people[f.a] && (f.kids || []).some(k => people[k])).map(f => ({
  parents: [f.a, f.b].filter(id => id && people[id]),
  kids: (f.kids || []).filter(id => people[id]),
}));

const birthFam = {};
rawFamilies.forEach(fam => fam.kids.forEach(k => { if (!birthFam[k]) birthFam[k] = fam; }));
const branchMemo = {};
function displayBranch(id, stack) {
  if (id in branchMemo) return branchMemo[id];
  const seen = stack || new Set();
  if (seen.has(id)) return side.people[id].branch;
  seen.add(id);
  const own = side.people[id].branch;
  const fam = birthFam[id];
  let result;
  if (fam) {
    const parentBranches = fam.parents.map(p => displayBranch(p, seen)).filter(Boolean);
    const kidBranches = rawFamilies.filter(f => f.parents.includes(id)).flatMap(f => f.kids).map(k => side.people[k].branch);
    const spouseBranches = (G.spouses[id] || []).map(s => side.people[s] && side.people[s].branch).filter(Boolean);
    if (parentBranches.includes(own)) result = own;
    else if (own && kidBranches.includes(own) && !spouseBranches.includes(own)) result = own;
    else {
      const counts = {};
      fam.kids.forEach(k => {
        const b = side.people[k].branch;
        if (parentBranches.includes(b)) counts[b] = (counts[b] || 0) + 1;
      });
      const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
      result = (best && best[0]) || parentBranches[0] || own;
    }
  } else {
    const spouses = (G.spouses[id] || []).filter(s => side.people[s]);
    const spouseBranches = spouses.map(s => side.people[s].branch);
    const marriedIntoBlood = spouses.some(s => birthFam[s]);
    if (own && spouseBranches.length && !spouseBranches.includes(own)) result = own;
    else if (own && !marriedIntoBlood) result = own;
    else result = null;
  }
  branchMemo[id] = result;
  return result;
}
const grayPeople = [];
const recolored = [];
ids.forEach(id => {
  const shown = displayBranch(id);
  const own = side.people[id].branch;
  if (!shown) {
    const spouses = (G.spouses[id] || []).filter(s => side.people[s]).map(s => side.people[s].name);
    grayPeople.push({ id, name: side.people[id].name, spouses });
  } else if (shown !== own) {
    recolored.push({ name: side.people[id].name, from: own, to: shown });
  }
});
console.log('GRAY', grayPeople.map(p => p.name + ' (married ' + (p.spouses.join(' & ') || 'in') + '; birth family not recorded)').join('\n'));
console.log('RECOLORED', recolored.map(p => p.name + ' ' + p.from + ' -> ' + p.to).join(' | '));

function sameGenMates(id) {
  return (G.spouses[id] || []).filter(s => people[s] && genOf[s] === genOf[id]);
}
function byX(a, b) { return L.pos[a].x - L.pos[b].x; }

function packVariable(desiredReal, widths, gapsAfter) {
  const inflated = widths.map((w, i) => w + (gapsAfter[i] || 0));
  const desiredInf = desiredReal.map((d, i) => d + (gapsAfter[i] || 0) / 2);
  const centers = F.packBlocks(desiredInf, inflated, 0);
  return centers.map((c, i) => c - (gapsAfter[i] || 0) / 2);
}

function countBusCrossings() {
  const fams = rawFamilies.map(fam => {
    const parents = fam.parents.filter(id => people[id] && people[id].cx != null);
    const kids = fam.kids.filter(id => people[id] && people[id].cx != null);
    if (!parents.length || !kids.length) return null;
    const pc = parents.reduce((s, id) => s + people[id].cx, 0) / parents.length;
    const xs = kids.map(id => people[id].cx);
    return { gen: genOf[parents[0]], lo: Math.min(pc, ...xs), hi: Math.max(pc, ...xs), xs: [pc, ...xs] };
  }).filter(Boolean);
  let n = 0;
  for (let i = 0; i < fams.length; i++) {
    for (let j = 0; j < fams.length; j++) {
      if (i === j || fams[i].gen !== fams[j].gen) continue;
      fams[j].xs.forEach(x => {
        if (x > fams[i].lo + 1 && x < fams[i].hi - 1) n++;
      });
    }
  }
  return n;
}
function layoutTree(familyGap) {
  const bloodHome = {};
  rawFamilies.forEach(fam => fam.kids.forEach(k => { if (people[k]) bloodHome[k] = fam; }));
  const assigned = new Set();
  const units = [];
  rawFamilies.forEach(fam => {
    const clusters = [];
    fam.kids.slice().sort(byX).forEach(kid => {
      if (assigned.has(kid)) return;
      const external = sameGenMates(kid).filter(m => !bloodHome[m] && !assigned.has(m));
      const leftM = external.filter(m => L.pos[m].x < L.pos[kid].x).sort(byX);
      const rightM = external.filter(m => L.pos[m].x >= L.pos[kid].x).sort(byX);
      const cluster = [...leftM, kid, ...rightM];
      cluster.forEach(id => assigned.add(id));
      clusters.push(cluster);
    });
    if (!clusters.length) return;
    const members = clusters.flat();
    units.push({ clusters, members, fam, gen: genOf[members[0]] });
  });
  ids.filter(id => !assigned.has(id)).sort(byX).forEach(id => {
    if (assigned.has(id)) return;
    const mates = sameGenMates(id).filter(s => !assigned.has(s)).sort(byX);
    const members = [...mates.filter(m => L.pos[m].x < L.pos[id].x), id, ...mates.filter(m => L.pos[m].x >= L.pos[id].x)];
    members.forEach(m => assigned.add(m));
    units.push({ clusters: [members], members, fam: null, gen: genOf[id] });
  });

  const byGen = {};
  units.forEach(u => { (byGen[u.gen] = byGen[u.gen] || []).push(u); });
  function glueBridges(list) {
    const arr = list.slice().sort((a, b) => Math.min(...a.members.map(id => L.pos[id].x)) - Math.min(...b.members.map(id => L.pos[id].x)));
    const unitOf = {};
    arr.forEach(u => u.members.forEach(id => { unitOf[id] = u; }));
    const pairs = [];
    const seen = new Set();
    arr.forEach(u => u.members.forEach(id => {
      (G.spouses[id] || []).forEach(m => {
        const v = unitOf[m];
        if (!v || v === u) return;
        const key = [id, m].sort().join('|');
        if (seen.has(key)) return;
        seen.add(key);
        const leftUnit = L.pos[id].x <= L.pos[m].x ? unitOf[id] : v;
        const rightUnit = leftUnit === unitOf[id] ? v : unitOf[id];
        pairs.push([leftUnit, rightUnit]);
      });
    }));
    pairs.forEach(([leftUnit, rightUnit]) => {
      const out = [];
      let placed = false;
      arr.forEach(x => {
        if (x === leftUnit || x === rightUnit) {
          if (!placed) { out.push(leftUnit, rightUnit); placed = true; }
          return;
        }
        out.push(x);
      });
      arr.length = 0;
      out.forEach(x => arr.push(x));
    });
    return arr;
  }
  function orientList(list) {
    list.forEach((u, i) => {
      const prev = new Set((list[i - 1] || { members: [] }).members);
      const next = new Set((list[i + 1] || { members: [] }).members);
      const left = [], mid = [], right = [];
      u.clusters.forEach(c => {
        const toward = side => c.filter(id => (G.spouses[id] || []).some(m => side.has(m)));
        const bridgeL = toward(prev);
        const bridgeR = toward(next);
        if (bridgeL.length) {
          const rest = c.filter(id => !bridgeL.includes(id));
          left.push([...bridgeL, ...rest]);
        } else if (bridgeR.length) {
          const rest = c.filter(id => !bridgeR.includes(id));
          right.push([...rest, ...bridgeR]);
        } else mid.push(c);
      });
      u.clusters = [...left, ...mid, ...right];
      u.members = u.clusters.flat();
    });
  }
  Object.keys(byGen).forEach(gen => {
    byGen[gen] = glueBridges(byGen[gen]);
    orientList(byGen[gen]);
  });

  function unitWidth(u) {
    return u.members.reduce((s, id) => s + people[id].w, 0) + PERSON_GAP * (u.members.length - 1);
  }
  function facing(a, b) {
    if (!a || !b || !a.members.length || !b.members.length) return false;
    return (G.spouses[a.members[a.members.length - 1]] || []).includes(b.members[0]);
  }
  function personalDesired(id) {
    const kids = rawFamilies.filter(f => f.parents.includes(id)).flatMap(f => f.kids);
    const xs = kids.map(k => people[k].cx).filter(v => v != null);
    if (!xs.length) return null;
    return xs.reduce((s, v) => s + v, 0) / xs.length;
  }
  function minLayout(u) {
    return Math.min(...u.members.map(id => L.pos[id].x));
  }
  function unitDesired(u) {
    if (u.fam) {
      const ps = u.fam.parents.map(id => people[id] && people[id].cx).filter(v => v != null);
      if (ps.length) return ps.reduce((s, v) => s + v, 0) / ps.length;
    }
    return 0;
  }
  function lockChains(list, desired, widths, gaps, face) {
    let i = 0;
    while (i < list.length) {
      let j = i;
      while (j < list.length - 1 && face[j]) j++;
      if (j === i + 1) {
        // Keep each sibling group on its own parents. packBlocks enforces the minimum gap.
      } else if (j > i) {
        const mid = desired.slice(i, j + 1).reduce((s, d) => s + d, 0) / (j - i + 1);
        let chainW = 0;
        for (let k = i; k <= j; k++) chainW += widths[k] + (k < j ? gaps[k] : 0);
        let left = mid - chainW / 2;
        for (let k = i; k <= j; k++) {
          desired[k] = left + widths[k] / 2;
          left += widths[k] + (gaps[k] || 0);
        }
      }
      i = j + 1;
    }
  }

  function bridgePairs(list) {
    const unitOf = {};
    list.forEach(u => u.members.forEach(id => { unitOf[id] = u; }));
    const pairs = [];
    const seen = new Set();
    list.forEach(u => u.members.forEach(id => {
      (G.spouses[id] || []).forEach(m => {
        const v = unitOf[m];
        if (!v || v === u) return;
        const key = [id, m].sort().join('|');
        if (seen.has(key)) return;
        seen.add(key);
        pairs.push(L.pos[id].x <= L.pos[m].x ? [u, v, id, m] : [v, u, m, id]);
      });
    }));
    return pairs;
  }

  function parentTarget(id) {
    const fam = bloodHome[id];
    if (!fam) return null;
    const ps = fam.parents.map(p => people[p] && people[p].cx).filter(v => v != null);
    if (!ps.length) return null;
    return ps.reduce((s, v) => s + v, 0) / ps.length;
  }
  function orderMembers(u) {
    u.clusters.forEach(cluster => {
      cluster.sort((a, b) => {
        const pa = parentTarget(a);
        const pb = parentTarget(b);
        if (pa == null && pb == null) return 0;
        if (pa == null) return 1;
        if (pb == null) return -1;
        return pa - pb;
      });
    });
    u.clusters.sort((a, b) => Math.min(...a.map(id => L.pos[id].x)) - Math.min(...b.map(id => L.pos[id].x)));
    u.members = u.clusters.flat();
  }
  function shiftUnit(u, delta) {
    u.members.forEach(id => { people[id].left += delta; people[id].cx += delta; });
    u.cx = u.members.reduce((s, id) => s + people[id].cx, 0) / u.members.length;
  }
  function pin(u, id, edge) {
    const cluster = u.clusters.find(c => c.includes(id));
    if (!cluster) return;
    const rest = cluster.filter(x => x !== id);
    cluster.splice(0, cluster.length, ...(edge === 'right' ? [...rest, id] : [id, ...rest]));
    u.clusters = u.clusters.filter(c => c !== cluster);
    if (edge === 'right') u.clusters.push(cluster);
    else u.clusters.unshift(cluster);
    u.members = u.clusters.flat();
  }
  function glueFacing(list, desired) {
    const unitOf = {};
    list.forEach(u => u.members.forEach(id => { unitOf[id] = u; }));
    const seen = new Set();
    const pairs = [];
    list.forEach(u => u.members.forEach(id => {
      (G.spouses[id] || []).forEach(m => {
        const v = unitOf[m];
        if (!v || v === u) return;
        const key = [id, m].sort().join('|');
        if (seen.has(key)) return;
        seen.add(key);
        pairs.push([u, v]);
      });
    }));
    const arr = list.slice();
    const des = desired.slice();
    pairs.forEach(([a, b]) => {
      let ia = arr.indexOf(a);
      let ib = arr.indexOf(b);
      if (ia < 0 || ib < 0 || Math.abs(ia - ib) === 1) return;
      if (ia > ib) { const t = ia; ia = ib; ib = t; }
      const right = arr[ib];
      const dRight = des[ib];
      arr.splice(ib, 1);
      des.splice(ib, 1);
      arr.splice(ia + 1, 0, right);
      des.splice(ia + 1, 0, dRight);
    });
    return { list: arr, desired: des };
  }
  function pinBridges(list) {
    const unitOf = {};
    list.forEach(u => u.members.forEach(id => { unitOf[id] = u; }));
    const seen = new Set();
    list.forEach(u => u.members.forEach(id => {
      (G.spouses[id] || []).forEach(m => {
        const v = unitOf[m];
        if (!v || v === u) return;
        const key = [id, m].sort().join('|');
        if (seen.has(key)) return;
        seen.add(key);
        if (list.indexOf(u) <= list.indexOf(v)) { pin(u, id, 'right'); pin(v, m, 'left'); }
        else { pin(u, id, 'left'); pin(v, m, 'right'); }
      });
    }));
  }
  function placeUnits(list, desiredOf) {
    if (!list.length) return list;
    list.forEach(orderMembers);
    const desired = list.map(desiredOf);
    const order = list.map((u, i) => i).sort((a, b) => desired[a] - desired[b] || minLayout(list[a]) - minLayout(list[b]));
    let ordered = order.map(i => list[i]);
    const glued = glueFacing(ordered, order.map(i => desired[i]));
    ordered = glued.list;
    const des = glued.desired;
    ordered.forEach(orderMembers);
    pinBridges(ordered);
    const widths = ordered.map(unitWidth);
    const gaps = [];
    for (let i = 0; i < ordered.length - 1; i++) gaps.push(facing(ordered[i], ordered[i + 1]) ? PERSON_GAP : familyGap);
    const centers = packVariable(des, widths, gaps);
    ordered.forEach((u, i) => {
      let x = centers[i] - widths[i] / 2;
      u.members.forEach((id, k) => {
        people[id].left = x;
        people[id].cx = x + people[id].w / 2;
        people[id].unit = u;
        x += people[id].w + (k < u.members.length - 1 ? PERSON_GAP : 0);
      });
      u.cx = centers[i];
    });
    return ordered;
  }
  function parentCenter(u) {
    if (u.fam) {
      const ps = u.fam.parents.map(id => people[id] && people[id].cx).filter(v => v != null);
      if (ps.length) return ps.reduce((s, v) => s + v, 0) / ps.length;
    }
    const ds = u.members.map(parentTarget).filter(v => v != null);
    if (ds.length) return ds.reduce((s, v) => s + v, 0) / ds.length;
    return null;
  }
  function childCenter(u) {
    const xs = [];
    u.members.forEach(id => {
      rawFamilies.forEach(fam => {
        if (!fam.parents.includes(id)) return;
        fam.kids.forEach(k => { if (people[k] && people[k].cx != null) xs.push(people[k].cx); });
      });
    });
    if (!xs.length) return null;
    return xs.reduce((s, v) => s + v, 0) / xs.length;
  }
  function hinge() {
    const gen = genOf[COUPLE_LEFT];
    const list = byGen[gen];
    if (!list) return;
    const uL = list.find(u => u.members.includes(COUPLE_LEFT));
    const uR = list.find(u => u.members.includes(COUPLE_RIGHT));
    if (!uL || !uR) return;
    pin(uL, COUPLE_LEFT, 'right');
    pin(uR, COUPLE_RIGHT, 'left');
    const wL = unitWidth(uL);
    const wR = unitWidth(uR);
    const meet = ((parentCenter(uL) != null ? parentCenter(uL) : uL.cx) + (parentCenter(uR) != null ? parentCenter(uR) : uR.cx)) / 2;
    const wPersonL = people[COUPLE_LEFT].w;
    const wPersonR = people[COUPLE_RIGHT].w;
    const rightEdgeL = meet - PERSON_GAP / 2 - (wPersonR - wPersonL) / 2;
    shiftUnit(uL, (rightEdgeL - wL) - Math.min(...uL.members.map(id => people[id].left)));
    shiftUnit(uR, (rightEdgeL + PERSON_GAP) - Math.min(...uR.members.map(id => people[id].left)));
    const midL = uL.cx;
    const midR = uR.cx;
    list.forEach(u => {
      if (u === uL || u === uR) return;
      if (u.cx > Math.min(midL, midR) && u.cx < Math.max(midL, midR)) {
        const dest = u.cx < (midL + midR) / 2
          ? Math.min(...uL.members.map(id => people[id].left)) - unitWidth(u) - familyGap
          : Math.max(...uR.members.map(id => people[id].left + people[id].w)) + familyGap;
        shiftUnit(u, dest - Math.min(...u.members.map(id => people[id].left)));
      }
    });
    list.sort((a, b) => a.cx - b.cx);
    const iL = list.indexOf(uL);
    for (let i = iL - 1; i >= 0; i--) {
      const left = list[i];
      const right = list[i + 1];
      const gap = facing(left, right) ? PERSON_GAP : familyGap;
      const overlap = Math.max(...left.members.map(id => people[id].left + people[id].w)) + gap - Math.min(...right.members.map(id => people[id].left));
      if (overlap > 0.5) shiftUnit(left, -overlap);
    }
    for (let i = iL + 1; i < list.length; i++) {
      const left = list[i - 1];
      const right = list[i];
      const gap = facing(left, right) ? PERSON_GAP : familyGap;
      const overlap = Math.max(...left.members.map(id => people[id].left + people[id].w)) + gap - Math.min(...right.members.map(id => people[id].left));
      if (overlap > 0.5) shiftUnit(right, overlap);
    }
    byGen[gen] = list;
  }
  function desiredFor(u, gen, focusGen) {
    if (gen > focusGen) {
      const kids = childCenter(u);
      if (kids != null) return kids;
    }
    const parents = parentCenter(u);
    if (parents != null) return parents;
    const kids = childCenter(u);
    if (kids != null) return kids;
    return minLayout(u);
  }
  const focusGen = genOf[COUPLE_LEFT];
  function primaryParent(id) {
    const fam = bloodHome[id];
    if (!fam) return null;
    const parents = fam.parents.filter(p => people[p]);
    if (!parents.length) return null;
    const own = side.people[id].branch;
    return parents.find(p => side.people[p] && side.people[p].branch === own) || parents[0];
  }
  const kidsOf = {};
  ids.forEach(id => { kidsOf[id] = []; });
  ids.forEach(id => {
    const p = primaryParent(id);
    if (p && p !== id) kidsOf[p].push(id);
  });
  function leadsTo(id, target, seen = new Set()) {
    if (id === target) return true;
    if (seen.has(id)) return false;
    seen.add(id);
    return (kidsOf[id] || []).some(k => leadsTo(k, target, seen));
  }
  function orderedKids(id) {
    return kidsOf[id].slice().sort((a, b) => {
      const aL = leadsTo(a, COUPLE_LEFT);
      const bL = leadsTo(b, COUPLE_LEFT);
      if (aL !== bL) return aL ? 1 : -1;
      const aR = leadsTo(a, COUPLE_RIGHT);
      const bR = leadsTo(b, COUPLE_RIGHT);
      if (aR !== bR) return aR ? -1 : 1;
      return byX(a, b);
    });
  }
  function rootOf(id) {
    let cur = id;
    const seen = new Set();
    while (cur && primaryParent(cur) && !seen.has(cur)) {
      seen.add(cur);
      cur = primaryParent(cur);
    }
    return cur;
  }
  function measure(id, seen) {
    if (seen.has(id)) return people[id]._sub || people[id].w;
    seen.add(id);
    const mates = sameGenMates(id).filter(m => !primaryParent(m));
    const localW = [id, ...mates].reduce((s, m, i) => s + people[m].w + (i ? PERSON_GAP : 0), 0);
    let kidsW = 0;
    orderedKids(id).forEach((k, i) => { kidsW += measure(k, seen) + (i ? 56 : 0); });
    people[id]._sub = Math.max(localW, kidsW);
    people[id]._localW = localW;
    people[id]._kidsW = kidsW;
    people[id]._mates = mates;
    return people[id]._sub;
  }
  const placed = new Set();
  function place(id, left) {
    if (placed.has(id)) return;
    const mates = (people[id]._mates || []).slice().sort(byX);
    const local = [...mates.filter(m => L.pos[m].x < L.pos[id].x), id, ...mates.filter(m => L.pos[m].x >= L.pos[id].x)];
    let x = left + (people[id]._sub - people[id]._localW) / 2;
    local.forEach(m => {
      if (placed.has(m)) return;
      people[m].left = x;
      people[m].cx = x + people[m].w / 2;
      placed.add(m);
      x += people[m].w + PERSON_GAP;
    });
    placed.add(id);
    let kx = left + (people[id]._sub - people[id]._kidsW) / 2;
    orderedKids(id).forEach(k => {
      place(k, kx);
      kx += people[k]._sub + 56;
    });
  }
  const leftRoot = rootOf(COUPLE_LEFT);
  const rightRoot = rootOf(COUPLE_RIGHT);
  const realRoots = ids.filter(id => {
    if (primaryParent(id)) return false;
    if (!kidsOf[id].length && sameGenMates(id).some(m => primaryParent(m) || kidsOf[m].length)) return false;
    return true;
  }).sort(byX);
  const others = realRoots.filter(id => id !== leftRoot && id !== rightRoot);
  const sequence = [
    ...others.filter(id => L.pos[id].x <= L.pos[COUPLE_LEFT].x),
    leftRoot,
    rightRoot,
    ...others.filter(id => L.pos[id].x > L.pos[COUPLE_LEFT].x)
  ].filter((id, i, arr) => id && arr.indexOf(id) === i);
  const seenM = new Set();
  sequence.forEach(id => measure(id, seenM));
  let cursor = 0;
  sequence.forEach(id => {
    place(id, cursor);
    cursor += people[id]._sub + familyGap;
  });
  ids.filter(id => !placed.has(id)).sort(byX).forEach(id => {
    measure(id, seenM);
    place(id, cursor);
    cursor += (people[id]._sub || people[id].w) + familyGap;
  });
  function component(root) {
    const out = new Set();
    const stack = [root];
    while (stack.length) {
      const cur = stack.pop();
      if (!cur || out.has(cur)) continue;
      out.add(cur);
      (people[cur]._mates || []).forEach(m => out.add(m));
      orderedKids(cur).forEach(k => stack.push(k));
    }
    return out;
  }
  const leftIds = component(leftRoot);
  const rightIds = component(rightRoot);
  let pull = people[COUPLE_RIGHT].left - (people[COUPLE_LEFT].left + people[COUPLE_LEFT].w) - PERSON_GAP;
  genKeys.forEach(gen => {
    const ls = [...leftIds].filter(id => genOf[id] === gen && people[id].left != null);
    const rs = [...rightIds].filter(id => genOf[id] === gen && people[id].left != null);
    if (!ls.length || !rs.length) return;
    const leftMax = Math.max(...ls.map(id => people[id].left + people[id].w));
    const rightMin = Math.min(...rs.map(id => people[id].left));
    const gap = gen === focusGen ? PERSON_GAP : familyGap;
    pull = Math.min(pull, rightMin - leftMax - gap);
  });
  if (pull > 0) {
    rightIds.forEach(id => {
      if (people[id].left == null) return;
      people[id].left -= pull;
      people[id].cx -= pull;
    });
  }
  function natal(id) {
    const set = new Set([id]);
    (people[id]._mates || []).forEach(m => set.add(m));
    let cur = primaryParent(id);
    let child = id;
    const guard = new Set([id]);
    const addDown = p => {
      if (!p || set.has(p)) return;
      set.add(p);
      (people[p]._mates || []).forEach(m => set.add(m));
      orderedKids(p).forEach(addDown);
    };
    while (cur && !guard.has(cur)) {
      guard.add(cur);
      set.add(cur);
      (people[cur]._mates || []).forEach(m => set.add(m));
      orderedKids(cur).forEach(k => { if (k !== child) addDown(k); });
      child = cur;
      cur = primaryParent(cur);
    }
    return set;
  }
  function shiftSet(set, delta) {
    if (!delta) return;
    set.forEach(id => {
      if (!people[id] || people[id].left == null) return;
      people[id].left += delta;
      people[id].cx += delta;
    });
  }
  function joinPair(anchor, spouse) {
    if (!people[anchor] || !people[spouse] || people[anchor].left == null || people[spouse].left == null) return;
    const mates = (G.spouses[anchor] || []).filter(s => s !== spouse && people[s] && Math.abs(people[s].cx - people[anchor].cx) < 900);
    const spouseOnRight = !mates.some(s => people[s].cx > people[anchor].cx);
    const parent = primaryParent(spouse);
    const sibs0 = (parent ? kidsOf[parent] : [spouse]).filter(id => people[id] && people[id].left != null);
    if (sibs0.length > 1 && people[anchor].cx != null) {
      const order = spouseOnRight ? [spouse, ...sibs0.filter(id => id !== spouse)] : [...sibs0.filter(id => id !== spouse), spouse];
      const slots = sibs0.map(id => {
        const members = [id, ...(people[id]._mates || [])].filter(m => people[m] && people[m].left != null);
        const left = Math.min(...members.map(m => people[m].left));
        const right = Math.max(...members.map(m => people[m].left + people[m].w));
        return { id, left, width: right - left };
      });
      let x = Math.min(...slots.map(s => s.left));
      order.forEach(id => {
        const slot = slots.find(s => s.id === id);
        const tree = new Set();
        const add = p => {
          if (!p || tree.has(p)) return;
          tree.add(p);
          (people[p]._mates || []).forEach(m => tree.add(m));
          orderedKids(p).forEach(add);
        };
        add(id);
        shiftSet(tree, x - slot.left);
        x += slot.width + PERSON_GAP;
      });
    }
    const moving = natal(spouse);
    moving.delete(anchor);
    const gen = genOf[spouse];
    const sibs = [...moving].filter(id => genOf[id] === gen && people[id].left != null);
    if (!sibs.length) return;
    const span = Math.max(...sibs.map(id => people[id].left + people[id].w)) - Math.min(...sibs.map(id => people[id].left));
    const extra = span + familyGap;
    ids.forEach(id => {
      if (moving.has(id) || people[id].left == null) return;
      if (spouseOnRight && people[id].cx > people[anchor].cx) { people[id].left += extra; people[id].cx += extra; }
      if (!spouseOnRight && people[id].cx < people[anchor].cx) { people[id].left -= extra; people[id].cx -= extra; }
    });
    const destLeft = spouseOnRight
      ? people[anchor].left + people[anchor].w + PERSON_GAP
      : people[anchor].left - PERSON_GAP - span;
    shiftSet(moving, destLeft - Math.min(...sibs.map(id => people[id].left)));
  }
  const joined = new Set();
  ids.forEach(id => {
    (G.spouses[id] || []).forEach(m => {
      const key = [id, m].sort().join('|');
      if (joined.has(key) || !bloodHome[id] || !bloodHome[m]) return;
      joined.add(key);
      const fam = rawFamilies.find(f => f.parents.includes(id) && f.parents.includes(m));
      const child = fam && fam.kids.find(k => people[k]);
      const anchor = child ? primaryParent(child) : id;
      const spouse = anchor === id ? m : anchor === m ? id : null;
      if (!spouse || spouse === anchor) return;
      joinPair(anchor, spouse);
    });
  });
  for (let sweep = 0; sweep < 2; sweep++) ids.forEach(id => (G.spouses[id] || []).forEach(m => {
    if (people[id].cx == null || people[m].cx == null) return;
    const leftId = people[id].cx <= people[m].cx ? id : m;
    const rightId = leftId === id ? m : id;
    let park = people[leftId].left;
    ids.filter(p => genOf[p] === genOf[leftId] && people[p].cx > people[leftId].cx && people[p].cx < people[rightId].cx).forEach(p => {
      const tree = new Set();
      const add = q => {
        if (!q || tree.has(q)) return;
        tree.add(q);
        (people[q]._mates || []).forEach(x => tree.add(x));
        orderedKids(q).forEach(add);
      };
      add(p);
      tree.delete(leftId);
      tree.delete(rightId);
      let dest = park - PERSON_GAP - people[p].w;
      for (let guard = 0; guard < 12; guard++) {
        const hit = ids.some(q => {
          if (q === p || tree.has(q) || genOf[q] !== genOf[p]) return false;
          const mate = (G.spouses[q] || []).find(s => people[s] && genOf[s] === genOf[q] && people[s].cx > people[q].cx);
          if (!mate) return false;
          return dest + people[p].w > people[q].left && dest < people[mate].left + people[mate].w;
        });
        if (!hit) break;
        dest -= people[p].w + PERSON_GAP;
      }
      shiftSet(tree, dest - people[p].left);
      park = Math.min(park, people[p].left);
    });
  }));
  const tightened = new Set();
  if (false) ids.forEach(id => (G.spouses[id] || []).forEach(m => {
    const key = [id, m].sort().join('|');
    if (tightened.has(key) || people[id].cx == null || people[m].cx == null) return;
    tightened.add(key);
    const left = people[id].cx <= people[m].cx ? id : m;
    const right = left === id ? m : id;
    const blocked = ids.some(p => p !== left && p !== right && genOf[p] === genOf[left] && people[p].cx > people[left].cx && people[p].cx < people[right].cx);
    if (blocked) return;
    const gap = people[right].left - (people[left].left + people[left].w);
    const delta = gap - PERSON_GAP;
    if (delta > 1) {
      const tree = new Set();
      const add = q => {
        if (!q || tree.has(q) || q === left) return;
        tree.add(q);
        (people[q]._mates || []).forEach(x => tree.add(x));
        orderedKids(q).forEach(add);
      };
      add(right);
      tree.delete(left);
      shiftSet(tree, -delta);
    }
  }));
  if (false) for (let pass = 0; pass < 8; pass++) {
    genKeys.forEach(gen => {
      const row = ids.filter(id => genOf[id] === gen && people[id].left != null).sort((a, b) => people[a].left - people[b].left);
      for (let i = 1; i < row.length; i++) {
        const prev = people[row[i - 1]];
        const cur = people[row[i]];
        const gap = cur.left - (prev.left + prev.w);
        const minGap = (G.spouses[row[i - 1]] || []).includes(row[i]) ? PERSON_GAP : 18 * 72;
        const delta = gap - minGap;
        if (delta > 2) ids.forEach(id => {
          if (people[id].left != null && people[id].left >= cur.left - 0.1) {
            people[id].left -= delta;
            people[id].cx -= delta;
          }
        });
      }
    });
  }
  function swapAdjacent(u, i) {
    const tmp = u.members[i];
    u.members[i] = u.members[i + 1];
    u.members[i + 1] = tmp;
    u.clusters.forEach(c => {
      const ia = c.indexOf(u.members[i + 1]);
      const ib = c.indexOf(u.members[i]);
      if (ia >= 0 && ib >= 0) { const t = c[ia]; c[ia] = c[ib]; c[ib] = t; }
    });
    const left = Math.min(...u.members.map(id => people[id].left));
    let x = left;
    u.members.forEach((id, k) => {
      people[id].left = x;
      people[id].cx = x + people[id].w / 2;
      x += people[id].w + (k < u.members.length - 1 ? PERSON_GAP : 0);
    });
    u.cx = u.members.reduce((s, id) => s + people[id].cx, 0) / u.members.length;
  }
  const crossAtOpt = countBusCrossings();
  const couples = [];
  Object.values(byGen).forEach(list => list.forEach(u => {
    for (let i = 0; i < u.members.length - 1; i++) {
      if ((G.spouses[u.members[i]] || []).includes(u.members[i + 1])) couples.push([u, i]);
    }
  }));
  for (let guard = 0; guard < 0; guard++) {
    let improved = false;
    couples.forEach(([u, i]) => {
      const before = countBusCrossings();
      swapAdjacent(u, i);
      if (countBusCrossings() < before) improved = true;
      else swapAdjacent(u, i);
    });
    if (!improved) break;
  }
  console.log('CROSS after', countBusCrossings(), 'at-opt', crossAtOpt);
  const minLeft = Math.min(...ids.map(id => people[id].left));
  const maxRight = Math.max(...ids.map(id => people[id].left + people[id].w));
  return { width: maxRight - minLeft, units };
}

function layoutAt(familyGap) {
  ids.forEach(id => { delete people[id].cx; delete people[id].left; delete people[id].group; delete people[id].unit; });
  return layoutTree(familyGap);
}

let FAMILY_GAP = NODE * 1.5;
let laid = layoutAt(FAMILY_GAP);
if ((laid.width + 1.5 * 72) / 72 > 20 * 12) {
  FAMILY_GAP = NODE;
  laid = layoutAt(FAMILY_GAP);
}

const missing = ids.filter(id => people[id].cx == null);
if (missing.length) {
  console.error('unplaced', missing.join(', '));
  process.exit(1);
}

const rows = genKeys.map(gen => {
  const members = ids.filter(id => genOf[id] === gen);
  const above = Math.max(...members.map(id => people[id].nameH + PAD + people[id].r));
  const below = Math.max(...members.map(id => people[id].r + PAD + people[id].relH));
  return { gen, members, above, below, height: above + below, people: members.map(id => people[id]) };
});

const rowIndex = {};
rows.forEach((row, i) => { rowIndex[row.gen] = i; });

function familySpan(fam) {
  const xs = fam.kids.map(id => people[id].cx);
  if (fam.parents.length >= 2) {
    const pair = fam.parents.slice().sort((a, b) => people[a].cx - people[b].cx);
    xs.push(coupleDropX(people[pair[0]], people[pair[1]]).dropX);
  } else {
    const p = people[fam.parents[0]];
    xs.push(p.cx + Math.max(p.r, p.relW / 2) + 8);
  }
  return { lo: Math.min(...xs), hi: Math.max(...xs) };
}

const buses = [];
rows.forEach((row, i) => {
  if (i === rows.length - 1) return;
  const next = rows[i + 1].gen;
  const fams = rawFamilies.filter(f => f.parents.some(id => genOf[id] === row.gen) && f.kids.some(id => genOf[id] === next));
  const spans = fams.map(fam => ({ fam, ...familySpan(fam) }));
  spans.sort((a, b) => a.lo - b.lo);
  const tracks = [];
  spans.forEach(s => {
    let t = 0;
    while (tracks[t] && tracks[t].some(o => s.hi > o.lo + 2 && o.hi > s.lo + 2)) t++;
    if (!tracks[t]) tracks[t] = [];
    tracks[t].push(s);
    s.fam.track = t;
    s.fam.rowGen = row.gen;
  });
  row.tracks = Math.max(1, tracks.length);
  row.gutter = 40 + row.tracks * 18;
  spans.forEach(s => buses.push(s.fam));
});

// Inner padding around the artwork. The 0.5 in trim margin is applied when the
// artwork is placed on the three panels.
const TITLE_H = 168;
const minX = Math.min(...ids.map(id => people[id].left));
const maxX = Math.max(...ids.map(id => people[id].left + people[id].w));
ids.forEach(id => { people[id].cx += MARGIN - minX; people[id].left += MARGIN - minX; });
const PAGE_W = (maxX - minX) + MARGIN * 2;
const PAGE_H = MARGIN * 2 + TITLE_H + rows.reduce((s, r) => s + r.height, 0) + rows.slice(0, -1).reduce((s, r) => s + r.gutter, 0);

let cursor = PAGE_H - MARGIN - TITLE_H;
rows.forEach(row => {
  row.cy = cursor - row.above;
  row.people.forEach(p => {
    p.cy = row.cy;
    p.nameTop = row.cy + p.r + PAD + p.nameH;
    p.nameBottom = row.cy + p.r + PAD;
    p.relTop = row.cy - p.r - PAD;
    p.relBottom = row.cy - p.r - PAD - p.relH;
  });
  row.relFloor = Math.min(...row.people.map(p => p.relBottom));
  cursor = row.relFloor - (row.gutter || 0);
});
rawFamilies.forEach(fam => {
  if (fam.track == null) return;
  const row = rows[rowIndex[fam.rowGen]];
  fam.busY = row.relFloor - 18 - fam.track * 18;
});

const cmds = [];
const segs = [];
const anchors = [];
const textBoxes = [];
function n(v) { return (Math.round(v * 100) / 100).toString(); }
function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
function fill(c) { cmds.push(`${c.map(v => n(v)).join(' ')} rg`); }
function stroke(c) { cmds.push(`${c.map(v => n(v)).join(' ')} RG`); }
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
function addSeg(x1, y1, x2, y2, color, role) {
  const horiz = Math.abs(y1 - y2) < 0.01;
  if (horiz && Math.abs(x2 - x1) < 0.2) return;
  if (!horiz && Math.abs(y2 - y1) < 0.2) return;
  stroke(color);
  cmds.push(`${n(STROKE)} w ${n(x1)} ${n(y1)} m ${n(x2)} ${n(y2)} l S`);
  segs.push({
    h: horiz,
    x1: horiz ? Math.min(x1, x2) : x1,
    x2: horiz ? Math.max(x1, x2) : x1,
    y1: horiz ? y1 : Math.min(y1, y2),
    y2: horiz ? y1 : Math.max(y1, y2),
    color,
    role: role || 'line',
  });
}
function addTextBox(cx, baseline, pt, s) {
  const w = textW(s, pt);
  textBoxes.push({ x1: cx - w / 2 - 1, y1: baseline - pt * 0.28, x2: cx + w / 2 + 1, y2: baseline + pt * 0.92 });
}
function lineColor(parents, kids) {
  const branches = kids.map(id => displayBranch(id)).filter(Boolean);
  const score = id => branches.filter(b => b === displayBranch(id)).length * 10 + (birthFam[id] ? 2 : 0) + (displayBranch(id) ? 1 : 0);
  const ranked = parents.slice().sort((a, b) => score(b) - score(a) || String(a).localeCompare(String(b)));
  const id = ranked.find(p => displayBranch(p)) || ranked[0];
  const branch = displayBranch(id);
  return darker(BRANCH[branch] || GRAY);
}
function coupleDropX(left, right) {
  const x1 = left.cx + left.r;
  const x2 = right.cx - right.r;
  const gapLo = left.left + left.w;
  const gapHi = right.left;
  if (gapHi > gapLo + 1 && x2 > x1) {
    const lo = Math.max(gapLo, x1);
    const hi = Math.min(gapHi, x2);
    if (hi > lo + 0.4) return { x1, x2, dropX: (lo + hi) / 2 };
  }
  return { x1, x2, dropX: (x1 + x2) / 2 };
}

const TRIM = 0.5 * 72;
const PANEL_W = 36 * 72;
const PANEL_H = 24 * 72;
const usableH = PANEL_H - 2 * TRIM;
function chooseCount(widthPt) {
  for (let n = 1; n <= 3; n++) {
    const usable = n * PANEL_W - 2 * TRIM;
    const sc = Math.min(usable / widthPt, usableH / PAGE_H);
    if (NAME_PT * sc >= 18 || n === 3) return n;
  }
  return 3;
}
let panelCount = chooseCount(PAGE_W);
let usableW = panelCount * PANEL_W - 2 * TRIM;
function seams() {
  const list = [];
  for (let i = 1; i < panelCount; i++) list.push(i * PANEL_W);
  return list;
}
function seamHits(ox, sc) {
  const names = [];
  const cuts = seams();
  ids.forEach(id => {
    const p = people[id];
    const a1 = p.left * sc + ox;
    const a2 = (p.left + p.w) * sc + ox;
    if (cuts.some(seam => a1 < seam - 0.4 && a2 > seam + 0.4)) names.push(side.people[id].name);
  });
  return names;
}
function contentWidth() {
  let hi = 0;
  ids.forEach(id => { hi = Math.max(hi, people[id].left + people[id].w); });
  return Math.max(hi + MARGIN, PAGE_W);
}
function openCorridor(cut) {
  const pad = 8;
  let pull = 0;
  ids.forEach(id => {
    const p = people[id];
    if (p.cx < cut && p.left + p.w > cut - pad) pull = Math.max(pull, p.left + p.w - (cut - pad));
  });
  if (pull) ids.forEach(id => { if (people[id].cx < cut) { people[id].left -= pull; people[id].cx -= pull; } });
  let push = 0;
  ids.forEach(id => {
    const p = people[id];
    if (p.cx >= cut && p.left < cut + pad) push = Math.max(push, cut + pad - p.left);
  });
  if (push) ids.forEach(id => { if (people[id].cx >= cut) { people[id].left += push; people[id].cx += push; } });
}
let fit = Math.min(usableW / PAGE_W, usableH / PAGE_H);
let originX = TRIM;
for (let iter = 0; iter < 16; iter++) {
  panelCount = chooseCount(contentWidth());
  usableW = panelCount * PANEL_W - 2 * TRIM;
  fit = Math.min(usableW / contentWidth(), usableH / PAGE_H);
  originX = TRIM;
  if (!seamHits(originX, fit).length) break;
  seams().forEach(seam => openCorridor((seam - originX) / fit));
  let lo = Math.min(...ids.map(id => people[id].left));
  if (lo < MARGIN) {
    const d = MARGIN - lo;
    ids.forEach(id => { people[id].left += d; people[id].cx += d; });
  }
  fit = Math.min(usableW / contentWidth(), usableH / PAGE_H);
  originX = TRIM;
}
const originY = TRIM + Math.max(0, (usableH - PAGE_H * fit) / 2);
const seamNames = seamHits(originX, fit);
if (seamNames.length) console.log('SEAM', seamNames.join(' | '));

fill(BG);
rect(0, 0, PAGE_W, PAGE_H);
fill(INK);
textAt('F2', 48, MARGIN, PAGE_H - MARGIN - 46, 'The Family of Jerry & Gigi', false);
fill(MUTED);
const widthIn = PAGE_W / 72;
const heightIn = PAGE_H / 72;
const sizeLine = `${ids.length} people  ·  names ${Math.round(NAME_PT * fit * 10) / 10} pt`;
textAt('F1', CAPTION_PT, MARGIN, PAGE_H - MARGIN - 78, sizeLine, false);

const legend = [];
const legendSeen = new Set();
const legendOrder = ['greenwald', 'weinhaus', 'gerstein', 'eisenberg', 'hoffman', 'tolarsky', 'bloom', 'reeves', 'cohens', 'kapstein'];
legendOrder.forEach(key => {
  const label = BRANCH_LABEL[key];
  if (!label || legendSeen.has(label)) return;
  if (!ids.some(id => displayBranch(id) === key || (key === 'greenwald' && ['gerald', 'center', 'greenwald'].includes(displayBranch(id))))) return;
  legendSeen.add(label);
  legend.push({ label, color: BRANCH[key] });
});
legend.unshift({ label: 'Jerry & Gigi', color: HIGHLIGHT });
if (grayPeople.length) legend.push({ label: 'Married in', color: GRAY });
{
  let lx = MARGIN;
  const keyY = PAGE_H - MARGIN - 118;
  legend.forEach(item => {
    fill(item.color);
    circle(lx + 9, keyY + 4, 9);
    fill(INK);
    textAt('F2', KEY_PT, lx + 24, keyY, item.label, false);
    textBoxes.push({ x1: lx, y1: keyY - 6, x2: lx + 24 + textW(item.label, KEY_PT), y2: keyY + KEY_PT });
    lx += 24 + textW(item.label, KEY_PT) + 22;
  });
}

const drawn = [];
rawFamilies.forEach(fam => {
  const color = lineColor(fam.parents, fam.kids);
  const row = rows.find(r => r.gen === genOf[fam.parents[0]]);
  const cy = row.cy;
  let dropX;
  let dropTop;
  if (fam.parents.length >= 2) {
    const pair = fam.parents.slice().sort((a, b) => people[a].cx - people[b].cx);
    const left = people[pair[0]];
    const right = people[pair[1]];
    const ends = coupleDropX(left, right);
    addSeg(ends.x1, cy, ends.x2, cy, color, 'spouse');
    dropX = ends.dropX;
    dropTop = cy;
  } else {
    const p = people[fam.parents[0]];
    const jogY = ((p.cy - p.r) + p.relTop) / 2;
    const jogX = p.cx + Math.max(p.r, p.relW / 2) + 8;
    addSeg(p.cx, p.cy - p.r, p.cx, jogY, color, 'stem');
    addSeg(p.cx, jogY, jogX, jogY, color, 'jog');
    dropX = jogX;
    dropTop = jogY;
  }
  const kidXs = fam.kids.map(id => people[id].cx);
  const lo = Math.min(dropX, ...kidXs);
  const hi = Math.max(dropX, ...kidXs);
  addSeg(dropX, dropTop, dropX, fam.busY, color, 'drop');
  if (hi - lo > 0.4) addSeg(lo, fam.busY, hi, fam.busY, color, 'bus');
  fam.kids.forEach(id => {
    const child = people[id];
    addSeg(child.cx, fam.busY, child.cx, child.nameTop + 10, color, 'child');
    anchors.push({ x: child.cx, y: child.nameTop + 10 });
  });
  drawn.push({ fam, color, dropX, dropTop, lo, hi });
});

rows.forEach(row => {
  const couples = [];
  row.members.forEach(id => {
    sameGenMates(id).forEach(s => {
      if (people[id].cx < people[s].cx) couples.push([id, s]);
    });
  });
  couples.forEach(([a, b]) => {
    const left = people[a];
    const right = people[b];
    const fam = rawFamilies.find(f => f.parents.includes(a) && f.parents.includes(b) && f.kids.length);
    if (fam) return;
    const color = lineColor([a, b], []);
    addSeg(left.cx + left.r, row.cy, right.cx - right.r, row.cy, color, 'spouse');
  });
});

function onSeg(x, y, s) {
  const e = 0.8;
  if (s.h) return Math.abs(y - s.y1) <= e && x >= s.x1 - e && x <= s.x2 + e;
  return Math.abs(x - s.x1) <= e && y >= s.y1 - e && y <= s.y2 + e;
}
function touchesCircle(x, y) {
  const e = 0.8;
  return ids.some(id => Math.abs(Math.hypot(x - people[id].cx, y - people[id].cy) - people[id].r) <= e);
}
function touchesAnchor(x, y) {
  const e = 0.8;
  return anchors.some(a => Math.abs(a.x - x) <= e && Math.abs(a.y - y) <= e);
}
const logical = [];
function remember(x1, y1, x2, y2) {
  const h = Math.abs(y1 - y2) <= 0.01;
  logical.push({
    h,
    x1: h ? Math.min(x1, x2) : x1,
    x2: h ? Math.max(x1, x2) : x1,
    y1: h ? y1 : Math.min(y1, y2),
    y2: h ? y1 : Math.max(y1, y2),
  });
}
segs.forEach(s => logical.push(s));

const failures = [];
logical.forEach((s, i) => {
  [[s.x1, s.y1], [s.x2, s.y2]].forEach(([x, y], end) => {
    const other = logical.some((o, j) => j !== i && onSeg(x, y, o));
    if (other || touchesCircle(x, y) || touchesAnchor(x, y)) return;
    failures.push(`floating end (${n(x)}, ${n(y)})`);
  });
});
for (let i = 0; i < logical.length; i++) {
  for (let j = i + 1; j < logical.length; j++) {
    const a = logical[i], b = logical[j];
    if (a.role !== 'bus' || b.role !== 'bus') continue;
    if (!a.h || !b.h || Math.abs(a.y1 - b.y1) > 0.8) continue;
    if (a.x2 > b.x1 + 0.8 && b.x2 > a.x1 + 0.8) failures.push(`bus overlap y=${n(a.y1)} a=${n(a.x1)}-${n(a.x2)} b=${n(b.x1)}-${n(b.x2)}`);
  }
}
function circleHitsSpan(id, x1, x2, y) {
  const p = people[id];
  if (Math.abs(p.cy - y) >= p.r - 0.2) return false;
  const dx = Math.sqrt(Math.max(0, p.r * p.r - (y - p.cy) * (y - p.cy)));
  return p.cx + dx > x1 + 0.6 && p.cx - dx < x2 - 0.6;
}
rawFamilies.forEach(fam => {
  fam.kids.forEach(id => {
    const child = people[id];
    const stem = logical.find(s => !s.h && Math.abs(s.x1 - child.cx) < 0.8 && Math.abs(s.y1 - (child.nameTop + 10)) < 0.8);
    if (!stem) failures.push(`child stem misses ${id}`);
    else if (!logical.some(s => s !== stem && onSeg(child.cx, fam.busY, s))) failures.push(`child stem misses bus ${id}`);
  });
  if (fam.parents.length < 2) {
    const p = people[fam.parents[0]];
    const stem = logical.find(s => !s.h && Math.abs(s.x1 - p.cx) < 0.8 && Math.abs(s.y2 - (p.cy - p.r)) < 1.2);
    if (!stem) failures.push(`single parent stem misses ${fam.parents[0]}`);
    return;
  }
  const pair = fam.parents.slice().sort((a, b) => people[a].cx - people[b].cx);
  const left = people[pair[0]], right = people[pair[1]];
  const ends = coupleDropX(left, right);
  const y = left.cy;
  const spouse = logical.find(s => s.h && s.role === 'spouse' && Math.abs(s.y1 - y) < 0.8 && s.x1 <= ends.x1 + 0.8 && s.x2 >= ends.x2 - 0.8);
  if (!spouse) failures.push(`missing spouse line ${pair.join('+')}`);
  else {
    if (Math.abs(Math.hypot(spouse.x1 - left.cx, spouse.y1 - left.cy) - left.r) > 1.2) failures.push(`spouse line misses ${pair[0]}`);
    if (Math.abs(Math.hypot(spouse.x2 - right.cx, spouse.y2 - right.cy) - right.r) > 1.2) failures.push(`spouse line misses ${pair[1]}`);
    ids.forEach(id => {
      if (id === pair[0] || id === pair[1]) return;
      if (circleHitsSpan(id, spouse.x1, spouse.x2, y)) failures.push(`spouse line crosses ${id} ${pair.join('+')}`);
    });
  }
  const drop = logical.find(s => !s.h && Math.abs(s.x1 - ends.dropX) < 0.8 && Math.abs(Math.max(s.y1, s.y2) - y) < 0.8);
  if (!drop) failures.push(`drop misses spouse line ${pair.join('+')}`);
  else if (spouse && !onSeg(ends.dropX, y, spouse)) failures.push(`drop misses spouse line ${pair.join('+')}`);
});
if (failures.length) {
  console.error(failures.slice(0, 8).join('\n'));
  console.error(`connector check failed: ${failures.length}`);
  process.exit(1);
}

rows.forEach(row => {
  row.people.forEach(p => {
    const focus = p.id === COUPLE_LEFT || p.id === COUPLE_RIGHT;
    const col = focus ? HIGHLIGHT : (BRANCH[displayBranch(p.id)] || GRAY);
    if (focus) { fill(HIGHLIGHT_RING); circle(p.cx, row.cy, p.r + 8); }
    fill(col);
    circle(p.cx, row.cy, p.r);
    fill([1, 1, 1]);
    const iniPt = Math.max(20, p.r * 0.38);
    textAt('F2', iniPt, p.cx, row.cy - iniPt * 0.35, side.people[p.id].initials || '', true);
    fill(INK);
    p.nameLines.forEach((line, i) => {
      const baseline = p.nameBottom + (p.nameLines.length - 1 - i) * lineH(NAME_PT) + 4;
      textAt('F2', NAME_PT, p.cx, baseline, line, true);
      textBoxes.push({ x1: p.cx - textW(line, NAME_PT) / 2, y1: baseline - 4, x2: p.cx + textW(line, NAME_PT) / 2, y2: baseline + NAME_PT });
    });
    fill(MUTED);
    p.relLines.forEach((line, i) => {
      const baseline = p.relTop - REL_PT - i * lineH(REL_PT);
      textAt('F1', REL_PT, p.cx, baseline, line, true);
      textBoxes.push({ x1: p.cx - textW(line, REL_PT) / 2, y1: baseline - 4, x2: p.cx + textW(line, REL_PT) / 2, y2: baseline + REL_PT });
    });
  });
});

let hits = 0;
segs.forEach(s => {
  const box = s.h
    ? { x1: s.x1, x2: s.x2, y1: s.y1 - STROKE / 2, y2: s.y1 + STROKE / 2 }
    : { x1: s.x1 - STROKE / 2, x2: s.x1 + STROKE / 2, y1: s.y1, y2: s.y2 };
  textBoxes.forEach(t => {
    if (box.x2 > t.x1 && box.x1 < t.x2 && box.y2 > t.y1 && box.y1 < t.y2) hits++;
  });
});
if (hits) {
  console.error(`lines cross text: ${hits}`);
  process.exit(1);
}

const tree = cmds.join('\n');
const namePt = Math.round(NAME_PT * fit * 10) / 10;
const panelStreams = Array.from({ length: panelCount }, (_, i) => {
  const tx = originX - i * PANEL_W;
  const label = `${i + 1} of ${panelCount}`;
  return [
    '1 1 1 rg',
    `0 0 ${n(PANEL_W)} ${n(PANEL_H)} re f`,
    'q',
    `0 0 ${n(PANEL_W)} ${n(PANEL_H)} re W n`,
    `${n(fit)} 0 0 ${n(fit)} ${n(tx)} ${n(originY)} cm`,
    tree,
    'Q',
    '0.62 0.63 0.66 rg',
    'BT',
    '/F1 12 Tf',
    `16 16 Td (${label}) Tj`,
    'ET',
  ].join('\n');
});

function writePdf(file, pages) {
  const objects = [];
  const add = body => { objects.push(body); return objects.length; };
  const font1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const font2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const kids = pages.map(stream => {
    const content = add(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`);
    return add(`<< /Type /Page /Parent PAGES 0 R /MediaBox [0 0 ${n(PANEL_W)} ${n(PANEL_H)}] /Contents ${content} 0 R /Resources << /Font << /F1 ${font1} 0 R /F2 ${font2} 0 R >> >> >>`);
  });
  const pagesId = add(`<< /Type /Pages /Count ${kids.length} /Kids [${kids.map(id => `${id} 0 R`).join(' ')}] >>`);
  const catalog = add(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);
  let pdf = '%PDF-1.6\n';
  const offsets = [0];
  objects.forEach(body => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${offsets.length - 1} 0 obj\n${body.replace(/Parent PAGES 0 R/g, `Parent ${pagesId} 0 R`)}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(o => { pdf += `${String(o).padStart(10, '0')} 00000 n \n`; });
  pdf += `trailer << /Size ${objects.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  fs.writeFileSync(file, pdf);
}
const pdfPath = path.join(__dirname, 'jerry-panels-24x36.pdf');
writePdf(pdfPath, panelStreams);

function svgEsc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
const svgY = y => PAGE_H - y;
const svg = [];
svg.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${n(PAGE_W)}pt" height="${n(PAGE_H)}pt" viewBox="0 0 ${n(PAGE_W)} ${n(PAGE_H)}">`);
svg.push('<rect width="100%" height="100%" fill="#ffffff"/>');
svg.push(`<text x="${n(MARGIN)}" y="${n(svgY(PAGE_H - MARGIN - 46))}" font-family="Helvetica, sans-serif" font-size="48" font-weight="700" fill="#17191e">The Family of Jerry &amp; Gigi</text>`);
segs.forEach(s => {
  const y1 = svgY(s.h ? s.y1 : s.y2);
  const y2 = svgY(s.h ? s.y1 : s.y1);
  svg.push(`<path d="M ${n(s.x1)} ${n(svgY(s.h ? s.y1 : s.y2))} L ${n(s.h ? s.x2 : s.x1)} ${n(svgY(s.h ? s.y1 : s.y1))}" fill="none" stroke="${hex(s.color)}" stroke-width="${STROKE}"/>`);
});
rows.forEach(row => {
  row.people.forEach(p => {
    const focus = p.id === COUPLE_LEFT || p.id === COUPLE_RIGHT;
    const col = focus ? HIGHLIGHT : (BRANCH[displayBranch(p.id)] || GRAY);
    if (focus) svg.push(`<circle cx="${n(p.cx)}" cy="${n(svgY(row.cy))}" r="${n(p.r + 8)}" fill="${hex(HIGHLIGHT_RING)}"/>`);
    svg.push(`<circle cx="${n(p.cx)}" cy="${n(svgY(row.cy))}" r="${n(p.r)}" fill="${hex(col)}"/>`);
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

const gp = rows.find(r => r.members.includes('max_kapstein') || r.members.includes('hoffman_gf'));
const kap = rows.find(r => r.members.includes('harold_k') || r.members.includes('charles_r'));
const focus = [gp, kap].filter(Boolean);
const crop = focus.length ? {
  x1: Math.min(...focus.flatMap(r => r.people.map(p => p.left))) - 30,
  x2: Math.max(...focus.flatMap(r => r.people.map(p => p.left + p.w))) + 30,
  y1: PAGE_H - Math.max(...focus.flatMap(r => r.people.map(p => p.nameTop))) - 40,
  y2: PAGE_H - Math.min(...focus.flatMap(r => r.people.map(p => p.relBottom))) + 50,
} : null;
const meta = {
  people: ids.length,
  namePt: NAME_PT,
  relPt: REL_PT,
  smallestPt: CAPTION_PT,
  widthIn: Math.round((PAGE_W / 72) * 10) / 10,
  heightIn: Math.round((PAGE_H / 72) * 10) / 10,
  familyGap: FAMILY_GAP,
  overlaps: hits,
  crop,
  page: { w: PAGE_W, h: PAGE_H },
};
fs.writeFileSync('/tmp/honey-poster-meta.json', JSON.stringify(meta, null, 2));
console.log(JSON.stringify({
  ...meta,
  crop: undefined,
  fit: Math.round(fit * 1000) / 1000,
  namePtFinal: namePt,
  keyPt: Math.round(KEY_PT * fit * 10) / 10,
  panelIn: { w: 36, h: 24 },
  panels: panelCount,
  assemblyIn: { w: panelCount * 36, h: 24 },
}));
