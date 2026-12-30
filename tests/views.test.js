// Run: node --test tests/views.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { PEOPLE, COUPLES, CLIPPINGS } = require('../data.js');
const F = require('../family.js');
const A = require('../atlas.js');

const G = F.buildGraph(PEOPLE, COUPLES);

test('family data still has 476 people', () => {
  assert.strictEqual(Object.keys(PEOPLE).length, 476);
});

test('fan chart roots on Max and colors the four grandparent quadrants', () => {
  const chart = A.fanChart(G, PEOPLE, 'max', 5);
  assert.strictEqual(chart.rootId, 'max');
  assert.ok(chart.wedges.some(w => w.id === 'max' && w.gen === 0));
  assert.ok(chart.wedges.some(w => w.id === 'bradley' && w.gen === 1));
  assert.ok(chart.wedges.some(w => w.id === 'mother' && w.gen === 1));
  const jerry = chart.wedges.find(w => w.id === 'gerald');
  const gigi = chart.wedges.find(w => w.id === 'gerrie');
  const murray = chart.wedges.find(w => w.id === 'murray');
  const honey = chart.wedges.find(w => w.id === 'eleanor');
  assert.strictEqual(jerry.quadrant.id, 'greenwald');
  assert.strictEqual(gigi.quadrant.id, 'gerstein');
  assert.strictEqual(murray.quadrant.id, 'hoffman');
  assert.strictEqual(honey.quadrant.id, 'reeves');
  assert.match(jerry.quadrant.label, /Jerry/);
  assert.match(gigi.quadrant.label, /Gigi/);
  assert.match(murray.quadrant.label, /Murray/);
  assert.match(honey.quadrant.label, /Honey/);
  const frank = chart.wedges.find(w => w.id === 'frank_gw');
  assert.strictEqual(frank.quadrant.id, 'greenwald');
  assert.ok(chart.ancestorCount >= 40);
  assert.ok(A.ancestorDepth(G, 'max') >= 5);
});

test('fan chart keeps a jagged edge where records end', () => {
  const chart = A.fanChart(G, PEOPLE, 'max', 5);
  const byGen = {};
  chart.wedges.forEach(w => { byGen[w.gen] = (byGen[w.gen] || 0) + 1; });
  assert.ok((byGen[4] || 0) <= 16);
  assert.ok(byGen[5] < 32, 'generation 5 is incomplete');
  const d = A.fanPath(100, 200, 20, 40, Math.PI, Math.PI / 2);
  assert.match(d, /^M/);
  assert.match(d, /A/);
});

test('places index geocodes towns named in the family records', () => {
  const places = A.placesIndex(PEOPLE, CLIPPINGS);
  const ids = new Set(places.map(p => p.id));
  ['st-louis', 'denver', 'shepetivka', 'lida', 'rakov', 'volhynia', 'zhytomyr', 'fall-river', 'providence', 'stoughton', 'boston', 'brooklyn', 'seattle', 'montreal'].forEach(id => {
    assert.ok(ids.has(id), 'missing place ' + id);
  });
  const stl = places.find(p => p.id === 'st-louis');
  assert.ok(stl.people.includes('gerald') || stl.count > 0);
  assert.ok(stl.lat > 38 && stl.lng < -90);
  const clusters = A.clusterPlaces(places, 2);
  assert.ok(clusters.length >= 1);
  assert.ok(clusters.length <= places.length);
  const zoomed = A.clusterPlaces(places, 7);
  assert.ok(zoomed.length >= clusters.length);
});

test('place parser reads towns from born and died strings', () => {
  assert.strictEqual(A.placeFromVital('Apr 15, 1924, Denver, Colorado'), 'Denver, Colorado');
  assert.strictEqual(A.placeFromVital('1932, USA'), 'USA');
  assert.strictEqual(A.placeFromVital('Feb 18, 1938'), null);
  assert.strictEqual(A.lookupPlace('Shepetovka').id, 'shepetivka');
  assert.strictEqual(A.yearOf('Mar 23, 2018, Denver'), 2018);
  assert.strictEqual(A.yearOf('1690-1698 N. Biddle St., on the September 12, 1918 WWI draft card'), 1918);
});

test('timeline includes births, deaths, voyages, and clippings from stored records', () => {
  const events = A.timelineEvents(PEOPLE, CLIPPINGS);
  assert.ok(events.some(e => e.kind === 'birth' && e.personId === 'murray' && e.year === 1924));
  assert.ok(events.some(e => e.kind === 'death' && e.personId === 'murray' && e.year === 2018));
  assert.ok(events.some(e => e.kind === 'clipping' && e.personId === 'boruch_gw'));
  assert.ok(events.some(e => e.kind === 'voyage' && /Lapland|Rhein|Aquitania|Franconia|Awa Maru/i.test(e.detail || '')));
  assert.ok(events.some(e => e.kind === 'military' && e.personId === 'murray'));
  const years = events.map(e => e.year).filter(Boolean);
  for (let i = 1; i < years.length; i++) assert.ok(years[i] >= years[i - 1]);
});

test('artifacts catalog includes scans, photos, and citations without inventing files', () => {
  const items = A.artifactsCatalog(PEOPLE, CLIPPINGS);
  assert.ok(items.length >= CLIPPINGS.length);
  assert.ok(items.some(a => a.kind === 'photo' && a.personId === 'murray' && a.image === 'photos/murray.jpg'));
  items.filter(a => a.image).forEach(a => {
    assert.ok(fs.existsSync(path.join(__dirname, '..', a.image)), a.image);
  });
  const murrayArts = A.personArtifacts('murray', PEOPLE, CLIPPINGS);
  assert.ok(murrayArts.length >= 1);
});

test('summary chapters stay tied to stored notes', () => {
  const model = A.summaryModel(PEOPLE, CLIPPINGS);
  assert.strictEqual(model.people, 476);
  assert.match(model.title, /Greenwald, Gerstein, Hoffman/);
  const jerry = model.chapters.find(c => c.id === 'gerald');
  assert.strictEqual(jerry.body, PEOPLE.gerald.notes);
  const honey = model.chapters.find(c => c.id === 'eleanor');
  assert.strictEqual(honey.body, PEOPLE.eleanor.notes);
  assert.ok(model.chapters.length >= 5);
});

test('relationship path to Max is the stored graph path', () => {
  const path = A.relationshipPath(G, PEOPLE, 'max', 'boruch_gw');
  assert.strictEqual(path[0].id, 'max');
  assert.strictEqual(path[path.length - 1].id, 'boruch_gw');
  assert.ok(path.some(s => s.id === 'gerald'));
});

test('life events for Murray use his stored dates and notes', () => {
  const life = A.lifeEvents('murray', PEOPLE, CLIPPINGS);
  assert.ok(life.some(e => e.kind === 'birth' && /Denver/.test(e.detail)));
  assert.ok(life.some(e => e.kind === 'death'));
  const military = life.find(e => e.kind === 'military');
  assert.ok(military);
  assert.notStrictEqual(military.year, 1924);
});
