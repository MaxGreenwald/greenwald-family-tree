/* global PEOPLE, COUPLES, CLIPPINGS, Family, Atlas */
(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NS = 'http://www.w3.org/2000/svg';

  const state = {
    mode: 'tree',
    layout: 'tree',
    fanRoot: null,
    fanDepth: 5,
    fanZoom: 1,
    fanStack: [],
    artifactMode: 'gallery',
    viewerIndex: 0,
    viewerZoom: 1,
    viewerInfo: false,
    placeYear: null,
    selectedPlace: null,
    mapZoom: 1,
    mapX: 0,
    mapY: 0,
    mapFitted: false,
  };

  let ctx = null;
  let artifacts = [];
  let places = [];
  let events = [];
  let summary = null;

  function people() { return ctx.FAM; }
  function graph() { return ctx.G; }
  function clips() { return typeof CLIPPINGS === 'undefined' ? [] : CLIPPINGS; }

  function hideBorn(p) {
    if (!ctx.FOCUS) return false;
    const year = p.born && /(?:19|20)\d{2}/.exec(p.born);
    return !!(year && +year[0] > 1940 && !p.died);
  }

  function assetSrc(path) {
    if (!path) return '';
    if (/^https?:/i.test(path)) return path;
    if (!ctx.FOCUS) return path;
    return '../' + path.replace(/^\//, '');
  }

  function rebuildData() {
    artifacts = Atlas.artifactsCatalog(people(), clips()).filter(a => people()[a.personId]);
    places = Atlas.placesIndex(people(), clips());
    events = Atlas.timelineEvents(people(), clips(), { hideBorn });
    summary = Atlas.summaryModel(people(), clips());
  }

  function setChrome() {
    document.body.dataset.mode = state.mode;
    document.body.dataset.layout = state.layout;
    document.querySelectorAll('[data-mode]').forEach(btn => {
      const on = btn.dataset.mode === state.mode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    document.querySelectorAll('[data-layout]').forEach(btn => {
      btn.classList.toggle('on', btn.dataset.layout === state.layout);
    });
    const treeish = state.mode === 'tree';
    $('#svg').style.visibility = treeish && state.layout === 'tree' && $('#list').hidden ? '' : 'hidden';
    $('#fanStage').hidden = !(treeish && state.layout === 'fan');
    $('#list').hidden = !(treeish && state.layout === 'list');
    $('#artifactsView').hidden = state.mode !== 'artifacts';
    $('#timelineView').hidden = state.mode !== 'timeline';
    $('#placesView').hidden = state.mode !== 'places';
    $('#summaryView').hidden = state.mode !== 'summary';
    $('#layoutSwitch').hidden = state.mode !== 'tree';
    $('#fanControls').hidden = !(state.mode === 'tree' && state.layout === 'fan');
    document.querySelector('.zoom').style.display = (state.mode === 'tree' && state.layout === 'tree') ? '' : 'none';
    $('#legend').style.display = (state.mode === 'tree' && state.layout === 'tree') ? '' : 'none';
    $('#viewTree').classList.toggle('on', state.mode === 'tree' && state.layout !== 'list');
    $('#viewList').classList.toggle('on', state.layout === 'list');
    const url = new URL(location.href);
    if (state.mode === 'tree' && state.layout === 'tree') url.searchParams.delete('view');
    else url.searchParams.set('view', state.mode === 'tree' ? state.layout : state.mode);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }

  function showMode(mode) {
    if (mode === 'list') {
      state.mode = 'tree';
      state.layout = 'list';
    } else if (mode === 'fan') {
      state.mode = 'tree';
      state.layout = 'fan';
    } else if (mode === 'tree') {
      state.mode = 'tree';
      state.layout = 'tree';
    } else {
      state.mode = mode;
    }
    setChrome();
    if (state.layout === 'fan' && state.mode === 'tree') renderFan();
    if (state.mode === 'artifacts') renderArtifacts();
    if (state.mode === 'timeline') renderTimeline();
    if (state.mode === 'places') renderPlaces();
    if (state.mode === 'summary') renderSummary();
  }

  // ---------- Fan chart ----------
  function fanMetrics() {
    const stage = $('#fanStage');
    const w = stage.clientWidth || innerWidth;
    const h = stage.clientHeight || innerHeight;
    const mobile = w <= 760;
    const top = mobile ? 292 : 84;
    const bottom = mobile ? 156 : 108;
    const cx = w / 2;
    const cy = h - bottom;
    const radius = Math.min(w * (mobile ? 0.48 : 0.47), Math.max(120, cy - top)) * Math.min(state.fanZoom, mobile ? 1.05 : 1.25);
    return { w, h, cx, cy, radius, mobile };
  }

  function ringRadii(depth, radius) {
    const inner = Math.max(54, radius * 0.16);
    const outer = radius;
    const rings = [];
    for (let g = 1; g <= depth; g++) {
      const t0 = (g - 1) / depth;
      const t1 = g / depth;
      rings[g] = { r0: inner + (outer - inner) * t0, r1: inner + (outer - inner) * t1 };
    }
    return { inner, outer, rings };
  }

  function wedgeColor(w) {
    if (w.quadrant) return w.quadrant.color;
    const branch = people()[w.id] && people()[w.id].branch;
    return getComputedStyle(document.documentElement).getPropertyValue('--b-' + branch).trim() || '#8a8478';
  }

  function renderFan() {
    const svg = $('#fanSvg');
    const rootId = state.fanRoot && people()[state.fanRoot] ? state.fanRoot : ctx.ME;
    const maxDepth = Math.max(2, Atlas.ancestorDepth(graph(), rootId) || 2);
    if (state.fanDepth > maxDepth) state.fanDepth = maxDepth;
    const chart = Atlas.fanChart(graph(), people(), rootId, state.fanDepth);
    const { w, h, cx, cy, radius, mobile } = fanMetrics();
    const { inner, rings } = ringRadii(chart.depth, radius);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.innerHTML = '';
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('id', 'fanWedges');
    svg.appendChild(g);

    chart.wedges.filter(item => item.gen > 0).forEach(item => {
      const ring = rings[item.gen];
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', Atlas.fanPath(cx, cy, ring.r0 + 1.5, ring.r1 - 1.5, item.a0, item.a1));
      path.setAttribute('class', 'fan-wedge');
      path.setAttribute('fill', wedgeColor(item));
      path.setAttribute('data-id', item.id);
      path.setAttribute('tabindex', '0');
      path.setAttribute('role', 'button');
      const years = Atlas.yearsLabel(people()[item.id], hideBorn(people()[item.id]));
      path.setAttribute('aria-label', people()[item.id].name + (years ? ', ' + years : ''));
      g.appendChild(path);

      const span = Math.abs(item.a0 - item.a1);
      const mid = (item.a0 + item.a1) / 2;
      const labelR = (ring.r0 + ring.r1) / 2;
      const lx = cx + labelR * Math.cos(mid);
      const ly = cy - labelR * Math.sin(mid);
      if (span > (mobile ? 0.16 : 0.09) && (ring.r1 - ring.r0) > 22 && (!mobile || item.gen <= 3)) {
        const text = document.createElementNS(NS, 'text');
        text.setAttribute('class', 'fan-label' + (span > 0.28 && state.fanZoom > 1.05 ? ' wide' : ''));
        text.setAttribute('x', lx);
        text.setAttribute('y', ly);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'middle');
        const deg = -(mid * 180 / Math.PI) + 90;
        text.setAttribute('transform', `rotate(${deg} ${lx} ${ly})`);
        const short = people()[item.id].name.split(' ').slice(-1)[0];
        text.textContent = span > 0.22 ? people()[item.id].name.split(' ')[0] : short;
        if (state.fanZoom > 1.15 && span > 0.18) {
          text.textContent = people()[item.id].name;
        }
        g.appendChild(text);
        if (years && state.fanZoom > 1.2 && span > 0.2) {
          const yt = document.createElementNS(NS, 'text');
          yt.setAttribute('class', 'fan-years');
          yt.setAttribute('x', lx);
          yt.setAttribute('y', ly + 12);
          yt.setAttribute('text-anchor', 'middle');
          yt.setAttribute('transform', `rotate(${deg} ${lx} ${ly})`);
          yt.textContent = years;
          g.appendChild(yt);
        }
      }
    });

    const root = people()[rootId];
    const hub = document.createElementNS(NS, 'g');
    hub.setAttribute('class', 'fan-hub');
    hub.setAttribute('transform', `translate(${cx},${cy})`);
    const disc = document.createElementNS(NS, 'circle');
    disc.setAttribute('r', Math.min(46, inner - 6));
    disc.setAttribute('fill', wedgeColor({ id: rootId, quadrant: Atlas.QUADRANTS[rootId] || null }));
    hub.appendChild(disc);
    const photo = root.photo && !(ctx.FOCUS && hideBorn(root)) ? assetSrc(root.photo) : '';
    if (photo) {
      const img = document.createElementNS(NS, 'image');
      img.setAttribute('href', photo);
      const r = Math.min(46, inner - 6);
      img.setAttribute('x', -r); img.setAttribute('y', -r);
      img.setAttribute('width', r * 2); img.setAttribute('height', r * 2);
      img.setAttribute('clip-path', 'circle(' + r + 'px)');
      hub.appendChild(img);
    } else {
      const ini = document.createElementNS(NS, 'text');
      ini.setAttribute('class', 'fan-hub-ini');
      ini.setAttribute('text-anchor', 'middle');
      ini.setAttribute('dominant-baseline', 'middle');
      ini.textContent = root.initials;
      hub.appendChild(ini);
    }
    svg.appendChild(hub);
    const name = document.createElementNS(NS, 'text');
    name.setAttribute('class', 'fan-hub-name');
    name.setAttribute('x', cx);
    name.setAttribute('y', cy + Math.min(46, inner - 6) + 18);
    name.setAttribute('text-anchor', 'middle');
    name.textContent = root.name;
    if (!mobile) svg.appendChild(name);

    $('#fanDepth').max = String(maxDepth);
    $('#fanDepth').value = String(state.fanDepth);
    $('#fanDepthLabel').textContent = state.fanDepth + (state.fanDepth === 1 ? ' generation' : ' generations');
    $('#fanZoomLabel').textContent = Math.round(state.fanZoom * 100) + '%';
    $('#fanRootLabel').textContent = root.name;
    renderFanLegend(rootId);
  }

  function renderFanLegend(rootId) {
    const box = $('#fanLegend');
    if (rootId === 'max' && people().gerald) {
      box.innerHTML = Object.values(Atlas.QUADRANTS).map(q =>
        `<span><i style="background:${q.color}"></i>${esc(q.label)}</span>`
      ).join('');
    } else {
      box.innerHTML = `<span>Ancestors of ${esc(people()[rootId].name)}</span>`;
    }
  }

  function drillFan(id) {
    if (!people()[id]) return;
    if (state.fanRoot !== id) {
      state.fanStack.push(state.fanRoot || ctx.ME);
      state.fanRoot = id;
      state.fanZoom = Math.min(1.45, state.fanZoom + 0.15);
    }
    renderFan();
    ctx.select(id, { fly: false });
  }

  function fanBack() {
    const prev = state.fanStack.pop();
    state.fanRoot = prev || ctx.ME;
    state.fanZoom = 1;
    renderFan();
  }

  // ---------- Artifacts ----------
  function renderArtifacts() {
    const view = $('#artifactsView');
    const gallery = state.artifactMode === 'gallery';
    const galleryItems = artifacts.map((a, i) => ({ a, i })).filter(row => row.a.image);
    const cards = galleryItems.map(({ a, i }) => {
      const img = a.image ? `<img src="${esc(assetSrc(a.image))}" alt="" loading="lazy">` : `<div class="artifact-fallback">${esc(a.publication || 'Record')}</div>`;
      return `<button class="artifact-card" data-art="${i}">${img}<span class="artifact-meta"><b>${esc(a.title)}</b><small>${esc(a.publication || '')}${a.date ? ' · ' + esc(a.date) : ''}</small></span></button>`;
    }).join('');
    const index = `<table class="artifact-index"><thead><tr><th>Person</th><th>Source</th><th>Date</th><th>Scan</th></tr></thead><tbody>${
      artifacts.map((a, i) => `<tr data-art="${i}"><td>${esc(a.title)}</td><td>${esc(a.publication || '')}</td><td>${esc(a.date || '')}</td><td>${a.image ? 'Scan' : 'Citation'}</td></tr>`).join('')
    }</tbody></table>`;
    view.innerHTML = `
      <div class="view-head">
        <h2>Artifacts</h2>
        <div class="seg" role="group" aria-label="Artifacts layout">
          <button type="button" data-artmode="gallery" class="${gallery ? 'on' : ''}">Gallery</button>
          <button type="button" data-artmode="index" class="${gallery ? '' : 'on'}">Index</button>
        </div>
      </div>
      <div class="${gallery ? 'masonry' : 'index-wrap'}">${gallery ? cards : index}</div>`;
  }

  function openViewer(index) {
    if (!artifacts.length) return;
    state.viewerIndex = (index + artifacts.length) % artifacts.length;
    state.viewerZoom = 1;
    if (!state.viewerOpened) { state.viewerInfo = innerWidth > 760; state.viewerOpened = true; }
    const a = artifacts[state.viewerIndex];
    const viewer = $('#docViewer');
    viewer.hidden = false;
    document.body.classList.add('viewer-open');
    const img = a.image ? `<img id="docImage" src="${esc(assetSrc(a.image))}" alt="${esc(a.title)}" style="transform:scale(${state.viewerZoom})">` : `<div class="doc-empty">No scan is stored for this record.</div>`;
    $('#docStage').innerHTML = img;
    $('#docCount').textContent = (state.viewerIndex + 1) + ' / ' + artifacts.length;
    renderDocInfo(a);
    $('#docInfo').hidden = !state.viewerInfo;
    $('#docViewer').classList.toggle('info-open', state.viewerInfo);
  }

  function renderDocInfo(a) {
    const person = people()[a.personId];
    const excerpt = a.excerpt || '';
    const name = person ? person.name : a.title;
    const marked = excerpt.replace(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), m => `<mark>${esc(m)}</mark>`);
    $('#docInfo').innerHTML = `
      <h3>${esc(a.title)}</h3>
      <p class="muted">${esc(a.publication || '')}${a.date ? ' · ' + esc(a.date) : ''}</p>
      ${person ? `<button class="btn small" data-go="${esc(a.personId)}">Open ${esc(person.name)}</button>` : ''}
      ${excerpt ? `<h4>Parsed text</h4><p class="doc-excerpt">${marked || esc(excerpt)}</p>` : ''}
      ${person && person.notes ? `<h4>Notes</h4><p>${esc(person.notes)}</p>` : ''}
      ${a.source ? `<p><a href="${esc(a.source)}" target="_blank" rel="noopener noreferrer">Source link</a></p>` : ''}
      <p class="muted small">Yellow highlight marks the person’s name in the stored excerpt. Bounding-box overlays appear only when a scan record includes them.</p>`;
  }

  function closeViewer() {
    $('#docViewer').hidden = true;
    document.body.classList.remove('viewer-open');
  }

  // ---------- Timeline ----------
  function renderTimeline() {
    const groups = [];
    events.forEach(ev => {
      const year = ev.year || 'Undated';
      if (!groups.length || groups[groups.length - 1].year !== year) groups.push({ year, items: [] });
      groups[groups.length - 1].items.push(ev);
    });
    $('#timelineView').innerHTML = `
      <div class="view-head"><h2>Timeline</h2><p class="muted">${events.length} dated records from births, deaths, notes, and clippings.</p></div>
      <div class="timeline">${groups.map(g => `
        <section class="tl-year">
          <div class="tl-year-label">${esc(g.year)}</div>
          <div class="tl-cards">${g.items.map(ev => {
            const person = people()[ev.personId];
            const thumb = ev.image ? `<img src="${esc(assetSrc(ev.image))}" alt="">` : '';
            return `<article class="tl-card">
              ${thumb}
              <p class="tl-kicker">${esc(ev.kind)}</p>
              <h3>${esc(ev.title)}</h3>
              <p>${esc(ev.detail || ev.date || '')}</p>
              ${ev.place && !(ev.detail || '').includes(ev.place) ? `<p class="muted">${esc(ev.place)}</p>` : ''}
              ${person ? `<button class="chip" data-go="${esc(ev.personId)}"><span class="d" style="background:var(--b-${esc(person.branch)})">${esc(person.initials)}</span>${esc(person.name)}</button>` : ''}
            </article>`;
          }).join('')}</div>
        </section>`).join('')}</div>`;
  }

  // ---------- Places ----------
  function project(lat, lng, w, h) {
    const x = (lng + 180) / 360 * w;
    const y = (90 - lat) / 180 * h;
    return { x, y };
  }

  function filteredPlaces() {
    if (!state.placeYear) return places;
    return places.map(p => {
      const ev = p.events.filter(e => !e.year || e.year <= state.placeYear);
      return { ...p, events: ev, count: ev.length, people: [...new Set(ev.map(e => e.personId))] };
    }).filter(p => p.count);
  }

  function renderPlaces() {
    const view = $('#placesView');
    if (!view.querySelector('#mapCanvas')) {
      state.mapFitted = false;
      view.innerHTML = `
        <div class="view-head places-head">
          <h2>Places</h2>
          <label class="year-filter">Year <input id="placeYear" type="range" min="1850" max="2026" value="2026"> <span id="placeYearLabel">through 2026</span></label>
        </div>
        <div class="map-wrap">
          <canvas id="mapCanvas" aria-label="Ancestral places map"></canvas>
          <div class="map-zoom">
            <button type="button" id="mapIn" aria-label="Zoom map in">+</button>
            <button type="button" id="mapOut" aria-label="Zoom map out">−</button>
          </div>
        </div>
        <aside id="placePanel" class="place-panel" hidden></aside>`;
      bindMap();
    }
    drawMap();
  }

  function bindMap() {
    const canvas = $('#mapCanvas');
    let drag = null;
    canvas.addEventListener('pointerdown', e => {
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, mx: state.mapX, my: state.mapY, moved: false };
    });
    canvas.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) > 4) drag.moved = true;
      state.mapX = drag.mx + dx;
      state.mapY = drag.my + dy;
      drawMap();
    });
    canvas.addEventListener('pointerup', e => {
      if (drag && !drag.moved) hitMap(e.clientX, e.clientY);
      drag = null;
    });
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      state.mapZoom = Math.max(0.7, Math.min(8, state.mapZoom * (e.deltaY > 0 ? 0.9 : 1.1)));
      drawMap();
    }, { passive: false });
    $('#mapIn').onclick = () => { state.mapZoom = Math.min(8, state.mapZoom * 1.2); drawMap(); };
    $('#mapOut').onclick = () => { state.mapZoom = Math.max(0.7, state.mapZoom / 1.2); drawMap(); };
    $('#placeYear').oninput = e => {
      state.placeYear = +e.target.value;
      $('#placeYearLabel').textContent = 'through ' + state.placeYear;
      drawMap();
      if (state.selectedPlace) openPlace(state.selectedPlace);
    };
    addEventListener('resize', () => { if (state.mode === 'places') drawMap(); });
  }

  function drawMap() {
    const canvas = $('#mapCanvas');
    if (!canvas) return;
    const wrap = canvas.parentElement;
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (w && h && (!state.mapFitted || state.mapW !== w || state.mapH !== h)) {
      state.mapW = w; state.mapH = h;
      fitMap(w, h);
    }
    clampMap(w, h);
    canvas.width = w * devicePixelRatio;
    canvas.height = h * devicePixelRatio;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    const g = canvas.getContext('2d');
    g.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    g.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#f6f4ef';
    g.fillRect(0, 0, w, h);
    const worldW = w * state.mapZoom;
    const worldH = h * state.mapZoom;
    const ox = (w - worldW) / 2 + state.mapX;
    const oy = (h - worldH) / 2 + state.mapY;
    g.save();
    g.translate(ox, oy);
    drawLand(g, worldW, worldH);
    const clusters = Atlas.clusterPlaces(filteredPlaces(), state.mapZoom);
    canvas._hits = [];
    clusters.forEach(c => {
      const p = project(c.lat, c.lng, worldW, worldH);
      const r = Math.max(11, Math.min(w < 520 ? 18 : 26, 8 + Math.sqrt(c.count) * (w < 520 ? 1.3 : 2)));
      g.beginPath();
      g.fillStyle = '#2b2f33';
      g.arc(p.x, p.y, r, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fff';
      g.font = '600 12px ui-sans-serif, system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(c.count), p.x, p.y);
      if (state.mapZoom >= 3.2 && c.places.length === 1) {
        g.fillStyle = '#2b2f33';
        g.font = '600 11px ui-sans-serif, system-ui, sans-serif';
        g.fillText(c.places[0].name, p.x, p.y + r + 12);
      }
      canvas._hits.push({ x: ox + p.x, y: oy + p.y, r: r + 4, cluster: c });
    });
    g.restore();
  }

  function clampMap(w, h) {
    const worldW = w * state.mapZoom, worldH = h * state.mapZoom;
    let ox = (w - worldW) / 2 + state.mapX;
    let oy = (h - worldH) / 2 + state.mapY;
    if (worldW >= w) ox = Math.min(0, Math.max(w - worldW, ox));
    else ox = (w - worldW) / 2;
    if (worldH >= h) oy = Math.min(0, Math.max(h - worldH, oy));
    else oy = (h - worldH) / 2;
    state.mapX = ox - (w - worldW) / 2;
    state.mapY = oy - (h - worldH) / 2;
  }

  function fitMap(w, h) {
    const list = filteredPlaces();
    if (!list.length) { state.mapFitted = true; return; }
    const lats = list.map(p => p.lat), lngs = list.map(p => p.lng);
    const minLat = Math.min(...lats) - 8, maxLat = Math.max(...lats) + 8;
    const minLng = Math.min(...lngs) - 12, maxLng = Math.max(...lngs) + 12;
    const lngSpan = Math.max(20, maxLng - minLng);
    const latSpan = Math.max(12, maxLat - minLat);
    const zoomX = 360 / lngSpan;
    const zoomY = (180 / latSpan) * (w / Math.max(h, 1)) * 0.5;
    state.mapZoom = Math.max(1.05, Math.min(3.4, Math.min(zoomX, zoomY) * 0.92));
    const worldW = w * state.mapZoom;
    const worldH = h * state.mapZoom;
    const mid = project((minLat + maxLat) / 2, (minLng + maxLng) / 2, worldW, worldH);
    state.mapX = w / 2 - ((w - worldW) / 2 + mid.x);
    state.mapY = h / 2 - ((h - worldH) / 2 + mid.y);
    state.mapFitted = true;
  }

  function drawLand(g, w, h) {
    g.fillStyle = '#d9e2ea';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#c5d0c4';
    const blob = (pts) => {
      g.beginPath();
      pts.forEach((pt, i) => {
        const p = project(pt[0], pt[1], w, h);
        if (i) g.lineTo(p.x, p.y); else g.moveTo(p.x, p.y);
      });
      g.closePath();
      g.fill();
    };
    blob([[72, -168], [70, -140], [60, -140], [55, -130], [48, -125], [32, -117], [25, -110], [22, -105], [18, -97], [25, -97], [25, -80], [30, -81], [45, -67], [47, -53], [60, -64], [70, -80], [72, -95], [74, -120]]);
    blob([[12, -80], [8, -77], [-5, -80], [-15, -75], [-23, -70], [-40, -73], [-55, -68], [-54, -65], [-40, -62], [-20, -40], [-5, -35], [5, -52], [10, -62]]);
    blob([[36, -10], [43, -9], [51, -5], [58, -5], [62, 5], [71, 25], [70, 40], [60, 30], [54, 20], [46, 14], [41, 3], [36, -6]]);
    blob([[37, -6], [32, 10], [31, 32], [12, 43], [0, 42], [-12, 40], [-26, 33], [-34, 26], [-34, 18], [-18, 12], [5, 9], [15, -16], [21, -17], [32, -8]]);
    blob([[40, 28], [45, 40], [55, 60], [70, 80], [72, 140], [66, 170], [60, 160], [50, 142], [35, 140], [22, 120], [8, 105], [8, 98], [20, 90], [25, 68], [25, 57], [30, 48], [36, 36]]);
    blob([[-12, 113], [-20, 114], [-35, 116], [-38, 145], [-32, 153], [-18, 146], [-12, 136]]);
  }

  function hitMap(clientX, clientY) {
    const canvas = $('#mapCanvas');
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left, y = clientY - rect.top;
    const hit = (canvas._hits || []).find(h => Math.hypot(h.x - x, h.y - y) <= h.r);
    if (!hit) { $('#placePanel').hidden = true; state.selectedPlace = null; return; }
    if (hit.cluster.places.length > 1 && state.mapZoom < 6) {
      state.mapZoom = Math.min(8, state.mapZoom * 1.6);
      const wrap = canvas.parentElement;
      const worldW = wrap.clientWidth * state.mapZoom;
      const worldH = wrap.clientHeight * state.mapZoom;
      const p = project(hit.cluster.lat, hit.cluster.lng, worldW, worldH);
      state.mapX = wrap.clientWidth / 2 - ((wrap.clientWidth - worldW) / 2 + p.x);
      state.mapY = wrap.clientHeight / 2 - ((wrap.clientHeight - worldH) / 2 + p.y);
      drawMap();
      return;
    }
    openPlace(hit.cluster.places[0].id);
  }

  function openPlace(id) {
    const place = filteredPlaces().find(p => p.id === id) || places.find(p => p.id === id);
    if (!place) return;
    state.selectedPlace = id;
    const panel = $('#placePanel');
    panel.hidden = false;
    const years = place.events.map(e => e.year).filter(Boolean);
    const yearMin = years.length ? Math.min(...years) : null;
    const yearMax = years.length ? Math.max(...years) : null;
    const peopleCount = new Set(place.events.map(e => e.personId)).size;
    const rows = place.events.map(ev => {
      const person = people()[ev.personId];
      if (!person) return '';
      return `<button class="place-row" data-go="${esc(ev.personId)}"><b>${esc(person.name)}</b><span>${esc(ev.kind)}${ev.year ? ' · ' + ev.year : ''}${ev.label ? ' · ' + esc(ev.label) : ''}</span></button>`;
    }).join('');
    panel.innerHTML = `
      <button class="close" id="placeClose" aria-label="Close place">&times;</button>
      <h2>${esc(place.name)}</h2>
      <p class="muted">${esc(place.region)}, ${esc(place.country)}</p>
      <p>${peopleCount} people · ${place.events.length} records${yearMin ? ' · ' + yearMin + '–' + yearMax : ''}</p>
      <input id="placeSearch" type="search" placeholder="Search people at this place" aria-label="Search people at this place">
      <div id="placeRows">${rows}</div>`;
    $('#placeClose').onclick = () => { panel.hidden = true; state.selectedPlace = null; };
    $('#placeSearch').oninput = e => {
      const q = Atlas.fold(e.target.value);
      [...panel.querySelectorAll('.place-row')].forEach(row => {
        row.hidden = q && !Atlas.fold(row.textContent).includes(q);
      });
    };
  }

  // ---------- Summary ----------
  function renderSummary() {
    const model = summary;
    const chapters = model.chapters.map((ch, i) => {
      const person = people()[ch.id];
      const imgs = (ch.images || []).map(im => `<figure><img src="${esc(assetSrc(im.image))}" alt=""><figcaption>${esc(im.publication || im.title)}</figcaption></figure>`).join('');
      const facts = person ? `<p class="muted">${[person.born, person.died].filter(Boolean).map(esc).join(' · ')}</p>` : '';
      const body = ch.id === 'opening'
        ? `<p>${esc(model.intro)}</p><p>${model.people} people, ${model.clippings} newspaper and archival citations, ${model.withBorn} birth records, ${model.withDied} death records.</p>`
        : `<p>${esc(ch.body || 'No narrative note is stored for this person yet.')}</p>`;
      return `<section class="sum-chapter" id="sum-${esc(ch.id)}" data-sum="${i}">
        <p class="kicker">${esc(ch.kicker)}</p>
        <h2>${esc(ch.title)}</h2>
        ${facts}${body}${imgs}
      </section>`;
    }).join('');
    $('#summaryView').innerHTML = `
      <div class="sum-progress" id="sumProgress">${model.chapters.map((ch, i) => `<button type="button" data-sumjump="${i}" aria-label="${esc(ch.title)}"></button>`).join('')}</div>
      <article class="summary-article">
        <p class="kicker">Family narrative</p>
        <h1>${esc(model.title)}</h1>
        ${chapters}
      </article>`;
    const scroller = $('#summaryView');
    const sync = () => {
      const marks = [...scroller.querySelectorAll('.sum-chapter')];
      let active = 0;
      marks.forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight * 0.35) active = i; });
      [...$('#sumProgress').children].forEach((b, i) => b.classList.toggle('on', i === active));
    };
    scroller.onscroll = sync;
    sync();
  }

  // ---------- Profile helpers used by app.js ----------
  function profileExtras(id) {
    const path = Atlas.relationshipPath(graph(), people(), ctx.ME, id);
    const arts = Atlas.personArtifacts(id, people(), clips());
    const life = Atlas.lifeEvents(id, people(), clips(), { hideBorn });
    return { path, arts, life };
  }

  function bind() {
    $('#modeNav').addEventListener('click', e => {
      const btn = e.target.closest('[data-mode]');
      if (btn) showMode(btn.dataset.mode);
    });
    const onLayout = e => {
      const btn = e.target.closest('[data-layout]');
      if (!btn) return;
      showMode(btn.dataset.layout === 'fan' ? 'fan' : 'tree');
    };
    $('#layoutSwitch').addEventListener('click', onLayout);
    $('#fanControls').addEventListener('click', onLayout);
    $('#fanDepth').addEventListener('input', e => { state.fanDepth = +e.target.value; renderFan(); });
    $('#fanZoomIn').onclick = () => { state.fanZoom = Math.min(2.2, state.fanZoom + 0.15); renderFan(); };
    $('#fanZoomOut').onclick = () => { state.fanZoom = Math.max(0.7, state.fanZoom - 0.15); renderFan(); };
    $('#fanBack').onclick = fanBack;
    $('#fanHome').onclick = () => { state.fanRoot = ctx.ME; state.fanStack = []; state.fanZoom = 1; renderFan(); };

    const tip = $('#fanTip');
    $('#fanSvg').addEventListener('pointermove', e => {
      const w = e.target.closest('.fan-wedge');
      if (!w) { tip.hidden = true; return; }
      const p = people()[w.dataset.id];
      const years = Atlas.yearsLabel(p, hideBorn(p));
      tip.hidden = false;
      tip.textContent = p.name + (years ? ' · ' + years : '');
      tip.style.left = (e.clientX + 12) + 'px';
      tip.style.top = (e.clientY + 12) + 'px';
    });
    $('#fanSvg').addEventListener('pointerleave', () => { tip.hidden = true; });
    $('#fanSvg').addEventListener('click', e => {
      tip.hidden = true;
      const w = e.target.closest('.fan-wedge');
      if (w) drillFan(w.dataset.id);
      else if (e.target.closest('.fan-hub')) ctx.select(state.fanRoot || ctx.ME, { fly: false });
    });
    $('#fanSvg').addEventListener('keydown', e => {
      const w = e.target.closest('.fan-wedge');
      if (w && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); drillFan(w.dataset.id); }
    });

    $('#artifactsView').addEventListener('click', e => {
      const mode = e.target.closest('[data-artmode]');
      if (mode) { state.artifactMode = mode.dataset.artmode; renderArtifacts(); return; }
      const card = e.target.closest('[data-art]');
      if (card) openViewer(+card.dataset.art);
    });
    $('#timelineView').addEventListener('click', e => {
      const go = e.target.closest('[data-go]');
      if (go) ctx.select(go.dataset.go, { fly: false });
    });
    $('#summaryView').addEventListener('click', e => {
      const jump = e.target.closest('[data-sumjump]');
      if (jump) {
        const el = $('#summaryView').querySelector(`[data-sum="${jump.dataset.sumjump}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    $('#placesView').addEventListener('click', e => {
      const go = e.target.closest('[data-go]');
      if (go) ctx.select(go.dataset.go, { fly: false });
    });

    $('#docPrev').onclick = () => openViewer(state.viewerIndex - 1);
    $('#docNext').onclick = () => openViewer(state.viewerIndex + 1);
    $('#docClose').onclick = closeViewer;
    $('#docZoomIn').onclick = () => { state.viewerZoom = Math.min(3, state.viewerZoom + 0.2); const img = $('#docImage'); if (img) img.style.transform = `scale(${state.viewerZoom})`; };
    $('#docZoomOut').onclick = () => { state.viewerZoom = Math.max(0.5, state.viewerZoom - 0.2); const img = $('#docImage'); if (img) img.style.transform = `scale(${state.viewerZoom})`; };
    $('#docInfoBtn').onclick = () => { state.viewerInfo = !state.viewerInfo; $('#docInfo').hidden = !state.viewerInfo; $('#docViewer').classList.toggle('info-open', state.viewerInfo); };
    $('#docViewer').addEventListener('click', e => {
      const go = e.target.closest('[data-go]');
      if (go) { closeViewer(); ctx.select(go.dataset.go, { fly: false }); }
    });

    addEventListener('resize', () => { if (state.layout === 'fan' && state.mode === 'tree') renderFan(); });
    addEventListener('keydown', e => {
      if ($('#docViewer').hidden) return;
      if (e.key === 'Escape') closeViewer();
      if (e.key === 'ArrowLeft') openViewer(state.viewerIndex - 1);
      if (e.key === 'ArrowRight') openViewer(state.viewerIndex + 1);
    });
  }

  function boot(tree) {
    ctx = tree;
    state.fanRoot = tree.ME;
    rebuildData();
    bind();
    const params = new URLSearchParams(location.search);
    const view = params.get('view');
    if (view && ['fan', 'list', 'artifacts', 'timeline', 'places', 'summary'].includes(view)) showMode(view);
    else setChrome();
    window.__views = { state, showMode, renderFan, openViewer, profileExtras };
    const openId = (location.hash.match(/p=([\w]+)/) || [])[1];
    if (openId && tree.FAM[openId]) tree.select(openId, { fly: false, push: false });
  }

  window.Views = { boot, profileExtras: id => profileExtras(id) };
  if (window.__tree) boot(window.__tree);
})();
