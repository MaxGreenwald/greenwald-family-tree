// View data derived from PEOPLE, COUPLES, and CLIPPINGS.
// No DOM here, so tests can run it in Node.
(function (root) {
  const Family = (typeof module !== 'undefined' && typeof require === 'function')
    ? require('./family.js')
    : root.Family;

  const MONTHS = {
    jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
    may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9,
    september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12,
  };

  const QUADRANTS = {
    gerald: { id: 'greenwald', label: 'Grandpa Jerry / Greenwald', color: '#7d9b76' },
    gerrie: { id: 'gerstein', label: 'Grandma Gigi / Gerstein', color: '#c47b8a' },
    murray: { id: 'hoffman', label: 'Grandpa Murray / Hoffman', color: '#c4a46a' },
    eleanor: { id: 'reeves', label: 'Grandma Honey / Reeves', color: '#7a8eae' },
  };

  // Coordinates for towns and regions that appear in the family records.
  // These are geographic lookups, not new family facts.
  const GAZETTEER = [
    { id: 'st-louis', name: 'St. Louis', region: 'Missouri', country: 'USA', lat: 38.627, lng: -90.199, aliases: ['st. louis', 'st louis', 'saint louis', 'university city'] },
    { id: 'denver', name: 'Denver', region: 'Colorado', country: 'USA', lat: 39.739, lng: -104.990, aliases: ['denver', 'mount nebo'] },
    { id: 'colorado', name: 'Colorado', region: 'Colorado', country: 'USA', lat: 39.0, lng: -105.5, aliases: ['colorado'] },
    { id: 'shepetivka', name: 'Shepetivka', region: 'Ukraine', country: 'Ukraine', lat: 50.185, lng: 27.065, aliases: ['shepetivka', 'shepetovka'] },
    { id: 'lida', name: 'Lida', region: 'Belarus', country: 'Belarus', lat: 53.888, lng: 25.300, aliases: ['lida'] },
    { id: 'rakov', name: 'Rakov', region: 'Belarus', country: 'Belarus', lat: 53.967, lng: 27.058, aliases: ['rakov', 'rukuv', 'rakow'] },
    { id: 'volhynia', name: 'Volhynia', region: 'Ukraine', country: 'Ukraine', lat: 50.75, lng: 25.32, aliases: ['volhynia', 'wolin', 'kornitza', 'breznitz', 'beszntice'] },
    { id: 'zhytomyr', name: 'Zhytomyr', region: 'Ukraine', country: 'Ukraine', lat: 50.255, lng: 28.658, aliases: ['zhytomyr', 'jitomir'] },
    { id: 'sarny', name: 'Sarny', region: 'Ukraine', country: 'Ukraine', lat: 51.338, lng: 26.609, aliases: ['sarny', 'bereznitsa', 'berezhnytsya'] },
    { id: 'berezyna', name: 'Berezyna', region: 'Ukraine', country: 'Ukraine', lat: 50.57, lng: 26.65, aliases: ['berezyna'] },
    { id: 'fall-river', name: 'Fall River', region: 'Massachusetts', country: 'USA', lat: 41.701, lng: -71.155, aliases: ['fall river'] },
    { id: 'providence', name: 'Providence', region: 'Rhode Island', country: 'USA', lat: 41.824, lng: -71.413, aliases: ['providence'] },
    { id: 'stoughton', name: 'Stoughton', region: 'Massachusetts', country: 'USA', lat: 42.125, lng: -71.102, aliases: ['stoughton'] },
    { id: 'boston', name: 'Boston', region: 'Massachusetts', country: 'USA', lat: 42.360, lng: -71.059, aliases: ['boston'] },
    { id: 'brooklyn', name: 'Brooklyn', region: 'New York', country: 'USA', lat: 40.678, lng: -73.944, aliases: ['brooklyn'] },
    { id: 'new-york', name: 'New York', region: 'New York', country: 'USA', lat: 40.713, lng: -74.006, aliases: ['new york', 'manhattan'] },
    { id: 'seattle', name: 'Seattle', region: 'Washington', country: 'USA', lat: 47.606, lng: -122.332, aliases: ['seattle'] },
    { id: 'montreal', name: 'Montreal', region: 'Quebec', country: 'Canada', lat: 45.502, lng: -73.567, aliases: ['montreal'] },
    { id: 'winnipeg', name: 'Winnipeg', region: 'Manitoba', country: 'Canada', lat: 49.895, lng: -97.138, aliases: ['winnipeg'] },
    { id: 'lomza', name: 'Łomża', region: 'Poland', country: 'Poland', lat: 53.178, lng: 22.059, aliases: ['lomza', 'łomża'] },
    { id: 'wizna', name: 'Wizna', region: 'Poland', country: 'Poland', lat: 53.196, lng: 22.385, aliases: ['wizna'] },
    { id: 'suwalki', name: 'Suwałki', region: 'Poland', country: 'Poland', lat: 54.112, lng: 22.931, aliases: ['suwalki', 'suwałki'] },
    { id: 'bialystok', name: 'Białystok', region: 'Poland', country: 'Poland', lat: 53.132, lng: 23.169, aliases: ['bialystok', 'białystok'] },
    { id: 'chicago', name: 'Chicago', region: 'Illinois', country: 'USA', lat: 41.878, lng: -87.630, aliases: ['chicago'] },
    { id: 'buffalo', name: 'Buffalo', region: 'New York', country: 'USA', lat: 42.886, lng: -78.878, aliases: ['buffalo'] },
    { id: 'los-angeles', name: 'Los Angeles', region: 'California', country: 'USA', lat: 34.052, lng: -118.244, aliases: ['los angeles'] },
    { id: 'peoria', name: 'Peoria', region: 'Illinois', country: 'USA', lat: 40.694, lng: -89.589, aliases: ['peoria'] },
    { id: 'cleveland', name: 'Cleveland', region: 'Ohio', country: 'USA', lat: 41.499, lng: -81.694, aliases: ['cleveland'] },
    { id: 'miami', name: 'Miami', region: 'Florida', country: 'USA', lat: 25.762, lng: -80.192, aliases: ['miami'] },
    { id: 'phoenix', name: 'Phoenix', region: 'Arizona', country: 'USA', lat: 33.448, lng: -112.074, aliases: ['phoenix'] },
    { id: 'bangor', name: 'Bangor', region: 'Maine', country: 'USA', lat: 44.801, lng: -68.771, aliases: ['bangor'] },
    { id: 'old-orchard', name: 'Old Orchard Beach', region: 'Maine', country: 'USA', lat: 43.517, lng: -70.378, aliases: ['old orchard'] },
    { id: 'pittston', name: 'Pittston', region: 'Maine', country: 'USA', lat: 44.221, lng: -69.756, aliases: ['pittston'] },
    { id: 'arlington', name: 'Arlington', region: 'Virginia', country: 'USA', lat: 38.880, lng: -77.107, aliases: ['arlington'] },
    { id: 'granite-city', name: 'Granite City', region: 'Illinois', country: 'USA', lat: 38.701, lng: -90.149, aliases: ['granite city'] },
    { id: 'redmond', name: 'Redmond', region: 'Washington', country: 'USA', lat: 47.674, lng: -122.122, aliases: ['redmond'] },
    { id: 'west-roxbury', name: 'West Roxbury', region: 'Massachusetts', country: 'USA', lat: 42.279, lng: -71.150, aliases: ['west roxbury'] },
    { id: 'jerusalem', name: 'Jerusalem', region: 'Israel', country: 'Israel', lat: 31.768, lng: 35.214, aliases: ['jerusalem'] },
    { id: 'carmichael', name: 'Carmichael', region: 'California', country: 'USA', lat: 38.617, lng: -121.328, aliases: ['carmichael', 'sacramento'] },
    { id: 'red-bank', name: 'Red Bank', region: 'New Jersey', country: 'USA', lat: 40.347, lng: -74.064, aliases: ['red bank'] },
    { id: 'greensburg', name: 'Greensburg', region: 'Pennsylvania', country: 'USA', lat: 40.301, lng: -79.539, aliases: ['greensburg'] },
    { id: 'liverpool', name: 'Liverpool', region: 'England', country: 'United Kingdom', lat: 53.408, lng: -2.992, aliases: ['liverpool'] },
    { id: 'baltimore', name: 'Baltimore', region: 'Maryland', country: 'USA', lat: 39.290, lng: -76.612, aliases: ['baltimore'] },
    { id: 'halifax', name: 'Halifax', region: 'Nova Scotia', country: 'Canada', lat: 44.649, lng: -63.575, aliases: ['halifax'] },
    { id: 'yokohama', name: 'Yokohama', region: 'Japan', country: 'Japan', lat: 35.444, lng: 139.638, aliases: ['yokohama'] },
    { id: 'lodz', name: 'Łódź', region: 'Poland', country: 'Poland', lat: 51.759, lng: 19.456, aliases: ['lodz', 'łódź'] },
    { id: 'rivne', name: 'Rivne', region: 'Ukraine', country: 'Ukraine', lat: 50.620, lng: 26.252, aliases: ['rivne', 'rowno'] },
    { id: 'berdichev', name: 'Berdichev', region: 'Ukraine', country: 'Ukraine', lat: 49.894, lng: 28.601, aliases: ['berdichev', 'berdychiv'] },
    { id: 'dorashna', name: 'Dorashna', region: 'Ukraine', country: 'Ukraine', lat: 48.45, lng: 26.50, aliases: ['dorashna', 'dorohoi'] },
    { id: 'lipkach', name: 'Lipkach', region: 'Ukraine', country: 'Ukraine', lat: 48.50, lng: 27.10, aliases: ['lipkach'] },
    { id: 'kupel', name: 'Kupel', region: 'Ukraine', country: 'Ukraine', lat: 49.75, lng: 26.70, aliases: ['kupel'] },
    { id: 'bilohorodka', name: 'Bilohorodka', region: 'Ukraine', country: 'Ukraine', lat: 50.40, lng: 30.22, aliases: ['bilohorodka'] },
    { id: 'sudylkiv', name: 'Sudylkiv', region: 'Ukraine', country: 'Ukraine', lat: 50.20, lng: 27.10, aliases: ['sudylkiv', 'sedilkov'] },
    { id: 'detroit', name: 'Detroit', region: 'Michigan', country: 'USA', lat: 42.331, lng: -83.046, aliases: ['detroit'] },
    { id: 'cincinnati', name: 'Cincinnati', region: 'Ohio', country: 'USA', lat: 39.103, lng: -84.512, aliases: ['cincinnati'] },
    { id: 'rochester-mn', name: 'Rochester', region: 'Minnesota', country: 'USA', lat: 44.012, lng: -92.480, aliases: ['mayo clinic'] },
    { id: 'princeton', name: 'Princeton', region: 'New Jersey', country: 'USA', lat: 40.357, lng: -74.667, aliases: ['princeton'] },
    { id: 'mackinac', name: 'Mackinac Island', region: 'Michigan', country: 'USA', lat: 45.849, lng: -84.619, aliases: ['mackinac'] },
    { id: 'russia', name: 'Russia', region: 'Russia', country: 'Russia', lat: 55.756, lng: 37.617, aliases: ['russia'] },
    { id: 'ukraine', name: 'Ukraine', region: 'Ukraine', country: 'Ukraine', lat: 50.450, lng: 30.523, aliases: ['ukraine'] },
    { id: 'poland', name: 'Poland', region: 'Poland', country: 'Poland', lat: 52.230, lng: 21.012, aliases: ['poland'] },
    { id: 'usa', name: 'United States', region: 'USA', country: 'USA', lat: 39.828, lng: -98.579, aliases: ['usa', 'united states'] },
    { id: 'massachusetts', name: 'Massachusetts', region: 'Massachusetts', country: 'USA', lat: 42.407, lng: -71.382, aliases: ['massachusetts'] },
    { id: 'missouri', name: 'Missouri', region: 'Missouri', country: 'USA', lat: 38.573, lng: -92.603, aliases: ['missouri'] },
    { id: 'ohio', name: 'Ohio', region: 'Ohio', country: 'USA', lat: 40.417, lng: -82.907, aliases: ['ohio'] },
    { id: 'pennsylvania', name: 'Pennsylvania', region: 'Pennsylvania', country: 'USA', lat: 41.203, lng: -77.194, aliases: ['pennsylvania'] },
    { id: 'texas', name: 'Texas', region: 'Texas', country: 'USA', lat: 31.969, lng: -99.902, aliases: ['texas'] },
    { id: 'illinois', name: 'Illinois', region: 'Illinois', country: 'USA', lat: 40.633, lng: -89.399, aliases: ['illinois'] },
    { id: 'new-york-state', name: 'New York State', region: 'New York', country: 'USA', lat: 43.000, lng: -75.000, aliases: ['new york state'] },
    { id: 'rouses-point', name: 'Rouses Point', region: 'New York', country: 'USA', lat: 44.994, lng: -73.365, aliases: ['rouses point'] },
    { id: 'bremerhaven', name: 'Bremerhaven', region: 'Germany', country: 'Germany', lat: 53.540, lng: 8.581, aliases: ['bremerhaven'] },
    { id: 'southampton', name: 'Southampton', region: 'England', country: 'United Kingdom', lat: 50.910, lng: -1.404, aliases: ['southampton'] },
    { id: 'santa-cesarea', name: 'Santa Cesarea', region: 'Italy', country: 'Italy', lat: 40.036, lng: 18.458, aliases: ['santa cesarea'] },
    { id: 'modena', name: 'Modena', region: 'Italy', country: 'Italy', lat: 44.647, lng: 10.925, aliases: ['modena'] },
  ];

  const ALIAS_INDEX = [];
  GAZETTEER.forEach(place => {
    place.aliases.forEach(alias => ALIAS_INDEX.push({ alias: alias.toLowerCase(), place }));
  });
  ALIAS_INDEX.sort((a, b) => b.alias.length - a.alias.length);

  function fold(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function yearOf(text) {
    const m = /(?:^|[^\d-])((?:17|18|19|20)\d{2})(?:[^\d]|$)/.exec(String(text || ''));
    return m ? +m[1] : null;
  }

  function isoYear(iso) {
    const m = /^(\d{4})/.exec(iso || '');
    return m ? +m[1] : null;
  }

  function isDateChunk(chunk) {
    const t = chunk.trim();
    if (!t) return true;
    if (/^\d{1,2}$/.test(t)) return true;
    if (/^(?:1[6-9]|20)\d{2}(?:\s*\(.*\))?$/.test(t)) return true;
    if (/^(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+\d{1,2}$/i.test(t)) return true;
    if (/^(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+\d{0,2},?\s*(?:1[6-9]|20)\d{2}/i.test(t)) return true;
    if (/^(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+(?:1[6-9]|20)\d{2}$/i.test(t)) return true;
    if (/^\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)/i.test(t)) return true;
    if (/^(?:1[6-9]|20)\d{2}/.test(t) && !/[A-Za-z]{3,}/.test(t.replace(/\d/g, ''))) return true;
    return false;
  }

  function placeFromVital(text) {
    if (!text) return null;
    const raw = String(text).replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
    const parts = raw.split(',').map(s => s.trim()).filter(Boolean);
    let i = 0;
    while (i < parts.length && isDateChunk(parts[i])) i++;
    if (i >= parts.length) {
      const hit = lookupPlace(raw);
      return hit && !isDateChunk(raw) ? hit.name : null;
    }
    return parts.slice(i).join(', ');
  }

  function lookupPlace(text) {
    const hay = fold(text);
    if (!hay) return null;
    for (const row of ALIAS_INDEX) {
      if (hay.includes(fold(row.alias))) return row.place;
    }
    return null;
  }

  function yearsLabel(person, hideBorn) {
    const b = hideBorn ? null : yearOf(person.born);
    const d = yearOf(person.died);
    if (b && d) return b + '–' + d;
    if (b) return String(b);
    if (d) return 'd. ' + d;
    return '';
  }

  function orderedParents(G, PEOPLE, id) {
    const ps = (G.parents[id] || []).slice();
    // A fan wedge has two slots. When a record lists a step-parent as well,
    // keep the first two stored parents and put the male parent on the left.
    const pair = ps.slice(0, 2);
    pair.sort((a, b) => {
      const ga = PEOPLE[a] && PEOPLE[a].gender, gb = PEOPLE[b] && PEOPLE[b].gender;
      if (ga === 'M' && gb !== 'M') return -1;
      if (gb === 'M' && ga !== 'M') return 1;
      return 0;
    });
    return pair;
  }

  function ancestorDepth(G, id, seen) {
    seen = seen || new Set();
    if (seen.has(id)) return 0;
    seen.add(id);
    const ps = G.parents[id] || [];
    if (!ps.length) return 0;
    return 1 + Math.max(...ps.map(p => ancestorDepth(G, p, new Set(seen))));
  }

  function quadrantFor(rootId, pathIds) {
    if (rootId !== 'max') return null;
    if (pathIds.includes('gerald')) return QUADRANTS.gerald;
    if (pathIds.includes('gerrie')) return QUADRANTS.gerrie;
    if (pathIds.includes('murray')) return QUADRANTS.murray;
    if (pathIds.includes('eleanor')) return QUADRANTS.eleanor;
    return null;
  }

  function fanChart(G, PEOPLE, rootId, maxGen) {
    const depth = Math.max(1, Math.min(maxGen || ancestorDepth(G, rootId) || 1, 8));
    const wedges = [];
    const walk = (id, gen, a0, a1, path) => {
      if (!id || gen > depth) return;
      const person = PEOPLE[id];
      if (!person) return;
      const nextPath = path.concat(id);
      wedges.push({
        id, gen, a0, a1,
        name: person.name,
        initials: person.initials,
        branch: person.branch,
        years: yearsLabel(person),
        quadrant: quadrantFor(rootId, nextPath),
      });
      if (gen === depth) return;
      const parents = orderedParents(G, PEOPLE, id);
      const father = parents.find(p => PEOPLE[p] && PEOPLE[p].gender === 'M') || parents[0] || null;
      const mother = parents.find(p => p !== father) || null;
      const mid = (a0 + a1) / 2;
      if (father) walk(father, gen + 1, a0, mid, nextPath);
      if (mother) walk(mother, gen + 1, mid, a1, nextPath);
    };
    walk(rootId, 0, Math.PI, 0, []);
    const present = wedges.filter(w => w.gen > 0);
    const maxPresent = present.reduce((m, w) => Math.max(m, w.gen), 0);
    return { rootId, depth, maxPresent, wedges, ancestorCount: present.length };
  }

  function fanPath(cx, cy, r0, r1, a0, a1) {
    const p = (r, a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
    const large = Math.abs(a0 - a1) > Math.PI ? 1 : 0;
    const [x0, y0] = p(r1, a0);
    const [x1, y1] = p(r1, a1);
    if (r0 <= 0.5) {
      return `M${cx},${cy} L${x0},${y0} A${r1},${r1} 0 ${large} 1 ${x1},${y1} Z`;
    }
    const [x2, y2] = p(r0, a1);
    const [x3, y3] = p(r0, a0);
    return `M${x0},${y0} A${r1},${r1} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r0},${r0} 0 ${large} 0 ${x3},${y3} Z`;
  }

  function collectMentions(PEOPLE, CLIPPINGS) {
    const mentions = [];
    const add = (place, personId, year, kind, label) => {
      if (!place) return;
      mentions.push({ placeId: place.id, personId, year: year || null, kind, label });
    };
    Object.entries(PEOPLE).forEach(([id, p]) => {
      const bornPlace = lookupPlace(placeFromVital(p.born) || '');
      const diedPlace = lookupPlace(placeFromVital(p.died) || '');
      if (bornPlace) add(bornPlace, id, yearOf(p.born), 'birth', p.born);
      if (diedPlace) add(diedPlace, id, yearOf(p.died), 'death', p.died);
      const blob = [p.born, p.died, p.notes, (p.sources || []).join(' '), (p.links || []).map(l => l.label).join(' ')].join(' \n ');
      const seen = new Set([bornPlace && bornPlace.id, diedPlace && diedPlace.id].filter(Boolean));
      ALIAS_INDEX.forEach(({ alias, place }) => {
        if (seen.has(place.id)) return;
        if (fold(blob).includes(fold(alias))) {
          seen.add(place.id);
          add(place, id, yearOf(blob), 'record', alias);
        }
      });
    });
    (CLIPPINGS || []).forEach(c => {
      const blob = [c.publication, c.text_excerpt, c.name].join(' ');
      const hit = lookupPlace(blob);
      if (hit) add(hit, c.person_id, isoYear(c.date), 'clipping', c.publication);
    });
    return mentions;
  }

  function placesIndex(PEOPLE, CLIPPINGS) {
    const mentions = collectMentions(PEOPLE, CLIPPINGS);
    const byId = {};
    mentions.forEach(m => {
      const place = GAZETTEER.find(p => p.id === m.placeId);
      if (!place) return;
      if (!byId[place.id]) {
        byId[place.id] = {
          id: place.id, name: place.name, region: place.region, country: place.country,
          lat: place.lat, lng: place.lng, people: new Set(), events: [], years: [],
        };
      }
      const row = byId[place.id];
      row.people.add(m.personId);
      row.events.push(m);
      if (m.year) row.years.push(m.year);
    });
    return Object.values(byId).map(row => ({
      ...row,
      people: [...row.people],
      count: row.events.length,
      yearMin: row.years.length ? Math.min(...row.years) : null,
      yearMax: row.years.length ? Math.max(...row.years) : null,
    })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }

  function clusterPlaces(places, zoom) {
    const cell = Math.max(2.8, 46 / Math.pow(2, Math.max(0, zoom - 1.2)));
    const buckets = new Map();
    places.forEach(p => {
      const key = Math.round(p.lat / cell) + ':' + Math.round(p.lng / cell);
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(p);
    });
    return [...buckets.values()].map(group => {
      const lat = group.reduce((s, p) => s + p.lat, 0) / group.length;
      const lng = group.reduce((s, p) => s + p.lng, 0) / group.length;
      const count = group.reduce((s, p) => s + p.count, 0);
      return {
        lat, lng, count, places: group,
        id: group.length === 1 ? group[0].id : 'cluster:' + group.map(p => p.id).sort().join(','),
        name: group.length === 1 ? group[0].name : group.length + ' places',
      };
    });
  }

  function artifactsCatalog(PEOPLE, CLIPPINGS) {
    const items = [];
    (CLIPPINGS || []).forEach((c, i) => {
      items.push({
        id: 'clip-' + i,
        kind: 'clipping',
        title: c.name,
        personId: c.person_id,
        publication: c.publication,
        date: c.date,
        year: isoYear(c.date),
        excerpt: c.text_excerpt,
        image: c.image_file || null,
        source: c.source_url || null,
      });
    });
    Object.entries(PEOPLE).forEach(([id, p]) => {
      if (p.photo) {
        items.push({
          id: 'photo-' + id,
          kind: 'photo',
          title: p.name,
          personId: id,
          publication: p.photoCredit || 'Family photograph',
          date: null,
          year: yearOf(p.born),
          excerpt: p.photoCredit || '',
          image: p.photo,
          source: p.photoSource || null,
        });
      }
    });
    items.sort((a, b) => (b.image ? 1 : 0) - (a.image ? 1 : 0) || (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title));
    return items;
  }

  function personArtifacts(personId, PEOPLE, CLIPPINGS) {
    return artifactsCatalog(PEOPLE, CLIPPINGS).filter(a => a.personId === personId && a.image);
  }

  function pushEvent(list, ev) {
    if (!ev.year && !ev.date) return;
    list.push(ev);
  }

  function yearNear(text, index) {
    const slice = String(text || '').slice(Math.max(0, index - 48), index + 72);
    return yearOf(slice);
  }

  function scanNoteEvents(id, person) {
    const notes = person.notes || '';
    const events = [];
    const patterns = [
      { kind: 'voyage', re: /\b(?:SS|USS)\s+[A-Z][\w.]+|\bsailed\b|\barriv(?:ed|ing)\b|\bmanifest\b/i, title: 'Ocean crossing' },
      { kind: 'naturalization', re: /naturaliz/i, title: 'Naturalization' },
      { kind: 'marriage', re: /\bmarried\b|\bwedding\b|\bmarriage\b/i, title: 'Marriage' },
      { kind: 'military', re: /draft card|WWI|WWII|Navy|military|armed forces/i, title: 'Military record' },
    ];
    patterns.forEach(p => {
      const m = p.re.exec(notes);
      if (!m) return;
      const year = yearNear(notes, m.index);
      const window = notes.slice(Math.max(0, m.index - 48), m.index + 96);
      events.push({
        kind: p.kind,
        title: p.title,
        personId: id,
        year,
        date: year ? String(year) : null,
        place: (lookupPlace(window) || lookupPlace(notes) || {}).name || null,
        detail: notes.slice(Math.max(0, m.index - 40), m.index + 200),
      });
    });
    return events;
  }

  function timelineEvents(PEOPLE, CLIPPINGS, opts) {
    const hideBorn = opts && opts.hideBorn;
    const events = [];
    Object.entries(PEOPLE).forEach(([id, p]) => {
      if (p.born && !(hideBorn && hideBorn(p))) {
        pushEvent(events, {
          kind: 'birth', title: p.name + ' born', personId: id,
          year: yearOf(p.born), date: p.born, place: placeFromVital(p.born),
          detail: p.born,
        });
      }
      if (p.died) {
        pushEvent(events, {
          kind: 'death', title: p.name + ' died', personId: id,
          year: yearOf(p.died), date: p.died, place: placeFromVital(p.died),
          detail: p.died,
        });
      }
      scanNoteEvents(id, p).forEach(ev => pushEvent(events, ev));
    });
    (CLIPPINGS || []).forEach((c, i) => {
      pushEvent(events, {
        kind: 'clipping', title: c.publication, personId: c.person_id,
        year: isoYear(c.date), date: c.date, place: (lookupPlace(c.publication + ' ' + c.text_excerpt) || {}).name || null,
        detail: c.text_excerpt, image: c.image_file || null, artifactId: 'clip-' + i,
      });
    });
    events.sort((a, b) => (a.year || 9999) - (b.year || 9999) || String(a.date).localeCompare(String(b.date)));
    return events;
  }

  function lifeEvents(id, PEOPLE, CLIPPINGS, opts) {
    return timelineEvents({ [id]: PEOPLE[id] }, (CLIPPINGS || []).filter(c => c.person_id === id), opts)
      .filter(ev => ev.personId === id);
  }

  function relationshipPath(G, PEOPLE, from, to) {
    const path = Family.findPath(G, from, to);
    if (!path) return [];
    return path.map(step => ({ id: step.id, name: PEOPLE[step.id].name, how: step.how || null }));
  }

  function firstSentences(text, n) {
    if (!text) return '';
    const parts = String(text).split(/(?<=\.)\s+/);
    return parts.slice(0, n).join(' ');
  }

  function summaryModel(PEOPLE, CLIPPINGS) {
    const clips = artifactsCatalog(PEOPLE, CLIPPINGS).filter(a => a.image);
    const chapter = (id, kicker, fallbackTitle) => {
      const p = PEOPLE[id] || {};
      const images = clips.filter(c => c.personId === id).slice(0, 3);
      return {
        id,
        kicker,
        title: p.name || fallbackTitle,
        born: p.born || null,
        died: p.died || null,
        body: p.notes || '',
        lead: firstSentences(p.notes, 3),
        images,
      };
    };
    const withBorn = Object.values(PEOPLE).filter(p => p.born).length;
    const withDied = Object.values(PEOPLE).filter(p => p.died).length;
    return {
      title: 'The Greenwald, Gerstein, Hoffman & Reeves Family',
      people: Object.keys(PEOPLE).length,
      clippings: (CLIPPINGS || []).length,
      withBorn,
      withDied,
      intro: 'This tree holds ' + Object.keys(PEOPLE).length + ' people. The four grandparent lines below are drawn only from the names, dates, notes, and scans already stored with the family records.',
      chapters: [
        { id: 'opening', kicker: 'The family', title: 'Four lines, one tree', body: '', images: clips.slice(0, 2) },
        chapter('gerald', 'Greenwald', 'Gerald Greenwald'),
        chapter('gerrie', 'Gerstein', 'Glenda Gerstein'),
        chapter('murray', 'Hoffman', 'Murray Hoffman'),
        chapter('eleanor', 'Reeves', 'Eleanor Reeves'),
        chapter('frank_gw', 'Shepetivka', 'Frank Greenwald'),
        chapter('sam_gerstein', 'Volhynia', 'Sam Gerstein'),
        chapter('herschel_h', 'Denver', 'Herschel Hoffman'),
        chapter('charles_r', 'New England', 'Charles Reeves'),
      ],
    };
  }

  const api = {
    GAZETTEER, QUADRANTS, yearOf, placeFromVital, lookupPlace, yearsLabel,
    orderedParents, ancestorDepth, fanChart, fanPath, placesIndex, clusterPlaces,
    artifactsCatalog, personArtifacts, timelineEvents, lifeEvents, relationshipPath,
    summaryModel, fold,
  };
  if (typeof module !== 'undefined') module.exports = api; else root.Atlas = api;
})(this);
