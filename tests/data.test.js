// Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const { PEOPLE, COUPLES, CLIPPINGS } = require('../data.js');
// Reviewed snapshot. Change it only on purpose, with evidence noted in docs/family-data-changes.md or docs/myheritage-updates.md.
const snapshot = require('./data-snapshot.json');
const F = require('../family.js');

test('family data matches the reviewed snapshot (nothing changed by accident)', () => {
  assert.deepStrictEqual(JSON.parse(JSON.stringify({ PEOPLE, COUPLES })), snapshot);
});

test('every relationship points at a real person', () => {
  COUPLES.forEach(([a, b, kids]) => [a, b, ...kids].filter(Boolean).forEach(id => assert.ok(PEOPLE[id], `unknown id ${id}`)));
});

test('layout places everyone, with no overlaps, children one row below parents', () => {
  const L = F.layout(PEOPLE, COUPLES, { slot: 160, row: 240, gap: 34 });
  Object.keys(PEOPLE).forEach(id => assert.ok(L.pos[id], `${id} not placed`));
  const rows = {};
  Object.entries(L.pos).forEach(([id, p]) => (rows[p.y] = rows[p.y] || []).push(p.x));
  Object.values(rows).forEach(xs => { xs.sort((a, b) => a - b); for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 159, 'overlapping people'); });
  COUPLES.forEach(([a, b, kids]) => kids.forEach(k => assert.strictEqual(L.pos[k].y - L.pos[a].y, 240, `${k} not one row below ${a}`)));
  const partners = {};
  COUPLES.forEach(([a, b]) => { if (b) { partners[a] = (partners[a] || 0) + 1; partners[b] = (partners[b] || 0) + 1; } });
  COUPLES.forEach(([a, b]) => {
    if (!b) return;
    const dx = Math.round(Math.abs(L.pos[a].x - L.pos[b].x));
    if ((partners[a] || 0) > 2 || (partners[b] || 0) > 2) {
      assert.strictEqual(L.pos[a].y, L.pos[b].y, `${a} and ${b} not on the same row`);
      assert.ok(dx >= 160 && dx % 160 === 0, `${a} and ${b} not on the partner row`);
    } else {
      assert.strictEqual(dx, 160, `${a} and ${b} not side by side`);
    }
  });
});

test('relationship finder names close relatives correctly', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const t = id => F.describe(G, PEOPLE, 'max', id).term;
  assert.strictEqual(t('bradley'), 'father');
  assert.strictEqual(t('grace'), 'sister');
  assert.strictEqual(t('gerald'), 'grandfather');
  assert.strictEqual(t('ruthie_gg'), '1st cousin');
  assert.strictEqual(t('boruch_gw'), '2nd great-grandfather');
  assert.strictEqual(t('dorothy_leitman'), '1st cousin twice removed');
  assert.strictEqual(t('sara_monasch'), '3rd cousin');
  assert.strictEqual(F.kinTerm(1, 3, 'M'), 'grandnephew');
  assert.strictEqual(F.kinTerm(3, 1, 'F'), 'great-aunt');
  assert.strictEqual(t('gerrie'), 'grandmother');
  assert.strictEqual(t('esther_s'), '2nd great-grandmother');
  assert.strictEqual(t('bendet_tok'), '3rd great-grandfather');
  assert.strictEqual(t('raszka_tok'), '3rd great-grandmother');
  assert.strictEqual(t('szmul_tok'), '3rd great-uncle');
  assert.strictEqual(t('charlie_tucker'), '1st cousin 3 times removed');
  assert.strictEqual(t('jennie_diamond'), '2nd great-aunt');
  assert.strictEqual(t('bernard_d'), '1st cousin twice removed');
  assert.strictEqual(t('stanley_t'), '1st cousin twice removed');
  assert.strictEqual(t('rosyne_g'), '1st cousin twice removed');
  assert.strictEqual(t('maxine_h'), 'great-aunt');
});

test('source notes are a list of names', () => {
  Object.entries(PEOPLE).forEach(([id, p]) => {
    if (p.sources !== undefined) {
      assert.ok(Array.isArray(p.sources) && p.sources.length, `${id}.sources`);
      p.sources.forEach(s => assert.strictEqual(typeof s, 'string', id));
    }
  });
});

test('relationship labels follow the focused person', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const norm = s => s.toLowerCase().replace(/-/g, ' ').replace(/\b(aunt\/uncle|aunt|uncle|grandparent|grandmother|grandfather)\b/g, 'X').replace(/\s+/g, ' ').trim();
  const known = ['bradley', 'grace', 'gerald', 'gerrie', 'eleanor', 'mother', 'ruthie_gg', 'boruch_gw', 'dorothy_leitman', 'sara_monasch', 'esther_s', 'bendet_tok', 'charlie_tucker', 'jennie_diamond', 'maxine_h'];
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'max'), 'YOU');
  known.forEach(id => {
    const got = F.relLabel(G, PEOPLE, 'max', id);
    assert.strictEqual(got, F.describe(G, PEOPLE, 'max', id).term, id);
    assert.strictEqual(norm(got), norm(PEOPLE[id].rel), `${id} stored ${PEOPLE[id].rel}`);
  });
  assert.strictEqual(F.relLabel(G, PEOPLE, 'eleanor', 'max'), 'grandson');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'eleanor', 'mother'), 'daughter');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'eleanor', 'murray'), 'husband');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'gerald', 'bradley'), 'son');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'gerald', 'gerrie'), 'wife');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'gerald', 'max'), 'grandson');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'gerrie', 'sidney_g'), 'father');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'bradley', 'grace'), 'daughter');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'bradley', 'max'), 'son');
  const term = id => F.describe(G, PEOPLE, 'max', id).term;
  assert.strictEqual(PEOPLE.debbie_farkas.name, 'Debra Farkas');
  assert.strictEqual(PEOPLE.mona_mcdonald.name, 'Moira MacDonald');
  assert.strictEqual(PEOPLE.naomi_gw.name, 'Naomi MacDonald');
  assert.strictEqual(PEOPLE.jonah_gw.name, 'Jonah MacDonald');
  assert.match(PEOPLE.naomi_gw.notes, /unconfirmed/);
  assert.match(PEOPLE.jonah_gw.notes, /Aunt Suzanne/);
  assert.strictEqual(term('naomi_gw'), '2nd cousin');
  assert.strictEqual(term('jonah_gw'), '2nd cousin');
  assert.deepStrictEqual([...G.parents.naomi_gw].sort(), ['debbie_farkas', 'mona_mcdonald']);
  assert.deepStrictEqual([...G.parents.jonah_gw].sort(), ['debbie_farkas', 'mona_mcdonald']);
  assert.strictEqual(PEOPLE.e_reeves.name, 'Elizabeth Reeves');
  assert.deepStrictEqual(G.parents.e_reeves, ['andy_r']);
  assert.strictEqual(PEOPLE.andy_r.name, 'Abbott Reeves');
  assert.strictEqual(PEOPLE.pamela_r.name, 'Pamela Ress Reeves');
  assert.ok(!PEOPLE.pamela_r.born && !PEOPLE.naomi_gw.born && !PEOPLE.jonah_gw.born && !PEOPLE.e_reeves.born);
  const william = COUPLES.find(c => c[0] === 'william_r' && c[1] === 'ann_r');
  assert.deepStrictEqual(william[2], ['ellen_reeves', 'caroline_r2', 'pamela_r']);
  assert.strictEqual(term('pamela_r'), '1st cousin once removed');
  assert.strictEqual(term('e_reeves'), '1st cousin once removed');
});

test('gift views keep one grandparent side', () => {
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  const G = F.buildGraph(PEOPLE, COUPLES);
  const connected = (side, root) => {
    const g = F.buildGraph(side.people, side.couples);
    side.ids.forEach(id => assert.ok(F.findPath(g, root, id), `${id} not connected to ${root}`));
  };
  assert.strictEqual(F.GIFT_VIEWS.jerry, F.GIFT_VIEWS['gigi-jerry']);
  assert.ok(honey.people.eleanor && honey.people.murray && honey.people.max && honey.people.charles_r);
  assert.ok(honey.people.bradley && honey.people.mother && honey.people.rose_t && honey.people.herschel_h);
  assert.ok(!honey.people.gerrie && !honey.people.gerald && !honey.people.frank_gw && !honey.people.sidney_g && !honey.people.boruch_gw);
  assert.ok(honey.people.e_reeves && honey.people.pamela_r && honey.people.andy_r && honey.people.william_r);
  assert.ok(!honey.people.naomi_gw && !honey.people.debbie_farkas, 'Farkas children are on Jerry’s side, not Honey’s');
  assert.ok(jerry.people.naomi_gw && jerry.people.jonah_gw && jerry.people.debbie_farkas && jerry.people.mona_mcdonald);
  assert.ok(jerry.people.ariel_farkas && jerry.people.leif_gw && jerry.people.alan_farkas && jerry.people.suzanne_gw);
  assert.ok(!honey.people.ariel_farkas && !honey.people.leif_gw);
  assert.deepStrictEqual([...G.spouses.alan_farkas].sort(), ['aimee_weitz', 'ariel_farkas']);
  assert.deepStrictEqual([...G.spouses.suzanne_gw].sort(), ['bruce_farkas', 'leif_gw']);
  assert.deepStrictEqual([...G.parents.amanda_farkas].sort(), ['aimee_weitz', 'alan_farkas']);
  assert.deepStrictEqual([...G.parents.alan_farkas].sort(), ['bruce_farkas', 'suzanne_gw']);
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'ariel_farkas'), "1st cousin once removed's wife");
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'leif_gw'), 'great-uncle by marriage');
  assert.ok(jerry.people.boruch_gw && jerry.people.max_shamep && jerry.people.judith_siegel);
  assert.ok(!honey.people.judith_siegel && !honey.people.max_shamep);
  assert.strictEqual(PEOPLE.max_shamep.name, 'Meir Zelig Shapiro');
  assert.strictEqual(PEOPLE.s_shapira.name, 'Deborah Shapira');
  assert.strictEqual(PEOPLE.s_shapira.initials, 'DS');
  assert.deepStrictEqual([...G.parents.boruch_gw].sort(), ['max_shamep', 's_shapira']);
  assert.strictEqual(PEOPLE.boruch_gw.former, 'Shapiro');
  assert.match(PEOPLE.boruch_gw.notes, /Czar/);
  assert.match(PEOPLE.boruch_gw.notes, /Deborah Shapira/);
  assert.match(PEOPLE.s_shapira.notes, /36292/);
  assert.match(PEOPLE.s_shapira.notes, /Mrs\. Bertha Kanter/);
  assert.match(PEOPLE.s_shapira.notes, /S\. Shapira/);
  assert.ok(PEOPLE.s_shapira.links.some(l => l.url === 'https://www.sos.mo.gov/images/archives/deathcerts/1936/1936_00037375.PDF'));
  assert.deepStrictEqual([...G.parents.baruch_gw2].sort(), ['bertha_ketay', 'frank_gw']);
  assert.strictEqual(PEOPLE.baruch_gw2.name, 'Baruch Greenwald');
  assert.strictEqual(PEOPLE.judith_siegel.name, 'Nahariya (Judith Lynn) Siegel');
  assert.match(PEOPLE.judith_siegel.notes, /God's river/);
  assert.match(PEOPLE.judith_siegel.notes, /Nahariyah/);
  assert.strictEqual(PEOPLE.connie_singer.name, 'Connie Siegel');
  assert.match(PEOPLE.connie_singer.notes, /earlier tree spelled it Siegal/);
  assert.strictEqual(PEOPLE.bryan_seigel.name, 'Brian Keith Siegel');
  assert.match(PEOPLE.bryan_seigel.notes, /never married/);
  assert.match(PEOPLE.bryan_seigel.notes, /Bryan Keith Siegal/);
  assert.strictEqual(PEOPLE.lori_seigel.name, 'Lori Siegel');
  assert.match(PEOPLE.lori_seigel.notes, /never married/);
  assert.match(PEOPLE.kay_sandeles.notes, /Kay Sue/);
  assert.match(PEOPLE.jerry_sandweiss.notes, /Gerald/);
  assert.strictEqual(PEOPLE.kay_sandeles.name, 'Kay Sue (Greenwald) Sandweiss');
  assert.strictEqual(PEOPLE.jerry_sandweiss.name, 'Gerald Morton (Jerry) Sandweiss');
  assert.strictEqual(PEOPLE.sara_monasch.name, 'Sarah Mosenkis');
  assert.match(PEOPLE.sara_monasch.notes, /Sara/);
  assert.strictEqual(PEOPLE.joel.partner, true);
  assert.strictEqual(PEOPLE.joel.name, 'Joel');
  assert.strictEqual(PEOPLE.leah_mosenkis.name, 'Leah');
  assert.strictEqual(PEOPLE.samuel_herman.name, 'Samuel Herman');
  assert.match(PEOPLE.eliana_simon.notes, /August 2026/);
  assert.match(PEOPLE.benjamin_simon.notes, /not married/);
  assert.strictEqual(PEOPLE.david_sandweiss.died, 'May 2005');
  assert.ok(!PEOPLE.david_sandweiss.born);
  const sandweiss = COUPLES.find(c => c[0] === 'kay_sandeles' && c[1] === 'jerry_sandweiss');
  assert.deepStrictEqual(sandweiss[2], ['charla_sandweiss', 'david_sandweiss', 'brent_sandweiss', 'ellen_sandweiss', 'barry_sandweiss']);
  const eitan = COUPLES.find(c => c[0] === 'elan_monasch' && c[1] === 'leah_mosenkis');
  assert.deepStrictEqual(eitan[2], ['yocheved_mosenkis', 'aviel_mosenkis', 'yonati_mosenkis', 'hananel_mosenkis']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'sara_monasch' && c[1] === 'joel')[2], []);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'eliana_simon' && c[1] === 'samuel_herman')[2], []);
  const term = id => F.describe(G, PEOPLE, 'max', id).term;
  assert.strictEqual(term('charla_sandweiss'), '2nd cousin once removed');
  assert.strictEqual(term('david_sandweiss'), '2nd cousin once removed');
  assert.strictEqual(term('yocheved_mosenkis'), '3rd cousin once removed');
  assert.strictEqual(term('yonati_mosenkis'), '3rd cousin once removed');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'joel'), "3rd cousin's partner");
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'leah_mosenkis'), "3rd cousin's wife");
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'samuel_herman'), "3rd cousin's husband");
  assert.ok(jerry.people.charla_sandweiss && jerry.people.joel && jerry.people.leah_mosenkis && jerry.people.samuel_herman && jerry.people.yocheved_mosenkis);
  assert.ok(!honey.people.charla_sandweiss && !honey.people.joel && !honey.people.samuel_herman);
  assert.ok(!jerry.people.e_reeves && !jerry.people.pamela_r);
  assert.ok(!G.parents.bradley.some(id => honey.people[id]), 'Honey includes Brad only as Rachel’s spouse');
  assert.ok(jerry.people.gerald && jerry.people.gerrie && jerry.people.frank_gw && jerry.people.sidney_g && jerry.people.max);
  assert.ok(jerry.people.bradley && jerry.people.mother);
  assert.ok(!jerry.people.eleanor && !jerry.people.murray && !jerry.people.charles_r && !jerry.people.rose_t && !jerry.people.herschel_h && !jerry.people.hugh_h);
  assert.ok(!G.parents.mother.some(id => jerry.people[id]), 'Jerry includes Rachel only as Brad’s spouse');
  connected(honey, 'eleanor');
  connected(jerry, 'gerald');
  assert.ok(honey.ids.length < Object.keys(PEOPLE).length);
  assert.ok(jerry.ids.length < Object.keys(PEOPLE).length);
});

test('gift trees open centered on the couple at the main-tree zoom', () => {
  const layoutOpts = { slot: 160, row: 240, gap: 34 };
  const frameFor = (key, mobile) => {
    const view = F.GIFT_VIEWS[key];
    const side = F.sideOf(PEOPLE, COUPLES, view.filterRoots);
    const L = F.layout(side.people, side.couples, { ...layoutOpts, root: view.root });
    return { view, L, frame: F.openingFrame(view, L.pos, { mobile, row: L.ROW }) };
  };
  for (const key of ['honey', 'jerry', 'gigi-jerry']) {
    for (const mobile of [false, true]) {
      const { view, L, frame } = frameFor(key, mobile);
      const ids = view.filterRoots;
      const midX = ids.reduce((s, id) => s + L.pos[id].x, 0) / ids.length;
      const midY = ids.reduce((s, id) => s + L.pos[id].y, 0) / ids.length;
      assert.ok(Math.abs(frame.x - midX) < 0.01, `${key} x`);
      assert.ok(Math.abs(frame.y - midY) < 0.01, `${key} y`);
      assert.strictEqual(frame.k, mobile ? 0.62 : 0.8);
      const xs = Object.values(L.pos).map(p => p.x);
      const width = Math.max(...xs) - Math.min(...xs);
      assert.ok(frame.k > (1400 / width) * 2, `${key} stays zoomed in past a full-tree fit`);
    }
  }
  const main = F.layout(PEOPLE, COUPLES, { ...layoutOpts, root: 'max' });
  const home = F.openingFrame(null, main.pos, { person: 'max', row: main.ROW });
  assert.strictEqual(home.k, 0.8);
  assert.ok(Math.abs(home.x - main.pos.max.x) < 0.01);
  assert.ok(Math.abs(home.y - (main.pos.max.y - main.ROW * 0.45)) < 0.01);
});

test('connectors meet the circles and drop straight to a square bar', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const L = F.layout(PEOPLE, COUPLES, { slot: 160, row: 240, gap: 34 });
  const R = 28;
  const routes = F.routeFamilies(G.families, L.pos, { radiusOf: () => R });
  routes.forEach(r => {
    if (r.couple) assert.doesNotMatch(r.couple, /[QC]/, 'couple line is straight');
    if (r.kids) assert.doesNotMatch(r.kids.d, /[QC]/, 'child bus has square corners');
  });
  const parents = routes.find(r => r.kids && r.kids.drops.some(d => d.id === 'max'));
  const b = L.pos.bradley, m = L.pos.mother;
  const left = b.x <= m.x ? b : m;
  const right = b.x <= m.x ? m : b;
  const r1 = n => Math.round(n * 10) / 10;
  const mid = (b.x + m.x) / 2;
  const bus = r1(parents.kids.bus);
  assert.strictEqual(parents.couple, `M${r1(left.x + R)},${r1(left.y)} H${r1(right.x - R)}`);
  assert.match(parents.kids.d, new RegExp(`M${r1(mid)},${r1(b.y)} V${bus}`));
  const xs = parents.kids.drops.map(d => d.x);
  const lo = Math.min(mid, ...xs), hi = Math.max(mid, ...xs);
  assert.match(parents.kids.d, new RegExp(`M${r1(lo)},${bus} H${r1(hi)}`));
  parents.kids.drops.forEach(d => {
    assert.match(parents.kids.d, new RegExp(`M${r1(d.x)},${bus} V${r1(d.y - R)}`));
  });
  const row = routes.filter(r => r.kids && Math.abs(r.kids.py - parents.kids.py) < 1);
  assert.strictEqual(new Set(row.map(r => r.kids.bus)).size, 1, 'no offset jog on one parent row');
});

test('links are {label,url} with https URLs, and photos exist on disk', () => {
  const fs = require('node:fs'); const path = require('node:path');
  Object.entries(PEOPLE).forEach(([id, p]) => {
    if (p.links !== undefined) {
      assert.ok(Array.isArray(p.links) && p.links.length, `${id}.links should be a non-empty array`);
      p.links.forEach(l => {
        assert.ok(l.label && typeof l.label === 'string', `${id} link label`);
        const url = String(l.url || '');
        const ok = /^https?:\/\//i.test(url) || (/^[a-z0-9][a-z0-9._\/-]*\/?$/i.test(url) && !url.includes('..'));
        assert.ok(ok, `${id} link url`);
      });
    }
    if (p.photo) {
      assert.ok(fs.existsSync(path.join(__dirname, '..', p.photo)), `${id} photo missing: ${p.photo}`);
      assert.match(p.photoSource || '', /^https?:\/\//, `${id} photo needs a photoSource URL`);
    }
  });
  assert.match(PEOPLE.murray.photoCredit, /CC BY-SA 4\.0/);
});

test('story markers cover clippings and obituaries', () => {
  const story = new Set(CLIPPINGS.map(c => c.person_id));
  Object.entries(PEOPLE).forEach(([id, p]) => {
    if ((p.links || []).some(l => /obituar/i.test(l.label || ''))) story.add(id);
  });
  assert.ok(story.has('benjamin_t'));
  assert.ok(story.has('murray'));
  assert.ok(story.has('walter_c'));
  assert.ok(!story.has('max'));
});

test('newspaper clippings point at real people', () => {
  const fs = require('node:fs'); const path = require('node:path');
  assert.ok(CLIPPINGS.length >= 20);
  CLIPPINGS.forEach(c => {
    assert.ok(PEOPLE[c.person_id], c.person_id);
    assert.ok(c.publication && c.text_excerpt);
    if (c.image_file) assert.ok(fs.existsSync(path.join(__dirname, '..', c.image_file)), c.image_file);
    if (c.source_url) assert.match(c.source_url, /^https?:\/\//);
  });
});

test('Lomza memorial links stay on the existing Tokarski profiles', () => {
  ['frume_tok_yv', 'shmuel_tok_yv', 'bela_tok_yv', 'rouz_ribak_yv', 'ades_richmond_yv'].forEach(id => {
    assert.ok(!PEOPLE[id], id + ' should not be a separate person');
  });
  assert.strictEqual(PEOPLE.szmul_tok.died, 'Oct 7, 1935, Łomża, Poland');
  assert.strictEqual(PEOPLE.frieda_tok.died, 'Aug 27, 1953, Buffalo, New York');
  assert.strictEqual(PEOPLE.eliz_melnick.died, 'Apr 13, 1928, Brooklyn, New York');
  assert.strictEqual(PEOPLE.ida_richmond.died, '1954, Chicago, Illinois');
  assert.ok(!PEOPLE.rose_reback.died);
  const yizkor = 'https://archive.org/details/nybc313861/page/n378/mode/1up';
  const has = (id, url) => PEOPLE[id].links.some(l => l.url === url);
  ['szmul_tok', 'frieda_tok'].forEach(id => {
    assert.ok(has(id, 'https://collections.yadvashem.org/en/names/10915940'));
    assert.ok(has(id, 'https://collections.yadvashem.org/en/names/10909844'));
    assert.ok(has(id, yizkor));
    assert.match(PEOPLE[id].notes, /memorialized as possible WWII \/ Holocaust or Eastern European pogrom victims/);
    assert.match(PEOPLE[id].notes, /Holocaust death is unconfirmed/);
  });
  assert.ok(has('eliz_melnick', 'https://collections.yadvashem.org/en/names/10909845') && has('eliz_melnick', yizkor));
  assert.match(PEOPLE.eliz_melnick.notes, /David Melnik/);
  assert.match(PEOPLE.eliz_melnick.notes, /1928/);
  assert.match(PEOPLE.rose_reback.notes, /Unconfirmed lead/);
  assert.match(PEOPLE.herschel_h.notes, /Herch Gochroch/);
  assert.match(PEOPLE.frank_gw.notes, /SS Kroonland/);
  assert.match(PEOPLE.murray.notes, /Navy V-12/);
  assert.strictEqual(PEOPLE.murray.born, 'Apr 15, 1924, Denver, Colorado');
  assert.ok(has('rose_reback', 'https://collections.yadvashem.org/en/names/10909849') && has('rose_reback', yizkor));
  assert.match(PEOPLE.rose_reback.notes, /Srulke Ribar/);
  assert.match(PEOPLE.rose_reback.notes, /no death date/);
  assert.ok(has('ida_richmond', 'https://collections.yadvashem.org/en/names/10909850') && has('ida_richmond', yizkor));
  assert.match(PEOPLE.ida_richmond.notes, /Dave Richmond/);
  assert.match(PEOPLE.ida_richmond.notes, /1954 in Chicago/);
  ['eliz_melnick', 'rose_reback', 'ida_richmond'].forEach(id => {
    assert.match(PEOPLE[id].notes, /memorialized as a possible WWII \/ Holocaust or Eastern European pogrom victim/);
  });
  assert.match(PEOPLE.herschel_h.notes, /Gochrach/);
  assert.match(PEOPLE.herschel_h.notes, /SS Rhein/);
  assert.ok(PEOPLE.herschel_h.links.some(l => l.url === 'https://www.ancestry.com/search/collections/8679/records/357080'));
  ['boruch_gw', 'max_shamep', 's_shapira'].forEach(id => {
    assert.match(PEOPLE[id].notes, /Family origin Shepetovka, Ukraine/);
    assert.match(PEOPLE[id].notes, /Wartime Town History \(Community Context\): Shepetovka/);
    assert.ok(!(PEOPLE[id].links || []).some(l => /yadvashem/i.test(l.url)));
  });
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  assert.ok(jerry.people.boruch_gw && jerry.people.max_shamep && jerry.people.s_shapira);
  const blob = JSON.stringify({ PEOPLE, COUPLES, CLIPPINGS });
  assert.doesNotMatch(blob, /\u2014/);
});

test('every person is connected to Max', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  Object.keys(PEOPLE).forEach(id => {
    assert.ok(F.findPath(G, 'max', id), `${id} is not connected to Max`);
  });
});

test('Dec 26 primary records and verified downward relatives', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const term = id => F.describe(G, PEOPLE, 'max', id).term;
  assert.strictEqual(PEOPLE.fanny_sol.name, 'Fanny (Kraiselman) Gerstein');
  assert.strictEqual(PEOPLE.fanny_sol.died, 'Jan 21, 1967, St. Louis, Missouri');
  assert.deepStrictEqual([...G.parents.fanny_sol], ['avraham_kraiselman']);
  assert.strictEqual(PEOPLE.fanny_e.name, 'Fanny (Slivko) Eisenberg');
  assert.strictEqual(PEOPLE.fanny_e.born, 'Mar 20, 1883, Lipkach, Russia');
  assert.strictEqual(PEOPLE.fanny_e.died, 'Jan 19, 1969, St. Louis, Missouri');
  assert.deepStrictEqual([...G.parents.fanny_e].sort(), ['ada_e', 'nissan_e']);
  assert.strictEqual(PEOPLE.nissan_e.name, 'Nisel (Nissan) Slivko');
  assert.strictEqual(PEOPLE.ada_e.name, 'Ada');
  assert.strictEqual(PEOPLE.joseph_e.born, 'May 15, 1886, Zhytomyr (Jitomir), Ukraine');
  assert.strictEqual(PEOPLE.joseph_e.died, 'Oct 5, 1948, St. Louis, Missouri');
  assert.match(PEOPLE.joseph_e.notes, /Joizip Gersh-Leibovitch Aizenberg/);
  assert.match(PEOPLE.joseph_e.notes, /Noyes, Minnesota/);
  assert.match(PEOPLE.joseph_e.notes, /April 19, 1939/);
  assert.strictEqual(PEOPLE.sarah_e.born, 'Jan 23, 1912, Russia');
  assert.strictEqual(PEOPLE.sam_gerstein.born, 'Oct 10, 1884, Kornitza, Volhynia (Wolin)');
  assert.strictEqual(PEOPLE.sam_gerstein.died, 'Apr 6, 1927, St. Louis, Missouri');
  assert.strictEqual(PEOPLE.sam_gerstein.former, 'Schmuel Gerstein');
  assert.match(PEOPLE.sam_gerstein.notes, /Awa Maru/);
  assert.strictEqual(PEOPLE.sidney_g.born, 'Feb 16, 1910');
  assert.strictEqual(PEOPLE.gedalyah_w.born, 'Aug 10, 1869, Rakov (Rukuv), Poland');
  assert.strictEqual(PEOPLE.gedalyah_w.died, 'Aug 31, 1934, St. Louis, Missouri');
  assert.match(PEOPLE.gedalyah_w.notes, /Aquitania/);
  assert.strictEqual(PEOPLE.sonya_k.died, 'May 20, 1934, St. Louis, Missouri');
  assert.match(PEOPLE.mamceia_r.notes, /Rosa Beldovich/);
  assert.strictEqual(term('avraham_kraiselman'), '3rd great-grandfather');
  assert.strictEqual(term('ada_e'), '3rd great-grandmother');

  assert.strictEqual(PEOPLE.sally_gerstein.name, 'Sally Ann (Gerstein) Helfer');
  assert.strictEqual(PEOPLE.sally_gerstein.died, 'Jul 31, 2019, Los Angeles, California');
  assert.deepStrictEqual([...G.parents.david_weinhaus].sort(), ['gedalyah_w', 'sonya_k']);
  assert.deepStrictEqual([...G.parents.fred_weinhaus].sort(), ['david_weinhaus', 'faye_weinhaus']);
  assert.deepStrictEqual([...G.parents.larry_weinhaus].sort(), ['david_weinhaus', 'faye_weinhaus']);
  assert.ok(!PEOPLE.fred_weinhaus.notes.includes('ImageMagick'));
  assert.deepStrictEqual([...G.parents.mark_levison].sort(), ['dorothy_leitman', 'jules_levison']);
  assert.deepStrictEqual([...G.parents.mariah_levison].sort(), ['christina_usher', 'mark_levison']);
  assert.deepStrictEqual([...G.parents.matthew_levison].sort(), ['marilyn_levison', 'marty_levison']);
  assert.deepStrictEqual([...G.parents.barry_kling].sort(), ['marian_king', 'norman_kling']);
  assert.strictEqual(PEOPLE.marian_king.died, 'Sep 14, 2021, Arlington, Virginia');
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'doris_r' && c[1] === 'ellen_berger')[2], ['marci_nemhauser', 'stephen_berger', 'barbara_berger']);
  assert.deepStrictEqual([...G.parents.jennifer_nemhauser].sort(), ['marci_nemhauser', 'robert_nemhauser']);
  assert.deepStrictEqual([...G.parents.catherine_dale].sort(), ['barbara_berger', 'berne_jackson']);
  assert.deepStrictEqual([...G.parents.robert_cahners].sort(), ['helene_cahners', 'norman_c']);
  assert.deepStrictEqual([...G.parents.amy_cahners].sort(), ['sue_cahners', 'walter_c']);
  assert.deepStrictEqual([...G.parents.nicole_hunter], ['amy_cahners']);
  assert.deepStrictEqual([...G.parents.samantha_gillies].sort(), ['andrew_gillies', 'catherine_cahners']);
  assert.deepStrictEqual([...G.parents.john_harpel].sort(), ['louise_harpel', 'peter_petach']);
  assert.strictEqual(PEOPLE.peter_petach.name, 'Peter Cahners Harpel');
  assert.deepStrictEqual([...G.parents.jeremy_kapstein].sort(), ['gladys_kapstein', 'stevens_k']);
  assert.deepStrictEqual([...G.parents.molly_cote].sort(), ['deborah_bronitsky', 'leonard_bronitsky']);
  assert.deepStrictEqual([...G.parents.zachary_kapstein], ['daniel_kapstein']);
  assert.deepStrictEqual([...G.parents.garrett_barter].sort(), ['mark_hoffman', 'susan_barter']);
  assert.deepStrictEqual([...G.parents.mickey_barter].sort(), ['mark_hoffman', 'susan_barter']);
  assert.deepStrictEqual([...G.spouses.ian_gard].sort(), ['anath_gard', 'marsha_b']);
  assert.deepStrictEqual([...G.parents.michael_diamond].sort(), ['jane_diamond', 'steve_diamond']);
  assert.strictEqual(PEOPLE.felicia_diamond.name, 'Felicia (Diamond) Bloom');
  assert.ok(!PEOPLE.arthur_w.notes);
  assert.ok(!Object.values(PEOPLE).some(p => /WinnCompanies|fmwconcepts|Fred Weinhaus, Ph/.test(p.notes || '')));
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  assert.ok(jerry.people.david_weinhaus && jerry.people.mark_levison && jerry.people.sally_gerstein && jerry.people.avraham_kraiselman);
  assert.ok(!honey.people.david_weinhaus && !honey.people.mark_levison && !honey.people.avraham_kraiselman);
  assert.ok(honey.people.marci_nemhauser && honey.people.amy_cahners && honey.people.jeremy_kapstein && honey.people.garrett_barter);
  assert.ok(!jerry.people.marci_nemhauser && !jerry.people.amy_cahners && !jerry.people.garrett_barter);
  assert.strictEqual(term('david_weinhaus'), '2nd great-uncle');
  assert.strictEqual(term('fred_weinhaus'), '1st cousin twice removed');
  assert.strictEqual(term('jeremy_kapstein'), '1st cousin twice removed');
  assert.strictEqual(term('molly_cote'), '2nd cousin once removed');
});

test('Dec 26 Ancestry sweep primary records', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const term = id => F.describe(G, PEOPLE, 'max', id).term;
  assert.strictEqual(PEOPLE.herschel_h.born, 'Mar 21, 1891, Dorashna, Russia');
  assert.strictEqual(PEOPLE.herschel_h.former, 'Gochrach');
  assert.match(PEOPLE.herschel_h.notes, /Hersch Gochroch/);
  assert.match(PEOPLE.herschel_h.notes, /June 1910/);
  assert.match(PEOPLE.herschel_h.notes, /December 17, 1919/);
  assert.strictEqual(PEOPLE.hoffman_gf.name, 'Meir Shmuel');
  assert.strictEqual(PEOPLE.hoffman_gm.name, 'Grischerl Gochrach');
  assert.strictEqual(PEOPLE.murray.born, 'Apr 15, 1924, Denver, Colorado');
  assert.doesNotMatch(JSON.stringify(PEOPLE.murray), /1922/);
  assert.strictEqual(PEOPLE.max_kapstein.born, 'Mar 21, 1868, Berdichev, Kiev');
  assert.strictEqual(PEOPLE.max_kapstein.died, 'Apr 11, 1944, Providence, Rhode Island');
  assert.strictEqual(PEOPLE.rose_kapstein.name, 'Rose (Manes) Kapstein');
  assert.strictEqual(PEOPLE.joseph_mortlie.name, 'Joseph Mortlie Kapstein');
  assert.strictEqual(PEOPLE.sarah_shainkin.name, 'Sarah Shainkin');
  assert.ok(!PEOPLE.abraham_k && !PEOPLE.dora_l);
  assert.deepStrictEqual([...G.parents.max_kapstein].sort(), ['joseph_mortlie', 'sarah_shainkin']);
  assert.strictEqual(term('joseph_mortlie'), '3rd great-grandfather');
  assert.strictEqual(term('sarah_shainkin'), '3rd great-grandmother');
  assert.strictEqual(PEOPLE.charles_r.former, 'Charles Kaprel Kapstein');
  assert.match(PEOPLE.charles_r.notes, /Boston in 1921/);
  assert.match(PEOPLE.charles_r.notes, /Oceanside Village/);
  assert.doesNotMatch(PEOPLE.charles_r.notes, /1919/);
  assert.strictEqual(PEOPLE.minnie_c.born, 'Oct 1897, Russia');
  assert.match(PEOPLE.minnie_c.notes, /Connors/);
  assert.match(PEOPLE.minnie_c.notes, /Cahners/);
  assert.match(PEOPLE.minnie_c.notes, /born at sea/);
  assert.match(PEOPLE.minnie_c.notes, /Boston in 1921/);
  assert.doesNotMatch(PEOPLE.minnie_c.notes, /1919/);
  assert.match(PEOPLE.sam_gerstein.notes, /accidental drowning/);
  assert.match(PEOPLE.sam_gerstein.notes, /Egg candler/);
  assert.match(PEOPLE.fanny_sol.notes, /Rouses Point/);
  assert.match(PEOPLE.sidney_g.notes, /August 31, 1926/);
  assert.strictEqual(PEOPLE.sol.died, 'Jan 22, 1965, St. Louis, Missouri');
  assert.match(PEOPLE.sol.notes, /no known relation/);
  assert.match(PEOPLE.joseph_e.notes, /A4477660/);
  assert.match(PEOPLE.sarah_e.notes, /systemic lupus/);
  assert.match(PEOPLE.gedalyah_w.notes, /sailed alone/);
  assert.match(PEOPLE.sonya_k.notes, /Franconia/);
  assert.match(PEOPLE.sonya_k.notes, /Bejla Berdowska/);
  assert.strictEqual(PEOPLE.david_weinhaus.born, 'May 16, 1916, Lida, Poland');
  assert.match(PEOPLE.frank_gw.notes, /6431 Cates Ave/);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  assert.ok(honey.people.joseph_mortlie && honey.people.sarah_shainkin && honey.people.hoffman_gf && honey.people.hoffman_gm);
  assert.ok(!jerry.people.joseph_mortlie && !jerry.people.hoffman_gf);
  assert.ok(jerry.people.david_weinhaus && jerry.people.sam_gerstein && jerry.people.joseph_e);
});

test('Dec 26 Wave 3 St. Louis primary records', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const G = F.buildGraph(PEOPLE, COUPLES);
  const term = id => F.describe(G, PEOPLE, 'max', id).term;
  assert.match(PEOPLE.sam_gerstein.notes, /1110 Franklin Ave/);
  assert.match(PEOPLE.sam_gerstein.notes, /December 2, 1926/);
  assert.match(PEOPLE.sam_gerstein.notes, /1405A Burd Ave/);
  assert.match(PEOPLE.sam_gerstein.notes, /Mary St/);
  assert.match(PEOPLE.sam_gerstein.notes, /Coroner Bopp/);
  assert.match(PEOPLE.sam_gerstein.notes, /12904/);
  assert.ok(PEOPLE.sam_gerstein.links.some(l => l.url === 'sam-gerstein/'));
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'sam-gerstein', 'index.html')));
  const page = fs.readFileSync(path.join(__dirname, '..', 'sam-gerstein', 'index.html'), 'utf8');
  assert.match(page, /The Mystery of Sam Gerstein/);
  assert.doesNotMatch(page, /\u2014/);
  assert.doesNotMatch(page, /unconfirmed/i);
  assert.strictEqual(PEOPLE.leah_w.died, 'Apr 20, 1949, University City, Missouri');
  assert.match(PEOPLE.leah_w.notes, /17973/);
  assert.match(PEOPLE.leah_w.notes, /515 N\. North & South Rd/);
  assert.match(PEOPLE.leah_w.notes, /Carcinoma of Ovary/);
  assert.match(PEOPLE.leah_w.notes, /Gdalia Weinhaus and Sosia Kazdan/);
  assert.match(PEOPLE.fanny_sol.notes, /March 24, 1937/);
  assert.match(PEOPLE.fanny_sol.notes, /5718 Waterman/);
  assert.match(PEOPLE.fanny_sol.notes, /1241 North Kingshighway/);
  assert.match(PEOPLE.sol.notes, /March 1937/);
  assert.match(PEOPLE.esther_handsher.notes, /David Handsher in that notice is her son/);
  assert.match(PEOPLE.esther_handsher.notes, /Only Esther died on March 20, 1973/);
  assert.doesNotMatch(PEOPLE.esther_handsher.notes, /both died|double death|simultaneous/i);
  assert.strictEqual(PEOPLE.david_handsher.born, 'Aug 11, 1948');
  assert.match(PEOPLE.david_handsher.notes, /Son of Esther/);
  assert.doesNotMatch(PEOPLE.david_handsher.notes, /Husband of Esther/);
  assert.deepStrictEqual([...G.parents.david_handsher], ['esther_handsher']);
  assert.deepStrictEqual([...G.spouses.esther_handsher], []);
  assert.strictEqual(term('david_handsher'), '1st cousin twice removed');
  assert.strictEqual(PEOPLE.david_handsher.rel, '1ST COUSIN TWICE REMOVED');
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  assert.ok(jerry.people.david_handsher && jerry.people.sam_gerstein && jerry.people.leah_w);
  assert.ok(!honey.people.david_handsher && !honey.people.sam_gerstein && !honey.people.leah_w);
  const blob = JSON.stringify({ PEOPLE, COUPLES, CLIPPINGS });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(JSON.stringify({
    sam: PEOPLE.sam_gerstein, leah: PEOPLE.leah_w, fanny: PEOPLE.fanny_sol,
    sol: PEOPLE.sol, esther: PEOPLE.esther_handsher, david: PEOPLE.david_handsher
  }), /unconfirmed/i);
});

test('Dec 26 Wave 4 Ancestry records and Honey notes', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const scans = [
    'clippings/ben-kala-greenwald-frank-household-1930-census-gilmore-ave.jpg',
    'clippings/sidney-gerstein-wwii-draft-card-1940.jpg',
    'clippings/sidney-feiga-gerstein-1930-census-easton-ave.jpg',
    'clippings/sidney-sarah-gerstein-household-1940-census-kingsbury.jpg',
    'clippings/sidney-sarah-gerstein-household-1950-census-university-city.jpg',
    'clippings/benjamin-esther-tokarsky-household-1910-census-denver-arapahoe-st.jpg',
    'clippings/esther-tokarsky-widowed-1930-census-denver-champa-st.jpg',
    'clippings/charles-reeves-kapstein-wwi-draft-card-1917-providence.jpg',
    'clippings/charles-manes-reeves-wwii-draft-card-1942-providence.jpg'
  ];
  scans.forEach(file => {
    assert.ok(fs.existsSync(path.join(__dirname, '..', file)), file);
    assert.ok(CLIPPINGS.some(c => c.image_file === file), file);
  });
  assert.match(PEOPLE.boruch_gw.notes, /5205 Gilmore Ave/);
  assert.match(PEOPLE.boruch_gw.notes, /Greenauld/);
  assert.match(PEOPLE.keila_f.notes, /Kaller/);
  assert.match(PEOPLE.frank_gw.notes, /5205 Gilmore Ave/);
  assert.match(PEOPLE.sidney_g.notes, /March 10, 1910/);
  assert.match(PEOPLE.sidney_g.notes, /Rozelle Inc/);
  assert.match(PEOPLE.sidney_g.notes, /5791 Kingsbury/);
  assert.match(PEOPLE.sidney_g.notes, /Chamberlain/);
  assert.strictEqual(PEOPLE.sidney_g.born, 'Feb 16, 1910');
  assert.match(PEOPLE.fanny_sol.notes, /Faren/);
  assert.match(PEOPLE.benjamin_t.notes, /2715 Arapahoe/);
  assert.match(PEOPLE.esther_s.notes, /2514 Champa/);
  assert.match(PEOPLE.esther_s.notes, /Sunshine\/Ginsberg/);
  assert.match(PEOPLE.esther_s.notes, /member-tree lead rather than a primary document/);
  assert.match(PEOPLE.rose_t.notes, /member-tree lead rather than a primary document/);
  assert.strictEqual(PEOPLE.rose_t.born, 'Feb 5, 1896, Brooklyn, New York');
  assert.match(PEOPLE.charles_r.notes, /Charles Reeves Kapstein/);
  assert.match(PEOPLE.charles_r.notes, /Charles Manes Reeves/);
  assert.match(PEOPLE.charles_r.notes, /volume 1, page 123/);
  assert.match(PEOPLE.eleanor.notes, /Oceanside Village/);
  assert.match(PEOPLE.eleanor.notes, /born at sea/);
  assert.match(PEOPLE.samuel_c.notes, /1921 Boston marriage/);
  assert.doesNotMatch(PEOPLE.samuel_c.notes, /1919/);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  assert.ok(honey.people.charles_r && honey.people.minnie_c && honey.people.rose_t && honey.people.esther_s);
  assert.ok(!honey.people.sidney_g && !honey.people.boruch_gw);
  assert.ok(jerry.people.sidney_g && jerry.people.boruch_gw && jerry.people.sarah_e);
  assert.ok(!jerry.people.charles_r && !jerry.people.rose_t);
  const blob = JSON.stringify({
    charles: PEOPLE.charles_r, minna: PEOPLE.minnie_c, eleanor: PEOPLE.eleanor,
    rose: PEOPLE.rose_t, esther: PEOPLE.esther_s, sidney: PEOPLE.sidney_g,
    boruch: PEOPLE.boruch_gw, clips: CLIPPINGS.filter(c => scans.includes(c.image_file))
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Dec 26 Waves 5 to 7 primary records', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const scans = [
    'clippings/charles-kapstein-minna-connors-boston-marriage-register-1921-no1592-fs.jpg',
    'clippings/charles-kapstein-minna-connors-marriage-license-1921-boston-fs.jpg',
    'clippings/charles-reeves-old-orchard-beach-1938-06-04-portland-press-herald-p1.jpg',
    'clippings/charles-reeves-old-orchard-beach-1938-06-04-portland-press-herald-p2.png',
    'clippings/celia-minnie-connors-1920-census-stoughton-pearl-st.jpg',
    'clippings/boruch-grinwald-family-ss-lapland-manifest-1921-03-28-p120.jpg',
    'clippings/samuel-bertha-greenwald-1920-census-st-louis-dickson-st.jpg',
    'clippings/A-weinhaus-lida-sejm-voters-1921.png',
    'clippings/cantor-gdalia-weinhaus-funeral-1934-09-01-st-louis-post-dispatch-p5.png',
    'clippings/A-berdowski-lida-revision-lists.png',
    'clippings/jri-poland-berdowski-lodz-survivors-1939-address-lida.png',
    'clippings/joseph-fanny-eisenberg-1931-canada-census-winnipeg-fs.jpg',
    'clippings/sidney-gerstein-rozelle-inc-new-corporations-1963-01-17-st-louis-globe-democrat-p10.png',
    'clippings/benjamin-esther-takarsky-1900-census-manhattan-pitt-st.jpg',
    'clippings/benjamin-ethel-lokarsky-tokarsky-1920-census-denver-curtis-st.jpg',
    'clippings/benjamin-tokarsky-headstone-bg-178691650.jpeg',
    'clippings/esther-tokarsky-obit-ijn-1940-04-19-viewer.png',
    'clippings/rose-hoffman-obit-ijn-1981-03-13-viewer.png',
    'clippings/harry-hoffman-deaths-ijn-1964-01-03-viewer.png',
    'clippings/C-tokarski-lomza-yizkor-index.png'
  ];
  scans.forEach(file => {
    assert.ok(fs.existsSync(path.join(__dirname, '..', file)), file);
    assert.ok(CLIPPINGS.some(c => c.image_file === file), file);
  });
  assert.ok(!fs.existsSync(path.join(__dirname, '..', 'clippings/fannie-eisenberg-nee-slivko-mo-death-cert-1969.jpg')));
  assert.ok(!fs.existsSync(path.join(__dirname, '..', 'clippings/samuel-gerstein-death-mystery-1927-04-10-st-louis-post-dispatch-p3.png')));
  assert.match(PEOPLE.minnie_c.notes, /April 9, 1921/);
  assert.match(PEOPLE.minnie_c.notes, /Portia Law School/);
  assert.match(PEOPLE.minnie_c.notes, /Marine Register/);
  assert.match(PEOPLE.charles_r.notes, /Max J. Kapstein and Rose Manes/);
  assert.match(PEOPLE.charles_r.notes, /Joseph A. Cahalan/);
  assert.strictEqual(PEOPLE.samuel_c.died, 'Feb 24, 1910, Stoughton, Massachusetts');
  assert.match(PEOPLE.samuel_c.notes, /Roxbury/);
  assert.doesNotMatch(PEOPLE.samuel_c.notes, /suffocat|cremat|fire/i);
  assert.match(PEOPLE.celia_c.notes, /546 Pearl/);
  assert.match(PEOPLE.boruch_gw.notes, /SS Lapland/);
  assert.match(PEOPLE.boruch_gw.notes, /March 28, 1921/);
  assert.match(PEOPLE.frank_gw.notes, /SS Kroonland/);
  assert.match(PEOPLE.frank_gw.notes, /SS Lapland/);
  assert.match(PEOPLE.samuel_gw.notes, /2945 Dickson/);
  assert.match(PEOPLE.gedalyah_w.notes, /Krzywa 27/);
  assert.match(PEOPLE.bela_berdowski.notes, /Ajzyk/);
  assert.match(PEOPLE.joseph_e.notes, /568 Aberdeen/);
  assert.match(PEOPLE.sidney_g.notes, /Rozelle Inc/);
  assert.match(PEOPLE.sidney_g.notes, /268 South Fourth/);
  assert.match(PEOPLE.benjamin_t.notes, /25 Pitt/);
  assert.match(PEOPLE.benjamin_t.notes, /15 Nisan 5687/);
  assert.match(PEOPLE.benjamin_t.notes, /see Toker/);
  assert.match(PEOPLE.esther_s.notes, /Meyer Silverman/);
  assert.match(PEOPLE.esther_s.notes, /4 Nisan 5700/);
  assert.strictEqual(PEOPLE.rose_t.born, 'Feb 5, 1896, Brooklyn, New York');
  assert.match(PEOPLE.rose_t.notes, /24th Street Shul/);
  assert.match(PEOPLE.herschel_h.notes, /5035 East Severn/);
  assert.strictEqual(PEOPLE.herschel_h.born, 'Mar 21, 1891, Dorashna, Russia');
  assert.ok(PEOPLE.sam_gerstein.links.some(l => l.url === 'sam-gerstein/'));
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  assert.ok(honey.people.minnie_c && honey.people.rose_t && honey.people.benjamin_t);
  assert.ok(jerry.people.boruch_gw && jerry.people.bela_berdowski && jerry.people.joseph_e);
  const blob = JSON.stringify({
    minna: PEOPLE.minnie_c, charles: PEOPLE.charles_r, samuel: PEOPLE.samuel_c,
    boruch: PEOPLE.boruch_gw, rose: PEOPLE.rose_t, esther: PEOPLE.esther_s,
    clips: CLIPPINGS.filter(c => scans.includes(c.image_file))
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Emma Hoffman LinkedIn profile details', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  assert.strictEqual(PEOPLE.emma_h.name, 'Emma Hoffman');
  assert.deepStrictEqual(G.parents.emma_h, ['hugh_h']);
  assert.ok(!PEOPLE.emma_h.born);
  assert.match(PEOPLE.emma_h.notes, /NetJets Europe/);
  assert.match(PEOPLE.emma_h.notes, /February 2026/);
  assert.match(PEOPLE.emma_h.notes, /American Airlines/);
  assert.match(PEOPLE.emma_h.notes, /Textron Aviation/);
  assert.match(PEOPLE.emma_h.notes, /Bell Flight/);
  assert.match(PEOPLE.emma_h.notes, /Miami University/);
  assert.match(PEOPLE.emma_h.notes, /Emerging Technology in Business and Design/);
  assert.match(PEOPLE.emma_h.notes, /Orono Senior High School/);
  assert.match(PEOPLE.emma_h.notes, /Brad Greenwald and Rachel Greenwald/);
  assert.ok(PEOPLE.emma_h.links.some(l => l.url === 'https://www.linkedin.com/in/emma-hoffman21/'));
  assert.deepStrictEqual(PEOPLE.emma_h.sources, ['LinkedIn']);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  assert.ok(honey.people.emma_h && honey.people.hugh_h);
  assert.ok(!jerry.people.emma_h && !jerry.people.hugh_h);
  const blob = JSON.stringify(PEOPLE.emma_h);
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Dec 27 WWI military records for Tokarsky and Greenwald', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const has = (id, url) => PEOPLE[id].links.some(l => l.url === url);
  assert.match(PEOPLE.harry_t.notes, /Harry Goldie Tokarsky/);
  assert.match(PEOPLE.harry_t.notes, /February 13, 1918/);
  assert.match(PEOPLE.harry_t.notes, /Mare Island Navy Yard/);
  assert.match(PEOPLE.harry_t.notes, /Cavite Naval Station/);
  assert.match(PEOPLE.harry_t.notes, /American Legation, Peking/);
  assert.match(PEOPLE.harry_t.notes, /39th Company, Marine Detachment/);
  assert.match(PEOPLE.harry_t.notes, /Mountain Reserve Division/);
  assert.match(PEOPLE.harry_t.notes, /1026 17th Street, Denver/);
  assert.match(PEOPLE.harry_t.notes, /confirm Murray Hoffman's 2004 memoir/);
  assert.doesNotMatch(PEOPLE.harry_t.notes, /Official service records have not yet been located/);
  assert.ok(has('harry_t', 'https://www.ancestry.com/search/collections/5442/records/38859'));
  assert.ok(has('harry_t', 'https://www.ancestry.com/search/collections/1089/records/1227582'));
  assert.strictEqual(PEOPLE.sam_t.born, 'Aug 1, 1892, New York');
  assert.match(PEOPLE.sam_t.notes, /Seaman 2d Class, U.S. Navy/);
  assert.match(PEOPLE.sam_t.notes, /August 1, 1892 in New York/);
  assert.match(PEOPLE.sam_t.notes, /2523 Curtis St., Denver/);
  assert.match(PEOPLE.sam_t.notes, /Samuel to Karsky/);
  assert.match(PEOPLE.sam_t.notes, /Mrs. Shirley Bloom/);
  assert.doesNotMatch(PEOPLE.sam_t.notes, /Official service records have not yet been located/);
  assert.ok(has('sam_t', 'https://www.ancestry.com/search/collections/5442/records/38826'));
  assert.ok(has('sam_t', 'https://www.ancestry.com/search/collections/6482/records/18755125'));
  assert.ok(has('sam_t', 'https://www.ancestry.com/search/collections/1002/records/17603841'));
  assert.strictEqual(PEOPLE.samuel_gw.born, 'Nov 28, 1896, Russia');
  assert.strictEqual(PEOPLE.samuel_gw.died, 'Jul 23, 1959');
  assert.match(PEOPLE.samuel_gw.notes, /November 28, 1896 in Russia/);
  assert.match(PEOPLE.samuel_gw.notes, /January 3, 1919/);
  assert.match(PEOPLE.samuel_gw.notes, /2724 Stoddard/);
  assert.match(PEOPLE.samuel_gw.notes, /Beckie Greenwald/);
  assert.match(PEOPLE.samuel_gw.notes, /Ever in U.S. Armed Forces as Yes, for WWI/);
  assert.ok(has('samuel_gw', 'https://www.ancestry.com/search/collections/61861/records/2595064'));
  assert.ok(has('samuel_gw', 'https://www.ancestry.com/search/collections/6482/records/32346075'));
  assert.ok(has('samuel_gw', 'https://www.ancestry.com/search/collections/6061/records/109183295'));
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  assert.ok(honey.people.harry_t && honey.people.sam_t);
  assert.ok(!jerry.people.harry_t && !jerry.people.sam_t);
  assert.ok(jerry.people.samuel_gw);
  assert.ok(!honey.people.samuel_gw);
  assert.strictEqual(F.describe(G, PEOPLE, 'max', 'harry_t').term, '2nd great-uncle');
  assert.strictEqual(F.describe(G, PEOPLE, 'max', 'sam_t').term, '2nd great-uncle');
  const blob = JSON.stringify({
    harry: PEOPLE.harry_t, sam: PEOPLE.sam_t, samuel: PEOPLE.samuel_gw
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Dec 27 Wave 1 Reeves descendant findings', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const term = id => F.describe(G, PEOPLE, 'max', id).term;
  const has = (id, url) => PEOPLE[id].links.some(l => l.url === url);
  const normaUrl = 'https://www.legacy.com/us/obituaries/thewesterlysun/name/norma-rachlin-obituary?id=8285675';
  const bruceUrl = 'https://www.centralmaine.com/2024/09/24/obituarybruce-manning-reeves-2/';
  const bruceNotice = 'https://www.centralmaine.com/2024/10/23/obituarybruce-m-reeves/';
  const williamUrl = 'https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf';
  const shirleyUrl = 'https://www.legacy.com/us/obituaries/hollandsentinel/name/shirley-reeves-obituary?id=10477290';
  const edwardUrl = 'https://brezniakfuneraldirectors.com/obituary-archive/edward-m-berger/';

  assert.strictEqual(PEOPLE.polly_reeves_wife.name, 'Polly Reeves');
  assert.strictEqual(PEOPLE.polly_reeves.name, 'Phoebe Reeves');
  assert.deepStrictEqual([...G.spouses.bruce_r], ['polly_reeves_wife']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'bruce_r')[2], ['polly_reeves', 'charlie_reeves']);
  assert.match(PEOPLE.polly_reeves_wife.notes, /Phoebe Reeves is a separate person/);
  assert.doesNotMatch(PEOPLE.polly_reeves_wife.notes, /polly_reeves/);
  assert.ok(has('polly_reeves_wife', bruceUrl));
  assert.match(PEOPLE.polly_reeves_wife.notes, /https:\/\/www\.centralmaine\.com\/2024\/09\/24\/obituarybruce-manning-reeves-2\//);

  assert.strictEqual(PEOPLE.jenny_rachlin.name, 'Jenny Rachlin');
  assert.deepStrictEqual([...G.spouses.michael_baptista], ['jenny_rachlin']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'michael_baptista' && c[1] === 'jenny_rachlin')[2], []);
  assert.match(PEOPLE.jenny_rachlin.notes, /Michael Rachlin \(Jenny\)/);
  assert.ok(has('jenny_rachlin', normaUrl));

  assert.strictEqual(PEOPLE.john_chapman.name, 'John Chapman');
  assert.deepStrictEqual([...G.spouses.susan_baptista], ['john_chapman']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'susan_baptista' && c[1] === 'john_chapman')[2], []);
  assert.match(PEOPLE.john_chapman.notes, /Susan Chapman \(John\)/);
  assert.ok(has('john_chapman', normaUrl));

  assert.strictEqual(PEOPLE.susan_baptista.name, 'Susan Chapman');
  assert.match(PEOPLE.susan_baptista.notes, /Maiden name Rachlin/);
  assert.match(PEOPLE.susan_baptista.notes, /born about 1952/);
  assert.match(PEOPLE.susan_baptista.notes, /John Chapman/);
  assert.ok(has('susan_baptista', normaUrl));
  assert.strictEqual(term('susan_baptista'), '1st cousin once removed');

  assert.match(PEOPLE.michael_baptista.notes, /born about 1952/);
  assert.match(PEOPLE.michael_baptista.notes, /married David Rachlin in 1950/);
  assert.match(PEOPLE.michael_baptista.notes, /Spouse Jenny/);
  assert.ok(has('michael_baptista', normaUrl));

  assert.match(PEOPLE.norma_r.notes, /four grandchildren/);
  assert.match(PEOPLE.norma_r.notes, /six great-granddaughters/);
  assert.ok(has('norma_r', normaUrl));

  assert.strictEqual(PEOPLE.ellen_reeves.name, 'Ellen Gordon Reeves');
  assert.match(PEOPLE.ellen_reeves.notes, /New York City in 1998/);
  assert.ok(has('ellen_reeves', williamUrl));
  assert.strictEqual(PEOPLE.caroline_r2.name, 'Caroline Beth Reeves');
  assert.match(PEOPLE.caroline_r2.notes, /Boston in 1998/);
  assert.ok(has('caroline_r2', williamUrl));
  assert.strictEqual(PEOPLE.pamela_r.name, 'Pamela Ress Reeves');
  assert.match(PEOPLE.pamela_r.notes, /Washington, DC in 1998/);
  assert.ok(has('pamela_r', williamUrl));

  assert.strictEqual(PEOPLE.shirley_roberts.born, 'Feb 8, 1922, Providence, Rhode Island');
  assert.strictEqual(PEOPLE.shirley_roberts.died, 'Aug 14, 2018');
  assert.match(PEOPLE.shirley_roberts.notes, /Oldest of eleven/);
  assert.match(PEOPLE.shirley_roberts.notes, /Brown University/);
  assert.match(PEOPLE.shirley_roberts.notes, /Saugatuck and Douglas, Michigan/);
  assert.match(PEOPLE.shirley_roberts.notes, /names no spouse or children/);
  assert.ok(has('shirley_roberts', shirleyUrl));
  assert.deepStrictEqual([...G.spouses.shirley_roberts], []);

  assert.strictEqual(PEOPLE.bruce_r.died, 'Sep 15, 2024, Pittston, Maine');
  assert.match(PEOPLE.bruce_r.notes, /age 88/);
  assert.match(PEOPLE.bruce_r.notes, /Elliott Reeves Eliopoulos/);
  assert.match(PEOPLE.bruce_r.notes, /Nicholas, and Tessa/);
  assert.ok(has('bruce_r', bruceUrl));
  assert.ok(has('bruce_r', bruceNotice));
  assert.ok(!PEOPLE.elliott_reeves && !PEOPLE.nicholas_reeves && !PEOPLE.tessa_reeves);

  assert.match(PEOPLE.doris_r.notes, /Isaac Nemhauser/);
  assert.match(PEOPLE.doris_r.notes, /Nathaniel Nemhauser/);
  assert.match(PEOPLE.doris_r.notes, /Russell Berger/);
  assert.match(PEOPLE.doris_r.notes, /Cora Berger/);
  assert.ok(has('doris_r', edwardUrl));
  assert.ok(!PEOPLE.isaac_nemhauser && !PEOPLE.nathaniel_nemhauser && !PEOPLE.russell_berger && !PEOPLE.cora_berger);

  assert.match(PEOPLE.william_r.notes, /James M. Lee/);
  assert.match(PEOPLE.william_r.notes, /Jeffrey Goldberg/);
  assert.match(PEOPLE.william_r.notes, /Talia Ress Goldberg/);
  assert.ok(has('william_r', williamUrl));
  assert.ok(!PEOPLE.james_lee && !PEOPLE.jeffrey_goldberg && !PEOPLE.talia_goldberg);

  assert.ok(!PEOPLE.mitchell_helfer && !PEOPLE.jeffrey_helfer);
  assert.match(PEOPLE.sally_gerstein.notes, /Those stepchildren are not separate people in the tree/);

  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  assert.ok(honey.people.polly_reeves_wife && honey.people.jenny_rachlin && honey.people.john_chapman);
  assert.ok(honey.people.susan_baptista && honey.people.michael_baptista && honey.people.shirley_roberts);
  assert.ok(!jerry.people.polly_reeves_wife && !jerry.people.jenny_rachlin && !jerry.people.john_chapman);
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'polly_reeves_wife'), 'great-aunt by marriage');
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'jenny_rachlin'), "1st cousin once removed's wife");
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'john_chapman'), "1st cousin once removed's husband");

  const blob = JSON.stringify({
    shirley: PEOPLE.shirley_roberts, norma: PEOPLE.norma_r, william: PEOPLE.william_r,
    doris: PEOPLE.doris_r, bruce: PEOPLE.bruce_r, susan: PEOPLE.susan_baptista,
    michael: PEOPLE.michael_baptista, ellen: PEOPLE.ellen_reeves, caroline: PEOPLE.caroline_r2,
    pamela: PEOPLE.pamela_r, polly: PEOPLE.polly_reeves_wife, jenny: PEOPLE.jenny_rachlin,
    john: PEOPLE.john_chapman
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Dec 27 Wave 2 Handsher, Cahners, and Gardenswartz descendants', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const term = id => F.describe(G, PEOPLE, 'max', id).term;
  const has = (id, url) => PEOPLE[id].links.some(l => l.url === url);
  const estherNotice = 'https://www.newspapers.com/image/140227068/';
  const estherLight = 'https://www.newspapers.com/image/303650524/';
  const andrewGrave = 'https://www.findagrave.com/memorial/50284536/andrew_philip-cahners';
  const normanGrave = 'https://www.findagrave.com/memorial/50225333/norman_lee-cahners';
  const pamelaObit = 'https://www.alumniclass.com/kennebunk-high-school-rams-me/in-memory-view/?p=60409';
  const heleneObit = 'https://www.dignitymemorial.com/obituaries/brookline-ma/helene-cahners-kaplan-5297407';
  const marshaObit = 'https://www.ijn.com/marsha-gardenswartz/';
  const noahArticle = 'https://jewishjournal.org/2026/04/30/temple-emanuel-of-newtons-90th-anniversary-fete-is-headlined-by-a-gardenswartz-and-hes-not-the-rabbi/';
  const wesProfile = 'https://www.templeemanuel.com/team/wesley-r-gardenswartz/';
  const jillArticle = 'https://www.jewishboston.com/jill-ebsteins-new-at-my-pace-collection-celebrates-mothers/';
  const leonorArchive = 'https://web.archive.org/web/20231001111219/https://stljewishlight.org/obituaries/leonor-weinhaus/';

  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'esther_handsher' && c[1] === null)[2], ['gary_handsher', 'sandra_handsher', 'david_handsher']);
  assert.deepStrictEqual([...G.parents.gary_handsher], ['esther_handsher']);
  assert.deepStrictEqual([...G.parents.sandra_handsher], ['esther_handsher']);
  assert.strictEqual(term('gary_handsher'), '1st cousin twice removed');
  assert.strictEqual(term('sandra_handsher'), '1st cousin twice removed');
  assert.match(PEOPLE.esther_handsher.notes, /Children Gary, Sandra, and David Handsher are in the tree/);
  assert.doesNotMatch(PEOPLE.esther_handsher.notes, /named here only/);
  assert.ok(has('gary_handsher', estherNotice) && has('gary_handsher', estherLight));
  assert.ok(has('sandra_handsher', estherNotice) && has('sandra_handsher', estherLight));

  assert.strictEqual(PEOPLE.andrew_cahners.born, 'Mar 7, 1946, Massachusetts');
  assert.strictEqual(PEOPLE.andrew_cahners.died, 'Jan 13, 1981, West Roxbury, Massachusetts');
  assert.match(PEOPLE.andrew_cahners.notes, /Andrew Philip Cahners/);
  assert.match(PEOPLE.andrew_cahners.notes, /Adath Jeshurun Cemetery/);
  assert.match(PEOPLE.andrew_cahners.notes, /October 9, 1969/);
  assert.ok(has('andrew_cahners', andrewGrave));
  assert.strictEqual(PEOPLE.elsie_wright_cahners.name, 'Elsie (Wright) Cahners');
  assert.deepStrictEqual([...G.spouses.andrew_cahners], ['elsie_wright_cahners']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'andrew_cahners' && c[1] === 'elsie_wright_cahners')[2], []);
  assert.ok(has('elsie_wright_cahners', andrewGrave));

  assert.strictEqual(PEOPLE.pamela_cahners.name, 'Pamela Jean Timson Cahners');
  assert.strictEqual(PEOPLE.pamela_cahners.died, 'Mar 26, 2013');
  assert.match(PEOPLE.pamela_cahners.notes, /Kennebunk High School class of 1962/);
  assert.match(PEOPLE.pamela_cahners.notes, /Colby College/);
  assert.match(PEOPLE.pamela_cahners.notes, /Married Robert Cahners in 1973/);
  assert.ok(has('pamela_cahners', pamelaObit));
  assert.match(PEOPLE.robert_cahners.notes, /Merill/);
  assert.match(PEOPLE.robert_cahners.notes, /Jared and Kimberly/);
  assert.ok(has('robert_cahners', normanGrave));
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'robert_cahners' && c[1] === 'pamela_cahners')[2], ['jared_cahners', 'kimberly_cahners']);
  assert.deepStrictEqual([...G.parents.jared_cahners].sort(), ['pamela_cahners', 'robert_cahners']);
  assert.deepStrictEqual([...G.parents.kimberly_cahners].sort(), ['pamela_cahners', 'robert_cahners']);
  assert.strictEqual(term('jared_cahners'), '3rd cousin');
  assert.strictEqual(term('kimberly_cahners'), '3rd cousin');
  assert.ok(has('jared_cahners', pamelaObit) && has('jared_cahners', heleneObit));
  assert.ok(has('kimberly_cahners', pamelaObit) && has('kimberly_cahners', heleneObit));

  assert.match(PEOPLE.jill_gard.notes, /Newton resident/);
  assert.match(PEOPLE.jill_gard.notes, /principal of a marketing firm/);
  assert.match(PEOPLE.jill_gard.notes, /raised three children/);
  assert.match(PEOPLE.jill_gard.notes, /her son got married/);
  assert.ok(has('jill_gard', jillArticle));
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'jill_gard' && c[1] === 'steve_ebstein')[2], []);

  assert.match(PEOPLE.wesley_gard.notes, /Nat, Davide, Sam, and Jordana/);
  assert.match(PEOPLE.wesley_gard.notes, /Aya Naira Russo/);
  assert.ok(has('wesley_gard', wesProfile));
  assert.ok(!PEOPLE.aya_russo && !PEOPLE.aya_naira_russo);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'wesley_gard' && c[1] === 'shira_goodman')[2], ['nat_gardenswartz', 'davide_gardenswartz', 'sam_gardenswartz_jr', 'jordana_gardenswartz']);
  assert.strictEqual(PEOPLE.sam_gardenswartz_jr.name, 'Sam Gardenswartz');
  assert.strictEqual(PEOPLE.sam_gardenswartz.name, 'Sam B. Gardenswartz');
  ['nat_gardenswartz', 'davide_gardenswartz', 'sam_gardenswartz_jr', 'jordana_gardenswartz'].forEach(id => {
    assert.deepStrictEqual([...G.parents[id]].sort(), ['shira_goodman', 'wesley_gard']);
    assert.strictEqual(term(id), '3rd cousin');
    assert.ok(has(id, wesProfile));
  });

  assert.match(PEOPLE.ian_gard.notes, /Hillary Gardenswartz of New York/);
  assert.match(PEOPLE.ian_gard.notes, /Shana \(David\) Jacobs of Denver/);
  assert.match(PEOPLE.ian_gard.notes, /Noah Gardenswartz of Atlanta/);
  assert.ok(has('ian_gard', marshaObit));
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'ian_gard' && c[1] === 'marsha_b')[2], ['hillary_gardenswartz', 'shana_jacobs', 'noah_gardenswartz']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'ian_gard' && c[1] === 'anath_gard')[2], []);
  ['hillary_gardenswartz', 'shana_jacobs', 'noah_gardenswartz'].forEach(id => {
    assert.deepStrictEqual([...G.parents[id]].sort(), ['ian_gard', 'marsha_b']);
    assert.strictEqual(term(id), '3rd cousin');
    assert.ok(has(id, marshaObit));
  });
  assert.strictEqual(PEOPLE.shana_jacobs.name, 'Shana (Gardenswartz) Jacobs');
  assert.deepStrictEqual([...G.spouses.shana_jacobs], ['david_jacobs']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'shana_jacobs' && c[1] === 'david_jacobs')[2], []);
  assert.match(PEOPLE.david_jacobs.notes, /Shana \(David\) Jacobs of Denver/);
  assert.ok(has('david_jacobs', marshaObit));
  assert.match(PEOPLE.noah_gardenswartz.notes, /Las Vegas/);
  assert.match(PEOPLE.noah_gardenswartz.notes, /Rabbi Wes/);
  assert.ok(has('noah_gardenswartz', noahArticle));

  assert.match(PEOPLE.leonor_weinhaus.notes, /Previously married to Sidney Salada/);
  assert.match(PEOPLE.leonor_weinhaus.notes, /Sandra Salada Blustein/);
  assert.match(PEOPLE.leonor_weinhaus.notes, /Michael Salada/);
  assert.ok(has('leonor_weinhaus', leonorArchive));
  assert.ok(!PEOPLE.sidney_salada && !PEOPLE.sandra_salada && !PEOPLE.michael_salada && !PEOPLE.sandra_blustein);

  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  assert.ok(honey.people.jared_cahners && honey.people.elsie_wright_cahners && honey.people.hillary_gardenswartz && honey.people.nat_gardenswartz);
  assert.ok(!jerry.people.jared_cahners && !jerry.people.hillary_gardenswartz && !jerry.people.nat_gardenswartz);
  assert.ok(jerry.people.gary_handsher && jerry.people.sandra_handsher && jerry.people.leonor_weinhaus);
  assert.ok(!honey.people.gary_handsher && !honey.people.sandra_handsher);
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'elsie_wright_cahners'), "2nd cousin once removed's wife");
  assert.strictEqual(F.relLabel(G, PEOPLE, 'max', 'david_jacobs'), "3rd cousin's husband");

  const blob = JSON.stringify({
    esther: PEOPLE.esther_handsher, gary: PEOPLE.gary_handsher, sandra: PEOPLE.sandra_handsher,
    andrew: PEOPLE.andrew_cahners, elsie: PEOPLE.elsie_wright_cahners, robert: PEOPLE.robert_cahners,
    pamela: PEOPLE.pamela_cahners, jared: PEOPLE.jared_cahners, kimberly: PEOPLE.kimberly_cahners,
    jill: PEOPLE.jill_gard, wesley: PEOPLE.wesley_gard, ian: PEOPLE.ian_gard,
    hillary: PEOPLE.hillary_gardenswartz, shana: PEOPLE.shana_jacobs, david: PEOPLE.david_jacobs,
    noah: PEOPLE.noah_gardenswartz, nat: PEOPLE.nat_gardenswartz, davide: PEOPLE.davide_gardenswartz,
    sam: PEOPLE.sam_gardenswartz_jr, jordana: PEOPLE.jordana_gardenswartz, leonor: PEOPLE.leonor_weinhaus
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Dec 28 Wave 1 LinkedIn profiles for seven living relatives', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const has = (id, url) => PEOPLE[id].links.some(l => l.url === url);
  const williamUrl = 'https://rijha.org/wp-content/uploads/Obituaries/R/Reeves,%20William%20E..pdf';

  assert.strictEqual(PEOPLE.ellen_reeves.name, 'Ellen Gordon Reeves');
  assert.deepStrictEqual([...G.parents.ellen_reeves].sort(), ['ann_r', 'william_r']);
  assert.ok(!PEOPLE.ellen_reeves.born);
  assert.match(PEOPLE.ellen_reeves.notes, /New York City in 1998/);
  assert.match(PEOPLE.ellen_reeves.notes, /Institutions and Individuals/);
  assert.match(PEOPLE.ellen_reeves.notes, /1994 to present/);
  assert.match(PEOPLE.ellen_reeves.notes, /Can I Wear My Nosering to the Interview/);
  assert.match(PEOPLE.ellen_reeves.notes, /The Hours After Project/);
  assert.match(PEOPLE.ellen_reeves.notes, /The New Press/);
  assert.match(PEOPLE.ellen_reeves.notes, /NYU adjunct/);
  assert.match(PEOPLE.ellen_reeves.notes, /Lincoln School, 1965 to 1979/);
  assert.match(PEOPLE.ellen_reeves.notes, /Harvard College, AB 1983/);
  assert.match(PEOPLE.ellen_reeves.notes, /Harvard Graduate School of Education, EdM 1986/);
  assert.match(PEOPLE.ellen_reeves.notes, /Northeastern University, MA/);
  assert.ok(has('ellen_reeves', williamUrl));
  assert.ok(has('ellen_reeves', 'https://www.linkedin.com/in/ellengordonreeves/'));
  assert.deepStrictEqual(PEOPLE.ellen_reeves.sources, ['Rhode Island Jewish Historical Association', 'LinkedIn']);

  assert.strictEqual(PEOPLE.caroline_r2.name, 'Caroline Beth Reeves');
  assert.deepStrictEqual([...G.parents.caroline_r2].sort(), ['ann_r', 'william_r']);
  assert.ok(!PEOPLE.caroline_r2.born);
  assert.match(PEOPLE.caroline_r2.notes, /Boston in 1998/);
  assert.match(PEOPLE.caroline_r2.notes, /Of Boston, MA/);
  assert.match(PEOPLE.caroline_r2.notes, /Harvard Fairbank Center/);
  assert.match(PEOPLE.caroline_r2.notes, /2011 to present/);
  assert.match(PEOPLE.caroline_r2.notes, /Chinese philanthropy/);
  assert.match(PEOPLE.caroline_r2.notes, /Lincoln School/);
  assert.match(PEOPLE.caroline_r2.notes, /Harvard College, BA 1984/);
  assert.match(PEOPLE.caroline_r2.notes, /Université de Paris III, 1985/);
  assert.match(PEOPLE.caroline_r2.notes, /Harvard University, PhD 1998/);
  assert.ok(has('caroline_r2', williamUrl));
  assert.ok(has('caroline_r2', 'https://www.linkedin.com/in/carolinereeves/'));
  assert.deepStrictEqual(PEOPLE.caroline_r2.sources, ['Rhode Island Jewish Historical Association', 'LinkedIn']);

  assert.strictEqual(PEOPLE.pamela_r.name, 'Pamela Ress Reeves');
  assert.deepStrictEqual([...G.parents.pamela_r].sort(), ['ann_r', 'william_r']);
  assert.ok(!PEOPLE.pamela_r.born);
  assert.match(PEOPLE.pamela_r.notes, /Washington, DC in 1998/);
  assert.match(PEOPLE.pamela_r.notes, /Of Washington, DC/);
  assert.match(PEOPLE.pamela_r.notes, /Brown University Vice Chair and Vice Chancellor/);
  assert.match(PEOPLE.pamela_r.notes, /Reeves Advisory/);
  assert.match(PEOPLE.pamela_r.notes, /2012 to present/);
  assert.match(PEOPLE.pamela_r.notes, /Brown University, BA/);
  assert.match(PEOPLE.pamela_r.notes, /Yale University, MA in International Relations/);
  assert.ok(has('pamela_r', williamUrl));
  assert.ok(has('pamela_r', 'https://www.linkedin.com/in/pamela-reeves-64092a5/'));
  assert.deepStrictEqual(PEOPLE.pamela_r.sources, ['Rhode Island Jewish Historical Association', 'LinkedIn']);

  assert.strictEqual(PEOPLE.kent_pasternak.name, 'Kent Patashnick');
  assert.deepStrictEqual([...G.parents.kent_pasternak].sort(), ['edward_p', 'ruth_robie']);
  assert.ok(!PEOPLE.kent_pasternak.born);
  assert.match(PEOPLE.kent_pasternak.notes, /Cheshire, CT/);
  assert.match(PEOPLE.kent_pasternak.notes, /Software Developer/);
  assert.match(PEOPLE.kent_pasternak.notes, /Skidmore College, BA in Bio-Chemistry/);
  assert.match(PEOPLE.kent_pasternak.notes, /University of New Hampshire School of Law, JD in IP Law/);
  assert.ok(has('kent_pasternak', 'https://www.linkedin.com/in/kent-patashnick-35375056/'));
  assert.deepStrictEqual(PEOPLE.kent_pasternak.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.scott_pasternak.name, 'Scott Patashnick');
  assert.deepStrictEqual([...G.parents.scott_pasternak].sort(), ['edward_p', 'ruth_robie']);
  assert.ok(!PEOPLE.scott_pasternak.born);
  assert.match(PEOPLE.scott_pasternak.notes, /Scott L. Patashnick/);
  assert.match(PEOPLE.scott_pasternak.notes, /Pittsfield, MA/);
  assert.match(PEOPLE.scott_pasternak.notes, /Cabot Scott USA/);
  assert.match(PEOPLE.scott_pasternak.notes, /University of Denver, BSBA in Accounting/);
  assert.match(PEOPLE.scott_pasternak.notes, /University of New Hampshire School of Law, JD in Business and IP/);
  assert.ok(has('scott_pasternak', 'https://www.linkedin.com/in/scott-l-patashnick-58b4576/'));
  assert.deepStrictEqual(PEOPLE.scott_pasternak.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.garrett_barter.name, 'Garrett Barter');
  assert.deepStrictEqual([...G.parents.garrett_barter].sort(), ['mark_hoffman', 'susan_barter']);
  assert.deepStrictEqual([...G.spouses.garrett_barter], ['elke_barter']);
  assert.ok(!PEOPLE.garrett_barter.born);
  assert.match(PEOPLE.garrett_barter.notes, /Garrett \(Elke\) Barter/);
  assert.match(PEOPLE.garrett_barter.notes, /Denver, CO/);
  assert.match(PEOPLE.garrett_barter.notes, /Wind Energy Science/);
  assert.match(PEOPLE.garrett_barter.notes, /National Laboratory of the Rockies/);
  assert.match(PEOPLE.garrett_barter.notes, /MIT/);
  assert.ok(has('garrett_barter', 'https://www.linkedin.com/in/garrettbarter/'));
  assert.deepStrictEqual(PEOPLE.garrett_barter.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.devra_barter.name, 'Devra Barter');
  assert.deepStrictEqual([...G.parents.devra_barter].sort(), ['mark_hoffman', 'susan_barter']);
  assert.deepStrictEqual([...G.spouses.devra_barter], ['justin_neustadter']);
  assert.ok(!PEOPLE.devra_barter.born);
  assert.match(PEOPLE.devra_barter.notes, /Devra \(Justin Neustadter\) Barter/);
  assert.match(PEOPLE.devra_barter.notes, /Denver, CO/);
  assert.match(PEOPLE.devra_barter.notes, /Public health professional at CSTE/);
  assert.match(PEOPLE.devra_barter.notes, /Harvard T.H. Chan School of Public Health/);
  assert.ok(has('devra_barter', 'https://www.linkedin.com/in/devra-barter-aab49b76/'));
  assert.deepStrictEqual(PEOPLE.devra_barter.sources, ['LinkedIn']);

  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  ['ellen_reeves', 'caroline_r2', 'pamela_r', 'kent_pasternak', 'scott_pasternak', 'garrett_barter', 'devra_barter'].forEach(id => {
    assert.ok(honey.people[id], `${id} on Honey tree`);
    assert.ok(!jerry.people[id], `${id} not on Jerry tree`);
  });
  assert.strictEqual(F.describe(G, PEOPLE, 'max', 'ellen_reeves').term, '1st cousin once removed');
  assert.strictEqual(F.describe(G, PEOPLE, 'max', 'garrett_barter').term, '2nd cousin');

  const blob = JSON.stringify({
    ellen: PEOPLE.ellen_reeves, caroline: PEOPLE.caroline_r2, pamela: PEOPLE.pamela_r,
    kent: PEOPLE.kent_pasternak, scott: PEOPLE.scott_pasternak,
    garrett: PEOPLE.garrett_barter, devra: PEOPLE.devra_barter
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Dec 28 Wave 2 LinkedIn profiles for living relatives', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const has = (id, url) => PEOPLE[id].links.some(l => l.url === url);

  assert.strictEqual(PEOPLE.harold_weinhaus.name, 'Harold Weinhaus');
  assert.deepStrictEqual([...G.parents.harold_weinhaus].sort(), ['david_weinhaus', 'faye_weinhaus']);
  assert.deepStrictEqual([...G.spouses.harold_weinhaus], ['margi_weinhaus']);
  assert.ok(!PEOPLE.harold_weinhaus.born);
  assert.match(PEOPLE.harold_weinhaus.notes, /Harold \(Margi\) Weinhaus/);
  assert.match(PEOPLE.harold_weinhaus.notes, /Harry Weinhaus/);
  assert.match(PEOPLE.harold_weinhaus.notes, /Farmington Hills \/ Farmington, MI/);
  assert.match(PEOPLE.harold_weinhaus.notes, /ASC Inc\.\/SVAC/);
  assert.match(PEOPLE.harold_weinhaus.notes, /2003 to present/);
  assert.match(PEOPLE.harold_weinhaus.notes, /Unified Systems/);
  assert.match(PEOPLE.harold_weinhaus.notes, /Engineered Tooling Services/);
  assert.match(PEOPLE.harold_weinhaus.notes, /Lord Corporation/);
  assert.match(PEOPLE.harold_weinhaus.notes, /Budd Company Plastics Division/);
  assert.match(PEOPLE.harold_weinhaus.notes, /Michigan State University/);
  assert.match(PEOPLE.harold_weinhaus.notes, /Joshua Greenwald and Gary Berdowski/);
  assert.ok(has('harold_weinhaus', 'https://www.linkedin.com/in/harry-weinhaus-36229411/'));
  assert.deepStrictEqual(PEOPLE.harold_weinhaus.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.larry_weinhaus.name, 'Larry H. Weinhaus');
  assert.deepStrictEqual([...G.parents.larry_weinhaus].sort(), ['david_weinhaus', 'faye_weinhaus']);
  assert.deepStrictEqual([...G.spouses.larry_weinhaus], ['carolyn_weinhaus']);
  assert.ok(!PEOPLE.larry_weinhaus.born);
  assert.match(PEOPLE.larry_weinhaus.notes, /Pediatric cardiologist/);
  assert.match(PEOPLE.larry_weinhaus.notes, /Verona \/ Madison area, WI/);
  assert.match(PEOPLE.larry_weinhaus.notes, /SSM Health/);
  assert.match(PEOPLE.larry_weinhaus.notes, /retired 2017/);
  assert.ok(has('larry_weinhaus', 'https://health.usnews.com/doctors/larry-weinhaus-387949'));
  assert.ok(has('larry_weinhaus', 'https://www.linkedin.com/in/larry-weinhaus-606b55319/'));
  assert.deepStrictEqual(PEOPLE.larry_weinhaus.sources, ['St. Louis Jewish Light', 'LinkedIn']);

  assert.strictEqual(PEOPLE.fred_weinhaus.name, 'Fred Weinhaus');
  assert.deepStrictEqual([...G.parents.fred_weinhaus].sort(), ['david_weinhaus', 'faye_weinhaus']);
  assert.ok(!PEOPLE.fred_weinhaus.born);
  assert.match(PEOPLE.fred_weinhaus.notes, /Son of David Weinhaus and the late Faye Weinhaus/);
  assert.match(PEOPLE.fred_weinhaus.notes, /Sunnyvale, CA/);
  assert.ok(!PEOPLE.fred_weinhaus.notes.includes('ImageMagick'));
  assert.ok(has('fred_weinhaus', 'https://www.linkedin.com/in/fred-weinhaus-ba4311344/'));
  assert.deepStrictEqual(PEOPLE.fred_weinhaus.sources, ['LinkedIn']);

  assert.ok(!PEOPLE.jaime_weinhaus && !PEOPLE.jaime_wilensky && !PEOPLE.jaime_weinhaus_wilensky);
  assert.match(PEOPLE.david_weinhaus.notes, /Jaime Weinhaus Wilensky/);
  assert.match(PEOPLE.david_weinhaus.notes, /Charlotte, NC/);
  assert.match(PEOPLE.david_weinhaus.notes, /Digital Creator and UX Leader/);
  assert.match(PEOPLE.david_weinhaus.notes, /Southern Company/);
  assert.match(PEOPLE.david_weinhaus.notes, /Michigan State University/);
  assert.match(PEOPLE.david_weinhaus.notes, /not separate people here/);
  assert.ok(has('david_weinhaus', 'https://www.linkedin.com/in/jwilensky/'));
  assert.ok(PEOPLE.david_weinhaus.sources.includes('LinkedIn'));

  assert.strictEqual(PEOPLE.andy_berdowski.name, 'Andy (Andrew) Berdowski');
  assert.deepStrictEqual([...G.parents.andy_berdowski].sort(), ['isaac_berdowski', 'rita_berdowski']);
  assert.deepStrictEqual([...G.spouses.andy_berdowski], ['joelle_berdowski']);
  assert.ok(!PEOPLE.andy_berdowski.born);
  assert.match(PEOPLE.andy_berdowski.notes, /Apex Garment 2000/);
  assert.match(PEOPLE.andy_berdowski.notes, /Andrew Berdowski/);
  assert.match(PEOPLE.andy_berdowski.notes, /Greater Montreal, QC/);
  assert.match(PEOPLE.andy_berdowski.notes, /Traxide Global/);
  assert.match(PEOPLE.andy_berdowski.notes, /November 2011 to present/);
  assert.match(PEOPLE.andy_berdowski.notes, /Garita Enterprises/);
  assert.match(PEOPLE.andy_berdowski.notes, /Beyond the Rack/);
  assert.match(PEOPLE.andy_berdowski.notes, /McGill University/);
  assert.match(PEOPLE.andy_berdowski.notes, /Gary Berdowski/);
  assert.ok(has('andy_berdowski', 'https://www.linkedin.com/in/andrew-berdowski-7823b26/'));
  assert.deepStrictEqual(PEOPLE.andy_berdowski.sources, ['LinkedIn', 'Aunt Suzanne Greenwald']);

  assert.strictEqual(PEOPLE.sarah_berdowski.name, 'Sarah Berdowski');
  assert.deepStrictEqual([...G.parents.sarah_berdowski].sort(), ['alan_berdowski', 'alane_berdowski']);
  assert.ok(!PEOPLE.sarah_berdowski.born);
  assert.match(PEOPLE.sarah_berdowski.notes, /Daughter of Alan Berdowski/);
  assert.match(PEOPLE.sarah_berdowski.notes, /Aunt Suzanne Greenwald \(Dec 2026\)/);
  assert.match(PEOPLE.sarah_berdowski.notes, /Of Canada/);
  assert.match(PEOPLE.sarah_berdowski.notes, /University of Toronto/);
  assert.match(PEOPLE.sarah_berdowski.notes, /Ontario Teachers' Pension Plan/);
  assert.match(PEOPLE.sarah_berdowski.notes, /Gary Berdowski/);
  assert.ok(has('sarah_berdowski', 'https://www.linkedin.com/in/s-berdowski/'));
  assert.deepStrictEqual(PEOPLE.sarah_berdowski.sources, ['LinkedIn', 'Aunt Suzanne Greenwald']);

  assert.strictEqual(PEOPLE.matthew_levison.name, 'Matthew Levison');
  assert.deepStrictEqual([...G.parents.matthew_levison].sort(), ['marilyn_levison', 'marty_levison']);
  assert.deepStrictEqual([...G.spouses.matthew_levison], ['april_levison']);
  assert.ok(!PEOPLE.matthew_levison.born);
  assert.match(PEOPLE.matthew_levison.notes, /Matthew \(April\) Levison/);
  assert.match(PEOPLE.matthew_levison.notes, /President, Delmar Mortgage, St. Louis, MO/);
  assert.deepStrictEqual(PEOPLE.matthew_levison.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.henry_levison.name, 'Henry Levison');
  assert.deepStrictEqual([...G.parents.henry_levison].sort(), ['marilyn_levison', 'marty_levison']);
  assert.deepStrictEqual([...G.spouses.henry_levison], ['jamie_levison']);
  assert.ok(!PEOPLE.henry_levison.born);
  assert.match(PEOPLE.henry_levison.notes, /Henry \(Jamie\) Levison/);
  assert.match(PEOPLE.henry_levison.notes, /EVP and Loan Officer, Delmar Mortgage, Chesterfield, MO/);
  assert.deepStrictEqual(PEOPLE.henry_levison.sources, ['LinkedIn', '2008 Greenwald/Steinberg family roots-trip list']);

  assert.strictEqual(PEOPLE.samantha_levison.name, 'Samantha Levison');
  assert.deepStrictEqual([...G.parents.samantha_levison].sort(), ['christina_usher', 'mark_levison']);
  assert.ok(!PEOPLE.samantha_levison.born);
  assert.match(PEOPLE.samantha_levison.notes, /Librarian, Brentwood Public Library, St. Louis, MO/);
  assert.ok(has('samantha_levison', 'https://www.linkedin.com/in/samantha-levison-b36159198/'));
  assert.deepStrictEqual(PEOPLE.samantha_levison.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.rivkah_reichler.name, 'Rivkah (Rosenberg) Reichler');
  assert.deepStrictEqual([...G.parents.rivkah_reichler].sort(), ['david_rosenberg', 'marci_rosenberg']);
  assert.deepStrictEqual([...G.spouses.rivkah_reichler], ['yehudah_reichler']);
  assert.ok(!PEOPLE.rivkah_reichler.born);
  assert.match(PEOPLE.rivkah_reichler.notes, /Rivkah \(Yehudah\) Reichler/);
  assert.match(PEOPLE.rivkah_reichler.notes, /Student at Saint Louis University/);
  assert.ok(has('rivkah_reichler', 'https://www.linkedin.com/in/rivkah-reichler-91942949/'));
  assert.deepStrictEqual(PEOPLE.rivkah_reichler.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.nancy_cahners.name, 'Nancy L. Cahners');
  assert.deepStrictEqual([...G.parents.nancy_cahners].sort(), ['helene_cahners', 'norman_c']);
  assert.deepStrictEqual([...G.spouses.nancy_cahners], ['arthur_hindman']);
  assert.ok(!PEOPLE.nancy_cahners.born);
  assert.match(PEOPLE.nancy_cahners.notes, /of Brookline/);
  assert.match(PEOPLE.nancy_cahners.notes, /Brookline, MA/);
  assert.match(PEOPLE.nancy_cahners.notes, /Healthcare chaplain/);
  assert.match(PEOPLE.nancy_cahners.notes, /Harvard Medical School/);
  assert.ok(has('nancy_cahners', 'https://www.linkedin.com/in/nancy-cahners-3727187/'));
  assert.deepStrictEqual(PEOPLE.nancy_cahners.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.arthur_hindman.name, 'Arthur Hindman');
  assert.deepStrictEqual([...G.spouses.arthur_hindman], ['nancy_cahners']);
  assert.ok(!PEOPLE.arthur_hindman.born);
  assert.match(PEOPLE.arthur_hindman.notes, /Chestnut Hill \/ Brookline area, MA/);
  assert.match(PEOPLE.arthur_hindman.notes, /Sexton International/);
  assert.match(PEOPLE.arthur_hindman.notes, /July 2010 to present/);
  assert.match(PEOPLE.arthur_hindman.notes, /Cambridge Viscosity/);
  assert.match(PEOPLE.arthur_hindman.notes, /Instron/);
  assert.match(PEOPLE.arthur_hindman.notes, /Harvard Business School, 1997 to 1998/);
  assert.ok(has('arthur_hindman', 'https://www.linkedin.com/in/arthur-hindman-685701/'));
  assert.deepStrictEqual(PEOPLE.arthur_hindman.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.lee_gard.name, 'Lee Gardenswartz');
  assert.deepStrictEqual([...G.parents.lee_gard].sort(), ['nathan_gardenswartz', 'rosyne_g']);
  assert.ok(!PEOPLE.lee_gard.born);
  assert.match(PEOPLE.lee_gard.notes, /Leah Ellen/);
  assert.match(PEOPLE.lee_gard.notes, /Los Angeles, CA/);
  assert.match(PEOPLE.lee_gard.notes, /Emotional Intelligence and Diversity Institute/);
  assert.ok(has('lee_gard', 'https://www.linkedin.com/in/leegardenswartz/'));
  assert.deepStrictEqual(PEOPLE.lee_gard.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.beth_gard.name, 'Beth (Gardenswartz) Ojena');
  assert.deepStrictEqual([...G.parents.beth_gard].sort(), ['nathan_gardenswartz', 'rosyne_g']);
  assert.deepStrictEqual([...G.spouses.beth_gard], ['arthur_ojena']);
  assert.ok(!PEOPLE.beth_gard.born);
  assert.match(PEOPLE.beth_gard.notes, /Beth \(Arthur\) Ojena/);
  assert.match(PEOPLE.beth_gard.notes, /Los Angeles, CA/);
  assert.match(PEOPLE.beth_gard.notes, /Independent Educational Consultant/);
  assert.ok(has('beth_gard', 'https://www.linkedin.com/in/beth-ojena-64a96011/'));
  assert.deepStrictEqual(PEOPLE.beth_gard.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.mary_gard.name, 'Mark Gardenswartz');
  assert.deepStrictEqual([...G.parents.mary_gard].sort(), ['nathan_gardenswartz', 'rosyne_g']);
  assert.deepStrictEqual([...G.spouses.mary_gard], ['brenda_gard']);
  assert.ok(!PEOPLE.mary_gard.born);
  assert.match(PEOPLE.mary_gard.notes, /Mark \(Brenda\) Gardenswartz/);
  assert.match(PEOPLE.mary_gard.notes, /New York, NY/);
  assert.match(PEOPLE.mary_gard.notes, /Physician/);
  assert.ok(has('mary_gard', 'https://www.linkedin.com/in/mark-gardenswartz-76a56911/'));
  assert.deepStrictEqual(PEOPLE.mary_gard.sources, ['LinkedIn']);

  assert.strictEqual(PEOPLE.jill_gard.name, 'Jill (Gardenswartz) Ebstein');
  assert.deepStrictEqual([...G.parents.jill_gard].sort(), ['nathan_gardenswartz', 'rosyne_g']);
  assert.deepStrictEqual([...G.spouses.jill_gard], ['steve_ebstein']);
  assert.ok(!PEOPLE.jill_gard.born);
  assert.match(PEOPLE.jill_gard.notes, /Newton resident/);
  assert.match(PEOPLE.jill_gard.notes, /Boston, MA/);
  assert.match(PEOPLE.jill_gard.notes, /InsideSources/);
  assert.match(PEOPLE.jill_gard.notes, /SizedRight Marketing/);
  assert.match(PEOPLE.jill_gard.notes, /Wharton MBA/);
  assert.ok(has('jill_gard', 'https://www.jewishboston.com/jill-ebsteins-new-at-my-pace-collection-celebrates-mothers/'));
  assert.ok(has('jill_gard', 'https://www.linkedin.com/in/jill-ebstein-9097161/'));
  assert.deepStrictEqual(PEOPLE.jill_gard.sources, ['JewishBoston', 'Jill Ebstein', 'LinkedIn']);

  assert.ok(!PEOPLE.rachel_cahners_coveney && !PEOPLE.phil_cahners && !PEOPLE.phillip_cahners && !PEOPLE.grace_cahners);
  assert.match(PEOPLE.helene_cahners.notes, /Phillip, Rachel/);
  assert.match(PEOPLE.helene_cahners.notes, /does not say which child is the parent of the other grandchildren/);

  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  ['harold_weinhaus', 'larry_weinhaus', 'fred_weinhaus', 'andy_berdowski', 'sarah_berdowski', 'matthew_levison', 'henry_levison', 'samantha_levison', 'rivkah_reichler'].forEach(id => {
    assert.ok(jerry.people[id], `${id} on Jerry tree`);
    assert.ok(!honey.people[id], `${id} not on Honey tree`);
  });
  ['nancy_cahners', 'arthur_hindman', 'lee_gard', 'beth_gard', 'mary_gard', 'jill_gard'].forEach(id => {
    assert.ok(honey.people[id], `${id} on Honey tree`);
    assert.ok(!jerry.people[id], `${id} not on Jerry tree`);
  });
  assert.strictEqual(F.describe(G, PEOPLE, 'max', 'harold_weinhaus').term, '1st cousin twice removed');
  assert.strictEqual(F.describe(G, PEOPLE, 'max', 'nancy_cahners').term, '2nd cousin once removed');
  assert.strictEqual(F.describe(G, PEOPLE, 'max', 'matthew_levison').term, '3rd cousin');

  const blob = JSON.stringify({
    harold: PEOPLE.harold_weinhaus, larry: PEOPLE.larry_weinhaus, fred: PEOPLE.fred_weinhaus,
    david: PEOPLE.david_weinhaus, andy: PEOPLE.andy_berdowski, sarah: PEOPLE.sarah_berdowski,
    matthew: PEOPLE.matthew_levison, henry: PEOPLE.henry_levison, samantha: PEOPLE.samantha_levison,
    rivkah: PEOPLE.rivkah_reichler, nancy: PEOPLE.nancy_cahners, arthur: PEOPLE.arthur_hindman,
    lee: PEOPLE.lee_gard, beth: PEOPLE.beth_gard, mark: PEOPLE.mary_gard, jill: PEOPLE.jill_gard
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Dec 29 Steinberg chart and Baruch family list', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const term = id => F.describe(G, PEOPLE, 'max', id).term;
  assert.strictEqual(Object.keys(PEOPLE).length, 476);
  assert.strictEqual(PEOPLE.chaika_steinberg.name, 'Ida (Chaika) (Greenwald) Steinberg');
  assert.strictEqual(PEOPLE.chaika_steinberg.born, 'abt. 1887');
  assert.strictEqual(PEOPLE.chaika_steinberg.died, '1972');
  assert.strictEqual(PEOPLE.abe_steinberg.name, 'Abraham Steinberg');
  assert.strictEqual(PEOPLE.abe_steinberg.born, 'Aug 22, 1885');
  assert.strictEqual(PEOPLE.abe_steinberg.died, '1974');
  assert.strictEqual(PEOPLE.meyer_gw.born, 'Apr 5, 1911, Shepetivka');
  assert.strictEqual(PEOPLE.meyer_gw.died, '2004');
  assert.strictEqual(PEOPLE.sid_steinberg.born, 'Nov 20, 1913, Shepetivka');
  assert.strictEqual(PEOPLE.esther_rosen.born, 'Dec 28, 1918, Shepetivka');
  assert.deepStrictEqual([...G.parents.hannah_steinberg].sort(), ['linda_hsu', 'marc_steinberg']);
  assert.deepStrictEqual([...G.parents.leo_davis].sort(), ['jon_davis', 'marnie_glovinsky']);
  assert.deepStrictEqual([...G.parents.zachary_fuhrman].sort(), ['laura_julius', 'mark_fuhrman']);
  assert.deepStrictEqual([...G.parents.lorenzo_zucaro].sort(), ['amy_fuhrman', 'louis_zucaro']);
  assert.deepStrictEqual([...G.spouses.anne_rosen].sort(), ['dick_joseph', 'stanley_freedman']);
  assert.deepStrictEqual([...G.parents.elana_freedman].sort(), ['anne_rosen', 'stanley_freedman']);
  assert.deepStrictEqual([...G.parents.lisa_cohan].sort(), ['mimi_rosen', 'robert_cohan']);
  assert.deepStrictEqual([...G.spouses.samuel_gw], ['ray_appleman']);
  assert.deepStrictEqual([...G.parents.dorothy_leitman].sort(), ['ray_appleman', 'samuel_gw']);
  assert.deepStrictEqual([...G.parents.shaya_reichler].sort(), ['rivkah_reichler', 'yehudah_reichler']);
  assert.deepStrictEqual([...G.parents.aria_rosenberg].sort(), ['daniel_rosenberg', 'jessica_rosenberg']);
  assert.deepStrictEqual([...G.parents.asher_rosenberg].sort(), ['daniel_rosenberg', 'jessica_rosenberg']);
  assert.strictEqual(PEOPLE.marilyn_levison.name, 'Marilyn (Mirowitz) Levison');
  assert.deepStrictEqual([...G.spouses.mark_levison].sort(), ['cheryl_levison', 'christina_usher']);
  assert.deepStrictEqual([...G.parents.lila_levison].sort(), ['christina_usher', 'mark_levison']);
  assert.deepStrictEqual([...G.parents.rebecca_kling].sort(), ['barbara_walts', 'barry_kling']);
  assert.deepStrictEqual([...G.parents.sara_kling].sort(), ['barbara_walts', 'barry_kling']);
  assert.deepStrictEqual([...G.spouses.barry_kling].sort(), ['barbara_walts', 'lynne_kling']);
  assert.strictEqual(PEOPLE.lynne_kling.name, 'Lynne (Kottmeier) Kling');
  assert.deepStrictEqual([...G.parents.trevor_reardon].sort(), ['adam_reardon', 'michelle_reardon']);
  assert.deepStrictEqual([...G.parents.jason_reardon].sort(), ['kevin_reardon', 'susan_reardon']);
  assert.deepStrictEqual([...G.parents.anna_hutkins].sort(), ['charla_sandweiss', 'robert_hutkins']);
  assert.deepStrictEqual([...G.spouses.ellen_sandweiss], ['john_riegerix']);
  assert.deepStrictEqual([...G.parents.abbi_sandweiss].sort(), ['david_sandweiss', 'lana_tuck']);
  assert.deepStrictEqual([...G.parents.carli_sandweiss].sort(), ['david_sandweiss', 'lana_tuck']);
  assert.deepStrictEqual([...G.parents.levi_sandweiss].sort(), ['barry_sandweiss', 'dana_friedman']);
  assert.deepStrictEqual([...G.parents.sophie_sandweiss].sort(), ['brent_sandweiss', 'wendy_roemer']);
  assert.strictEqual(PEOPLE.gerrie.born, 'Feb 18, 1938');
  assert.strictEqual(PEOPLE.leif_gw.name, 'Leif Johnson');
  assert.strictEqual(PEOPLE.julie_gw.name, 'Julie Ann (DeBlasi) Greenwald');
  assert.strictEqual(PEOPLE.bluma_gw.born, '1897');
  assert.strictEqual(PEOPLE.bluma_gw.died, '1983');
  assert.strictEqual(PEOPLE.morris_gw.born, 'Feb 25, 1901');
  assert.strictEqual(PEOPLE.morris_gw.died, '1986');
  assert.strictEqual(PEOPLE.belle_erlich.born, '1908');
  assert.strictEqual(PEOPLE.belle_erlich.died, '1967');
  assert.strictEqual(PEOPLE.leah_w.born, '1911');
  assert.strictEqual(PEOPLE.bertha_ketay.born, 'Mar 26, 1912, Peoria, IL');
  assert.match(PEOPLE.keila_f.notes, /Forer/);
  assert.strictEqual(PEOPLE.boruch_gw.died, 'Sep 30, 1936');
  assert.ok(!PEOPLE.boruch_steinberg && !PEOPLE.chana_markman);
  assert.strictEqual(term('hannah_steinberg'), '3rd cousin once removed');
  assert.strictEqual(term('shaya_reichler'), '3rd cousin once removed');
  assert.strictEqual(term('abbi_sandweiss'), '3rd cousin');
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  assert.ok(jerry.people.ivy_steinberg && jerry.people.ray_appleman && jerry.people.trevor_reardon);
  assert.ok(!honey.people.ivy_steinberg && !honey.people.ray_appleman);
  const added = JSON.stringify({
    chaika: PEOPLE.chaika_steinberg, meyer: PEOPLE.meyer_gw, hannah: PEOPLE.hannah_steinberg,
    ray: PEOPLE.ray_appleman, shaya: PEOPLE.shaya_reichler, rebecca: PEOPLE.rebecca_kling,
    abbi: PEOPLE.abbi_sandweiss, gerrieBorn: PEOPLE.gerrie.born, leif: PEOPLE.leif_gw
  });
  assert.doesNotMatch(added, /\u2014/);
  assert.doesNotMatch(added, /unconfirmed/i);
});

test('Dec 29 verified death dates, career bios, and LinkedIn links', () => {
  const has = (id, url) => (PEOPLE[id].links || []).some(l => l.url === url);
  assert.strictEqual(PEOPLE.bernie_steinberg.died, 'Jan 14, 2024');
  assert.match(PEOPLE.bernie_steinberg.notes, /Harvard Hillel/);
  assert.match(PEOPLE.bernie_steinberg.notes, /Zoya/);
  assert.match(PEOPLE.bernie_steinberg.notes, /Adena or Avi/);
  assert.ok(!PEOPLE.zoya && !PEOPLE.zoya_steinberg);
  assert.ok(has('bernie_steinberg', 'https://www.dignitymemorial.com/obituaries/st-louis-mo/bernard-steinberg-11630070'));
  assert.ok(has('bernie_steinberg', 'https://www.jta.org/2024/01/16/obituaries/bernie-steinberg-78-a-harvard-hillel-director-who-promoted-pluralism-and-courted-controversy-to-the-end'));
  assert.ok(has('bernie_steinberg', 'https://www.thecrimson.com/article/2024/2/7/bernie-steinberg-obituary/'));
  assert.strictEqual(PEOPLE.david_sandweiss.died, 'May 2005');
  assert.match(PEOPLE.david_sandweiss.notes, /age 49/);
  assert.match(PEOPLE.david_sandweiss.notes, /Liberty, Missouri/);
  assert.ok(has('david_sandweiss', 'https://www.legacy.com/us/obituaries/kansascity/name/david-sandweiss-obituary?id=4127376'));
  assert.strictEqual(PEOPLE.edna_wool.died, 'Feb 28, 2002');
  assert.ok(has('edna_wool', 'https://www.wikitree.com/wiki/Wool-222'));
  assert.match(PEOPLE.andy_margolis.notes, /Draper and Kramer, Northbrook, IL/);
  assert.ok(has('andy_margolis', 'https://www.linkedin.com/in/andymargolis'));
  assert.match(PEOPLE.anna_hutkins.notes, /Union Bank & Trust, Lincoln, NE/);
  assert.match(PEOPLE.anna_hutkins.notes, /University of Nebraska-Lincoln/);
  assert.ok(has('anna_hutkins', 'https://www.linkedin.com/in/anna-hutkins-57053693'));
  assert.match(PEOPLE.avi_steinberg.notes, /Nonfiction lecturer at the University of Chicago/);
  assert.ok(has('avi_steinberg', 'https://creativewriting.uchicago.edu/people/avi-steinberg'));
  assert.match(PEOPLE.adena_steinberg.notes, /Clinical psychologist in Brooklyn, NY/);
  assert.match(PEOPLE.robert_hutkins.notes, /Emeritus food science professor at the University of Nebraska-Lincoln/);
  assert.match(PEOPLE.ethan_sandweiss.notes, /Public-radio journalist in Bloomington, IN/);
  assert.match(PEOPLE.tara_steinberg.notes, /Actor in Brooklyn, NY/);
  assert.match(PEOPLE.barbara_walts.notes, /Licensed clinical social worker in Columbia, MO/);
  const blob = JSON.stringify({
    bernie: PEOPLE.bernie_steinberg, david: PEOPLE.david_sandweiss, edna: PEOPLE.edna_wool,
    andy: PEOPLE.andy_margolis, anna: PEOPLE.anna_hutkins, avi: PEOPLE.avi_steinberg,
    adena: PEOPLE.adena_steinberg, robert: PEOPLE.robert_hutkins, ethan: PEOPLE.ethan_sandweiss,
    tara: PEOPLE.tara_steinberg, barbara: PEOPLE.barbara_walts
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Dec 29 high-confidence LinkedIn profiles for eight living relatives', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const has = (id, url) => (PEOPLE[id].links || []).some(l => l.url === url);

  assert.strictEqual(PEOPLE.maya_glovinsky.name, 'Maya Glovinsky');
  assert.deepStrictEqual([...G.parents.maya_glovinsky].sort(), ['ben_glovinsky', 'miriam_steinberg']);
  assert.deepStrictEqual([...G.spouses.maya_glovinsky], ['jeff_maley']);
  assert.strictEqual(PEOPLE.maya_glovinsky.born, 'Dec 29, 1979, Carmichael/Sacramento, CA');
  assert.match(PEOPLE.maya_glovinsky.notes, /Husband Jeff Maley/);
  assert.match(PEOPLE.maya_glovinsky.notes, /Greater Sacramento \/ Roseville, CA/);
  assert.match(PEOPLE.maya_glovinsky.notes, /Assistant Store Leader at Crate and Barrel/);
  assert.match(PEOPLE.maya_glovinsky.notes, /Mills College/);
  assert.ok(has('maya_glovinsky', 'https://www.linkedin.com/in/maya-glovinsky/'));
  assert.deepStrictEqual(PEOPLE.maya_glovinsky.sources, ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn']);

  assert.strictEqual(PEOPLE.ivy_steinberg.name, 'Ivy Rachel Steinberg');
  assert.deepStrictEqual([...G.parents.ivy_steinberg].sort(), ['donna_moody', 'phillip_steinberg']);
  assert.deepStrictEqual([...G.spouses.ivy_steinberg], ['jamin_bogi']);
  assert.strictEqual(PEOPLE.ivy_steinberg.born, 'Jan 7, 1980, St. Louis');
  assert.match(PEOPLE.ivy_steinberg.notes, /Husband Jamin Bogi/);
  assert.match(PEOPLE.ivy_steinberg.notes, /2021 Descendants of Boruch Greenwald chart/);
  assert.match(PEOPLE.ivy_steinberg.notes, /Pittsburgh, PA/);
  assert.match(PEOPLE.ivy_steinberg.notes, /Data & Client Support Specialist at MedCom Solutions/);
  assert.match(PEOPLE.ivy_steinberg.notes, /Central Methodist University \(MO\), BA Theater & Music, 1998 to 2002/);
  assert.ok(has('ivy_steinberg', 'https://www.linkedin.com/in/ivy-steinberg-bb017059/'));
  assert.deepStrictEqual(PEOPLE.ivy_steinberg.sources, ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn']);

  assert.strictEqual(PEOPLE.tara_steinberg.name, 'Tara Elizabeth Steinberg');
  assert.deepStrictEqual([...G.parents.tara_steinberg].sort(), ['donna_moody', 'phillip_steinberg']);
  assert.strictEqual(PEOPLE.tara_steinberg.born, 'Jun 15, 1987, Chicago');
  assert.match(PEOPLE.tara_steinberg.notes, /Actor in Brooklyn, NY/);
  assert.match(PEOPLE.tara_steinberg.notes, /New York City Metro Area/);
  assert.match(PEOPLE.tara_steinberg.notes, /Manager of Individual Giving & Donor Communications at Services for the UnderServed/);
  assert.match(PEOPLE.tara_steinberg.notes, /Principal at Tara Steinberg Communications/);
  assert.match(PEOPLE.tara_steinberg.notes, /Rockford University, BA, 2005 to 2009/);
  assert.ok(has('tara_steinberg', 'https://www.linkedin.com/in/tara-steinberg/'));
  assert.deepStrictEqual(PEOPLE.tara_steinberg.sources, ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn']);

  assert.strictEqual(PEOPLE.zachary_fuhrman.name, 'Zachary Charles Fuhrman');
  assert.deepStrictEqual([...G.parents.zachary_fuhrman].sort(), ['laura_julius', 'mark_fuhrman']);
  assert.strictEqual(PEOPLE.zachary_fuhrman.born, 'Mar 13, 2001');
  assert.match(PEOPLE.zachary_fuhrman.notes, /Chicago, IL/);
  assert.match(PEOPLE.zachary_fuhrman.notes, /General Operations Manager at Turin Bicycle Chicago/);
  assert.match(PEOPLE.zachary_fuhrman.notes, /DePaul University, BA, 2019 to 2023/);
  assert.match(PEOPLE.zachary_fuhrman.notes, /MEd, 2024/);
  assert.ok(has('zachary_fuhrman', 'https://www.linkedin.com/in/zacharycfuhrman/'));
  assert.deepStrictEqual(PEOPLE.zachary_fuhrman.sources, ['Ivy Steinberg family chart, 2021', 'LinkedIn']);

  assert.strictEqual(PEOPLE.elana_freedman.name, 'Elana Freedman');
  assert.deepStrictEqual([...G.parents.elana_freedman].sort(), ['anne_rosen', 'stanley_freedman']);
  assert.deepStrictEqual([...G.spouses.elana_freedman], ['andy_margolis']);
  assert.strictEqual(PEOPLE.elana_freedman.born, 'Jul 22, 1973');
  assert.match(PEOPLE.elana_freedman.notes, /Husband Andy Margolis/);
  assert.match(PEOPLE.elana_freedman.notes, /Ilana Friedman/);
  assert.match(PEOPLE.elana_freedman.notes, /Elana Margolis/);
  assert.match(PEOPLE.elana_freedman.notes, /Northbrook, IL/);
  assert.match(PEOPLE.elana_freedman.notes, /VP of Outreach and Community Engagement at Plena Mind Center/);
  assert.ok(has('elana_freedman', 'https://www.linkedin.com/in/elanamargolis/'));
  assert.deepStrictEqual(PEOPLE.elana_freedman.sources, ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn']);

  assert.strictEqual(PEOPLE.abbi_sandweiss.name, 'Abbi Sandweiss');
  assert.deepStrictEqual([...G.parents.abbi_sandweiss].sort(), ['david_sandweiss', 'lana_tuck']);
  assert.ok(!PEOPLE.abbi_sandweiss.born);
  assert.match(PEOPLE.abbi_sandweiss.notes, /Austin, TX/);
  assert.match(PEOPLE.abbi_sandweiss.notes, /Director of School Partnerships at Toddle/);
  assert.match(PEOPLE.abbi_sandweiss.notes, /Director of Sales & Business Development since May 2024/);
  assert.match(PEOPLE.abbi_sandweiss.notes, /University of Missouri-Columbia/);
  assert.ok(has('abbi_sandweiss', 'https://www.linkedin.com/in/abbi-sandweiss-99778a1a9/'));
  assert.deepStrictEqual(PEOPLE.abbi_sandweiss.sources, ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn']);

  assert.strictEqual(PEOPLE.carli_sandweiss.name, 'Carli Sandweiss');
  assert.deepStrictEqual([...G.parents.carli_sandweiss].sort(), ['david_sandweiss', 'lana_tuck']);
  assert.ok(!PEOPLE.carli_sandweiss.born);
  assert.match(PEOPLE.carli_sandweiss.notes, /Los Angeles, CA/);
  assert.match(PEOPLE.carli_sandweiss.notes, /Post Producer at Clockwork Post Production since March 2025/);
  assert.ok(has('carli_sandweiss', 'https://www.linkedin.com/in/csandweiss/'));
  assert.deepStrictEqual(PEOPLE.carli_sandweiss.sources, ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'LinkedIn']);

  assert.strictEqual(PEOPLE.ethan_sandweiss.name, 'Ethan Mathew Sandweiss');
  assert.deepStrictEqual([...G.parents.ethan_sandweiss].sort(), ['barry_sandweiss', 'dana_friedman']);
  assert.ok(!PEOPLE.ethan_sandweiss.born);
  assert.match(PEOPLE.ethan_sandweiss.notes, /Public-radio journalist in Bloomington, IN/);
  assert.match(PEOPLE.ethan_sandweiss.notes, /Senior News Multimedia Journalist at Indiana Public Media \/ WTIU \/ WFIU/);
  assert.ok(has('ethan_sandweiss', 'https://www.ipm.org/people/ethasand'));
  assert.ok(has('ethan_sandweiss', 'https://www.linkedin.com/in/ethan-sandweiss/'));
  assert.deepStrictEqual(PEOPLE.ethan_sandweiss.sources, ['Ivy Steinberg family chart, 2021', 'Baruch Greenwald family list, 2021', 'Indiana Public Media', 'LinkedIn']);

  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  ['maya_glovinsky', 'ivy_steinberg', 'tara_steinberg', 'zachary_fuhrman', 'elana_freedman', 'abbi_sandweiss', 'carli_sandweiss', 'ethan_sandweiss'].forEach(id => {
    assert.ok(jerry.people[id], `${id} on Jerry tree`);
    assert.ok(!honey.people[id], `${id} not on Honey tree`);
  });
  assert.strictEqual(F.describe(G, PEOPLE, 'max', 'maya_glovinsky').term, '3rd cousin');
  assert.strictEqual(F.describe(G, PEOPLE, 'max', 'zachary_fuhrman').term, '3rd cousin once removed');

  const blob = JSON.stringify({
    maya: PEOPLE.maya_glovinsky, ivy: PEOPLE.ivy_steinberg, tara: PEOPLE.tara_steinberg,
    zachary: PEOPLE.zachary_fuhrman, elana: PEOPLE.elana_freedman, abbi: PEOPLE.abbi_sandweiss,
    carli: PEOPLE.carli_sandweiss, ethan: PEOPLE.ethan_sandweiss
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
});

test('Dec 30 Berdowski grandchildren re-parented from Aunt Suzanne', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const term = id => F.describe(G, PEOPLE, 'max', id).term;
  assert.ok(!PEOPLE.berdowski_u);
  assert.strictEqual(Object.keys(PEOPLE).length, 476);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'isaac_berdowski' && c[1] === 'rita_berdowski')[2], ['max_berdowski', 'alan_berdowski', 'andy_berdowski']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'max_berdowski' && c[1] === null)[2], ['hannah_berdowski', 'noah_berdowski']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'alan_berdowski' && c[1] === 'alane_berdowski')[2], ['sarah_berdowski', 'ethan_berdowski']);
  assert.deepStrictEqual(COUPLES.find(c => c[0] === 'andy_berdowski' && c[1] === 'joelle_berdowski')[2], ['gary_berdowski', 'bailey_berdowski', 'ashley_berdowski']);
  assert.deepStrictEqual([...G.parents.hannah_berdowski], ['max_berdowski']);
  assert.deepStrictEqual([...G.parents.noah_berdowski], ['max_berdowski']);
  assert.deepStrictEqual([...G.parents.sarah_berdowski].sort(), ['alan_berdowski', 'alane_berdowski']);
  assert.deepStrictEqual([...G.parents.ethan_berdowski].sort(), ['alan_berdowski', 'alane_berdowski']);
  assert.deepStrictEqual([...G.parents.gary_berdowski].sort(), ['andy_berdowski', 'joelle_berdowski']);
  assert.deepStrictEqual([...G.parents.bailey_berdowski].sort(), ['andy_berdowski', 'joelle_berdowski']);
  assert.deepStrictEqual([...G.parents.ashley_berdowski].sort(), ['andy_berdowski', 'joelle_berdowski']);
  ['hannah_berdowski', 'noah_berdowski', 'sarah_berdowski', 'ethan_berdowski', 'gary_berdowski', 'bailey_berdowski', 'ashley_berdowski'].forEach(id => {
    assert.strictEqual(term(id), '3rd cousin');
    assert.match(PEOPLE[id].notes, /Aunt Suzanne Greenwald \(Dec 2026\)/);
    assert.doesNotMatch(PEOPLE[id].notes, /Parent among Max, Alan, and Andy is not stated/);
    assert.ok(!PEOPLE[id].born);
  });
  assert.strictEqual(PEOPLE.sarah_berdowski.name, 'Sarah Berdowski');
  assert.match(PEOPLE.isaac_berdowski.notes, /Aunt Suzanne Greenwald \(Dec 2026\) identified the parents/);
  assert.match(PEOPLE.max_berdowski.notes, /Father of Hannah and Noah Berdowski/);
  assert.match(PEOPLE.alan_berdowski.notes, /Father of Sarah and Ethan Berdowski/);
  assert.match(PEOPLE.andy_berdowski.notes, /Father of Gary, Bailey, and Ashley Berdowski/);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  ['max_berdowski', 'alan_berdowski', 'andy_berdowski', 'hannah_berdowski', 'sarah_berdowski', 'gary_berdowski'].forEach(id => {
    assert.ok(jerry.people[id], `${id} on Jerry tree`);
    assert.ok(!honey.people[id], `${id} not on Honey tree`);
  });
  const blob = JSON.stringify({
    isaac: PEOPLE.isaac_berdowski, max: PEOPLE.max_berdowski, alan: PEOPLE.alan_berdowski, andy: PEOPLE.andy_berdowski,
    hannah: PEOPLE.hannah_berdowski, noah: PEOPLE.noah_berdowski, sarah: PEOPLE.sarah_berdowski, ethan: PEOPLE.ethan_berdowski,
    gary: PEOPLE.gary_berdowski, bailey: PEOPLE.bailey_berdowski, ashley: PEOPLE.ashley_berdowski
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /unconfirmed/i);
  assert.doesNotMatch(JSON.stringify({ PEOPLE, COUPLES }), /berdowski_u/);
});

test('Dec 31 high-confidence 2008 roots-trip profile updates', () => {
  const G = F.buildGraph(PEOPLE, COUPLES);
  const src = '2008 Greenwald/Steinberg family roots-trip list';
  assert.strictEqual(Object.keys(PEOPLE).length, 476);
  assert.ok(!PEOPLE.randi_rosenberg && !PEOPLE.gadi_zeitlin && !PEOPLE.dahlia_eve_white && !PEOPLE.dave_white && !PEOPLE.ann_friedman);

  assert.strictEqual(PEOPLE.rebecca_kling.name, 'Rebecca Ellen (Kling) Kling-Shmukler');
  assert.strictEqual(PEOPLE.rebecca_kling.initials, 'RK');
  assert.deepStrictEqual([...G.parents.rebecca_kling].sort(), ['barbara_walts', 'barry_kling']);
  assert.match(PEOPLE.rebecca_kling.notes, /Kling-Shmukler/);
  assert.ok(PEOPLE.rebecca_kling.sources.includes(src));

  assert.strictEqual(PEOPLE.avraham_st.name, 'Avraham (Avi) Steinmetz');
  assert.strictEqual(PEOPLE.avraham_st.initials, 'AS');
  assert.match(PEOPLE.avraham_st.notes, /Called Avi/);
  assert.ok(PEOPLE.avraham_st.sources.includes(src));

  assert.strictEqual(PEOPLE.robert_hutkins.name, 'Robert (Bob) Hutkins');
  assert.strictEqual(PEOPLE.robert_hutkins.initials, 'RH');
  assert.match(PEOPLE.robert_hutkins.notes, /Called Bob/);
  assert.match(PEOPLE.robert_hutkins.notes, /Emeritus food science professor at the University of Nebraska-Lincoln/);
  assert.ok(PEOPLE.robert_hutkins.sources.includes(src));

  assert.strictEqual(PEOPLE.holly_gw.name, 'Holly (Ash) Greenwald');
  assert.strictEqual(PEOPLE.holly_gw.initials, 'HG');
  assert.match(PEOPLE.holly_gw.notes, /Maiden name Ash/);
  assert.match(PEOPLE.holly_gw.notes, /Holly Greenwald/);
  assert.deepStrictEqual([...G.spouses.holly_gw], ['joshua_gw']);
  assert.ok(PEOPLE.holly_gw.sources.includes(src));

  assert.strictEqual(PEOPLE.aimee_weitz.name, 'Aimee (Weitz) Farkas');
  assert.strictEqual(PEOPLE.aimee_weitz.initials, 'AF');
  assert.match(PEOPLE.aimee_weitz.notes, /Maiden name Weitz/);
  assert.deepStrictEqual([...G.spouses.aimee_weitz], ['alan_farkas']);
  assert.ok(PEOPLE.aimee_weitz.sources.includes(src));

  assert.strictEqual(PEOPLE.lana_tuck.name, 'Lana Blackburn (Tuck) Sandweiss');
  assert.strictEqual(PEOPLE.lana_tuck.initials, 'LS');
  assert.match(PEOPLE.lana_tuck.notes, /Lana Blackburn Tuck/);
  assert.match(PEOPLE.lana_tuck.notes, /Lana Sandweiss/);
  assert.ok(PEOPLE.lana_tuck.sources.includes(src));

  assert.strictEqual(PEOPLE.charla_sandweiss.name, 'Charla Norlene (Sandweiss) Hutkins');
  assert.strictEqual(PEOPLE.charla_sandweiss.initials, 'CH');
  assert.match(PEOPLE.charla_sandweiss.notes, /Maiden name Sandweiss/);
  assert.ok(PEOPLE.charla_sandweiss.sources.includes(src));

  assert.strictEqual(PEOPLE.risa_steinberg.name, 'Risa (Steinberg) Fuhrman');
  assert.strictEqual(PEOPLE.risa_steinberg.initials, 'RF');
  assert.strictEqual(PEOPLE.risa_steinberg.born, 'Dec 11, 1942, Missouri');
  assert.match(PEOPLE.risa_steinberg.notes, /Maiden name Steinberg/);
  assert.ok(PEOPLE.risa_steinberg.sources.includes(src));

  assert.match(PEOPLE.henry_levison.notes, /Education: Indiana University/);
  assert.match(PEOPLE.henry_levison.notes, /EVP and Loan Officer, Delmar Mortgage, Chesterfield, MO/);
  assert.match(PEOPLE.marilyn_levison.notes, /Parkway Schools in St. Louis/);
  assert.match(PEOPLE.mark_levison.notes, /Attorney at Lashly and Baer in St. Louis/);
  assert.match(PEOPLE.mark_levison.notes, /Lathrop Gage/);
  assert.match(PEOPLE.susan_reardon.notes, /U.S. Chamber of Commerce/);
  assert.match(PEOPLE.barry_sandweiss.notes, /Lenders One/);

  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  ['rebecca_kling', 'avraham_st', 'robert_hutkins', 'holly_gw', 'aimee_weitz', 'lana_tuck', 'charla_sandweiss', 'risa_steinberg', 'henry_levison', 'marilyn_levison', 'mark_levison', 'susan_reardon', 'barry_sandweiss'].forEach(id => {
    assert.ok(jerry.people[id], `${id} on Jerry tree`);
    assert.ok(!honey.people[id], `${id} not on Honey tree`);
  });

  const blob = JSON.stringify({
    rebecca: PEOPLE.rebecca_kling, avi: PEOPLE.avraham_st, bob: PEOPLE.robert_hutkins,
    holly: PEOPLE.holly_gw, aimee: PEOPLE.aimee_weitz, lana: PEOPLE.lana_tuck,
    charla: PEOPLE.charla_sandweiss, risa: PEOPLE.risa_steinberg, henry: PEOPLE.henry_levison,
    marilyn: PEOPLE.marilyn_levison, mark: PEOPLE.mark_levison, susan: PEOPLE.susan_reardon,
    barry: PEOPLE.barry_sandweiss
  });
  assert.doesNotMatch(blob, /\u2014/);
  assert.doesNotMatch(blob, /@/);
  assert.doesNotMatch(blob, /unconfirmed/i);
  assert.doesNotMatch(JSON.stringify({ PEOPLE, COUPLES }), /@/);
});

test('Dec 31 Meir Zelig Shapiro oral history and Cantonist draft context', () => {
  assert.strictEqual(PEOPLE.max_shamep.name, 'Meir Zelig Shapiro');
  assert.match(PEOPLE.max_shamep.notes, /Uncle Baruch Greenwald/);
  assert.match(PEOPLE.max_shamep.notes, /changed the surname from Shapiro\/Shapira to Greenwald/);
  assert.match(PEOPLE.max_shamep.notes, /Czar's army/);
  assert.match(PEOPLE.max_shamep.notes, /Cantonist draft \(1827 to 1856\)/);
  assert.match(PEOPLE.max_shamep.notes, /Pale of Settlement/);
  assert.match(PEOPLE.max_shamep.notes, /as young as 12 to 18 for 25-year terms/);
  assert.match(PEOPLE.max_shamep.notes, /Crimean War \(1853 to 1856\)/);
  assert.match(PEOPLE.max_shamep.notes, /1830s or early 1840s birth/);
  assert.match(PEOPLE.max_shamep.notes, /Boruch's 1863 to 1868 birth window/);
  assert.match(PEOPLE.max_shamep.notes, /Family origin Shepetovka, Ukraine/);
  assert.ok(!PEOPLE.max_shamep.born);
  assert.deepStrictEqual(PEOPLE.max_shamep.sources, ['Max Greenwald', 'Uncle Baruch Greenwald']);
  assert.doesNotMatch(PEOPLE.max_shamep.notes, /\u2014/);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  assert.ok(jerry.people.max_shamep);
  assert.ok(!honey.people.max_shamep);
});

test('Frank Greenwald 1957 Shepetovker banquet greeting', () => {
  const url = 'https://drive.google.com/file/d/1U-hLRgZR7OppQyeITAlZFdadUGVV3VGi/view';
  assert.match(PEOPLE.frank_gw.notes, /December 31, 1957/);
  assert.match(PEOPLE.frank_gw.notes, /Shepetovker Young Men's Association 45th Anniversary Banquet booklet/);
  assert.match(PEOPLE.frank_gw.notes, /Compliments of Mr\. and Mrs\. FRANK GREENWALD, 7020 AMHERST AVENUE, St\. Louis 5, Mo\./);
  assert.match(PEOPLE.frank_gw.notes, /Mr\. and Mrs\. H\. Kanter/);
  assert.match(PEOPLE.frank_gw.notes, /Mr\. and Mrs\. Saul Hoffman/);
  assert.match(PEOPLE.frank_gw.notes, /Rev\. and Mrs\. S\. Schor/);
  assert.match(PEOPLE.frank_gw.notes, /does not name Mrs\. Greenwald/);
  assert.ok(PEOPLE.frank_gw.sources.includes('Shepetovker Young Men\'s Association 45th Anniversary Banquet booklet, 1957'));
  assert.ok(PEOPLE.frank_gw.links.some(l => l.url === url));
  assert.ok(CLIPPINGS.some(c => c.person_id === 'frank_gw' && c.image_file === 'clippings/frank-greenwald-shepetovker-banquet-1957-12-31-p12.png' && c.source_url === url));
  assert.doesNotMatch(PEOPLE.frank_gw.notes, /\u2014/);
  assert.strictEqual(Object.keys(PEOPLE).length, 476);
  const jerry = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.jerry.filterRoots);
  const honey = F.sideOf(PEOPLE, COUPLES, F.GIFT_VIEWS.honey.filterRoots);
  assert.ok(jerry.people.frank_gw);
  assert.ok(!honey.people.frank_gw);
});
