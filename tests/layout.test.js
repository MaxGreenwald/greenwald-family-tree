// Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const { PEOPLE, COUPLES } = require('../data.js');
const F = require('../family.js');

const LAYOUT = { slot: 160, row: 240, gap: 34 };

function views() {
  const out = [{ name: 'main', people: PEOPLE, couples: COUPLES, root: 'max' }];
  for (const key of ['honey', 'jerry']) {
    const view = F.GIFT_VIEWS[key];
    const side = F.sideOf(PEOPLE, COUPLES, view.filterRoots);
    out.push({ name: key, people: side.people, couples: side.couples, root: view.root });
  }
  return out;
}

function siblingGroups(G) {
  const seen = new Set();
  const groups = [];
  G.ids.forEach(id => {
    if (seen.has(id) || !(G.parents[id] || []).length) return;
    const group = [];
    const stack = [id];
    while (stack.length) {
      const n = stack.pop();
      if (seen.has(n)) continue;
      seen.add(n);
      group.push(n);
      (G.siblings[n] || []).forEach(s => stack.push(s));
    }
    if (group.length >= 2) groups.push(group);
  });
  return groups;
}

function marriedOut(G, people, kids, id) {
  return (G.spouses[id] || []).some(s => people[s] && !kids.includes(s));
}

test('adjacent people on every generation keep a full slot of space', () => {
  views().forEach(view => {
    const L = F.layout(view.people, view.couples, { ...LAYOUT, root: view.root });
    const rows = {};
    Object.entries(L.pos).forEach(([id, p]) => (rows[p.gen] = rows[p.gen] || []).push([id, p.x]));
    Object.entries(rows).forEach(([gen, row]) => {
      row.sort((a, b) => a[1] - b[1]);
      for (let i = 1; i < row.length; i++) {
        const gap = row[i][1] - row[i - 1][1];
        assert.ok(gap >= LAYOUT.slot, `${view.name} gen ${gen}: ${row[i - 1][0]} and ${row[i][0]} are ${gap} apart`);
      }
    });
  });
});

test('Gardenswartz siblings stay together and off Bradley and Rachel', () => {
  const L = F.layout(PEOPLE, COUPLES, LAYOUT);
  const cluster = ['lee_gard', 'beth_gard', 'arthur_ojena', 'mary_gard', 'brenda_gard', 'ian_gard', 'marsha_b', 'anath_gard', 'jill_gard', 'steve_ebstein', 'wesley_gard', 'shira_goodman'];
  const xs = cluster.map(id => L.pos[id].x);
  const lo = Math.min(...xs), hi = Math.max(...xs);
  const gen = L.pos.lee_gard.gen;
  Object.entries(L.pos).forEach(([id, p]) => {
    if (p.gen !== gen || cluster.includes(id)) return;
    assert.ok(p.x < lo || p.x > hi, `${id} sits inside the Gardenswartz sibling group`);
  });
  ['bradley', 'mother'].forEach(id => {
    assert.ok(L.pos[id].x < lo || L.pos[id].x > hi, `${id} sits inside the Gardenswartz sibling group`);
  });
  const gardenswartzKids = ['lee_gard', 'beth_gard', 'mary_gard', 'ian_gard', 'jill_gard', 'wesley_gard'];
  const kidXs = gardenswartzKids.map(id => L.pos[id].x).sort((a, b) => a - b);
  for (let i = 1; i < kidXs.length; i++) {
    const left = kidXs[i - 1], right = kidXs[i];
    Object.entries(L.pos).forEach(([id, p]) => {
      if (p.gen !== gen || gardenswartzKids.includes(id) || cluster.includes(id)) return;
      assert.ok(p.x < left || p.x > right, `${id} splits the Gardenswartz siblings`);
    });
  }
});

test('sibling groups stay in one home run unless a sibling married out', () => {
  views().forEach(view => {
    const G = F.buildGraph(view.people, view.couples);
    const L = F.layout(view.people, view.couples, { ...LAYOUT, root: view.root });
    siblingGroups(G).forEach(group => {
      const kids = group.filter(id => L.pos[id]);
      if (kids.length < 2) return;
      const gen = L.pos[kids[0]].gen;
      const related = new Set(kids);
      kids.forEach(k => (G.spouses[k] || []).forEach(s => {
        if (!L.pos[s] || L.pos[s].gen !== gen) return;
        related.add(s);
        (G.spouses[s] || []).forEach(other => {
          if (L.pos[other] && L.pos[other].gen === gen) related.add(other);
        });
      }));
      const row = G.ids.filter(id => L.pos[id] && L.pos[id].gen === gen).sort((a, b) => L.pos[a].x - L.pos[b].x);
      const runs = [];
      let open = null;
      row.forEach(id => {
        if (!related.has(id)) { open = null; return; }
        if (!open) { open = [id]; runs.push(open); }
        else open.push(id);
      });
      const homeRuns = runs.filter(run => run.some(id => kids.includes(id) && !marriedOut(G, view.people, kids, id)));
      assert.ok(homeRuns.length <= 1, `${view.name}: ${kids.join(', ')} split into ${homeRuns.map(r => r.join('+')).join(' | ')}`);
      if (homeRuns.length === 1) {
        const lo = Math.min(...homeRuns[0].map(id => L.pos[id].x));
        const hi = Math.max(...homeRuns[0].map(id => L.pos[id].x));
        row.forEach(id => {
          if (related.has(id)) return;
          assert.ok(L.pos[id].x < lo || L.pos[id].x > hi, `${view.name}: ${id} sits inside sibling group ${kids.join(', ')}`);
        });
      }
    });
  });
});

test('Gardenswartz sibling connector does not cross Bradley or Rachel', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const L = F.layout(PEOPLE, COUPLES, LAYOUT);
  const routes = F.routeFamilies(G.families, L.pos, { radiusOf: () => 28 });
  const fam = G.families.find(f => f.a === 'rosyne_g' && f.b === 'nathan_gardenswartz');
  const route = routes.find(r => r.i === fam.i);
  assert.ok(route && route.kids);
  ['bradley', 'mother', 'lee_gard', 'beth_gard', 'arthur_ojena'].forEach(id => assert.ok(L.pos[id]));
  assert.ok(L.pos.bradley.x < route.kids.lo || L.pos.bradley.x > route.kids.hi, 'Bradley sits under the Gardenswartz sibling bar');
  assert.ok(L.pos.mother.x < route.kids.lo || L.pos.mother.x > route.kids.hi, 'Rachel sits under the Gardenswartz sibling bar');
});
