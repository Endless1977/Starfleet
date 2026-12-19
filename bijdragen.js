/* =====================================================================
   BIJDRAGEN — overal zoeken en toevoegen (series, films, artiesten,
   ruimtevaart). Bestaat de sectie nog niet, dan wordt die aangemaakt.
   Opslag: lokaal in de browser, of gedeeld met vrienden via Supabase
   (gratis): dan ziet iedereen elkaars toevoegingen en geeft een dubbele
   toevoeging een melding.
   Wordt ná het hoofdscript geladen; gebruikt FR, CATS, FILM_COLS, ARTISTS,
   MUSIC_CATS, SPACE, SPACE_CATS, SRC, jsonp, getJSON, LS, SET, go, ….
   ===================================================================== */
'use strict';
const DUP_MSG = 'Die hebben we al toegevoegd, probeer het nog een keer!';
const CB = {list:LS.get('sf_contrib', []), applied:new Set(), shared:[]};
const nrm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^the\s+/, '').replace(/[^a-z0-9]/g, '');
const hsh = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };
const pal = ['#ff9c00','#5c9dff','#ff5fa2','#5dff9b','#c9a0ff','#00e5ff','#ffcc33','#ff6b3d','#8ec5ff','#e0b03a'];
const colorOf = s => pal[parseInt(hsh(s), 36) % pal.length];
const stripEmoji = s => String(s).replace(/^[^\p{L}\p{N}]+/u, '').trim();
SPACE_STATUS.bijdrage = ['Toegevoegd door jullie', '#5c9dff'];

/* gedeelde opslag via uitnodigingslink: ?sb=<url>&k=<anon key> */
(() => { const p = new URLSearchParams(location.search);
  if (p.get('sb') && p.get('k')){ SET.sbUrl = p.get('sb'); SET.sbKey = p.get('k'); LS.set('sf_settings', SET);
    history.replaceState(null, '', location.pathname + location.hash); setTimeout(() => toast('Gedeelde databank gekoppeld'), 800); } })();
if (window.SF_SHARED && !SET.sbUrl){ SET.sbUrl = SF_SHARED.url; SET.sbKey = SF_SHARED.key; }
const shared = () => !!(SET.sbUrl && SET.sbKey);
const sbHead = () => ({apikey:SET.sbKey, Authorization:'Bearer ' + SET.sbKey, 'Content-Type':'application/json'});

/* ---------- bestaat het al? ---------- */
function exists(r){
  const d = r.d;
  if (r.kind === 'serie') return FR.some(f => f.shows.some(s => (d.id && s.id === d.id) || nrm(s.t) === nrm(d.t) || (s.q && LS.get('sfid:' + s.q + '|' + (s.y || ''), 0) === d.id)));
  if (r.kind === 'film') return FILM_COLS.some(c => c.films.some(f => nrm(f[0]) === nrm(d.t) && (!d.y || String(f[1]) === String(d.y))));
  if (r.kind === 'artiest') return ARTISTS.some(a => nrm(a.n) === nrm(d.n));
  if (r.kind === 'ruimte') return SPACE.some(x => nrm(x.n) === nrm(d.n) || nrm(x.w) === nrm(d.w));
  return false;
}
/* ---------- in de data zetten (sectie zo nodig aanmaken) ---------- */
function applyRec(r){
  const id = r.kind + ':' + r.key;
  if (CB.applied.has(id) || exists(r)) { CB.applied.add(id); return false; }
  CB.applied.add(id);
  const d = r.d, by = r.by ? ` · toegevoegd door ${r.by}` : ' · toegevoegd';
  if (r.kind === 'serie'){
    let f = FR.find(x => nrm(x.name) === nrm(r.sec));
    if (!f){ f = {key:'u' + hsh(r.sec), name:r.sec, c:colorOf(r.sec), wiki:'https://en.wikipedia.org/w/index.php?search=' + encodeURIComponent(r.sec) + '+', shows:[], orders:{'Kijkvolgorde':[]}, user:true}; FR.push(f); }
    const k = 's' + d.id;
    f.shows.push({k, id:d.id, t:d.t, a:d.t.split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase()});
    (Object.values(f.orders)[0] || (f.orders['Kijkvolgorde'] = [])).push({s:k, l:d.t, y:d.y || '', n:(d.y ? '' : '') + by.slice(3)});
    if (!CATS.some(c => c.keys.includes(f.key))){
      let c = CATS.find(x => x.k === r.cat || nrm(stripEmoji(x.name)) === nrm(r.cat));
      if (!c && r.cat){ c = {k:'u' + hsh(r.cat), name:'📺 ' + r.cat, c:colorOf(r.cat), keys:[]}; CATS.push(c); }
      if (c) c.keys.push(f.key);
    }
  } else if (r.kind === 'film'){
    let c = FILM_COLS.find(x => nrm(x.name) === nrm(r.sec));
    if (!c){ c = {k:'u' + hsh(r.sec), name:r.sec, c:colorOf(r.sec), note:'Door jullie aangemaakt.', films:[]}; FILM_COLS.push(c); }
    c.films.push([d.t, +d.y || '', by.slice(3)]);
    if (d.imdb) LS.set('fres:' + d.t + '|' + (+d.y || ''), {kind:'film', title:d.t, year:String(d.y || ''), poster:d.poster || '', overview:'', source:'IMDb', url:'https://www.imdb.com/title/' + d.imdb + '/', imdbID:d.imdb});
  } else if (r.kind === 'artiest'){
    let c = MUSIC_CATS.find(x => nrm(stripEmoji(x[1])) === nrm(stripEmoji(r.sec)) || x[0] === r.sec);
    if (!c){ c = ['u' + hsh(r.sec), '🎶 ' + stripEmoji(r.sec)]; MUSIC_CATS.push(c); }
    ARTISTS.push({c:c[0], n:d.n, w:d.n, l:'', j:'', t:by.slice(3).replace(/^t/, 'T') + '.', h:[]});
    if (d.id) LS.set('dzid:' + d.n, {id:d.id, name:d.n});
  } else if (r.kind === 'ruimte'){
    let c = SPACE_CATS.find(x => nrm(stripEmoji(x[1])) === nrm(stripEmoji(r.sec)) || x[0] === r.sec);
    if (!c){ c = ['u' + hsh(r.sec), '✨ ' + stripEmoji(r.sec)]; SPACE_CATS.push(c); }
    SPACE.push({n:d.n, w:d.w, a:'', l:d.l || '', e:'', s:'bijdrage', c:c[0], d:'', t:(d.t || '') + ` (${by.slice(3)})`});
  }
  return true;
}
function applyAll(){ let n = 0; for (const r of [...CB.shared, ...CB.list]) if (applyRec(r)) n++; return n; }

async function loadShared(){
  if (!shared()) return;
  try{
    const r = await fetch(`${SET.sbUrl.replace(/\/$/, '')}/rest/v1/bijdragen?select=kind,key,sec,cat,d,by,t&order=t.asc`, {headers:sbHead()});
    if (!r.ok) throw new Error('HTTP ' + r.status);
    CB.shared = await r.json(); LS.set('sf_contrib_shared', CB.shared);
  }catch(e){ CB.shared = LS.get('sf_contrib_shared', []); console.warn('Gedeelde databank niet bereikbaar', e); }
  if (applyAll()){ renderMainTabs(); if (STATE.fr !== 'settings') fromHash(false); }
}
async function saveRec(r){
  if (exists(r) || CB.list.some(x => x.kind === r.kind && x.key === r.key) || CB.shared.some(x => x.kind === r.kind && x.key === r.key)) return 'dup';
  if (shared()){
    const res = await fetch(`${SET.sbUrl.replace(/\/$/, '')}/rest/v1/bijdragen`, {method:'POST', headers:{...sbHead(), Prefer:'return=minimal'}, body:JSON.stringify(r)});
    if (res.status === 409) return 'dup';
    if (!res.ok) throw new Error('Gedeelde databank: HTTP ' + res.status);
    CB.shared.push(r); LS.set('sf_contrib_shared', CB.shared);
  } else { CB.list.push(r); LS.set('sf_contrib', CB.list); }
  applyRec(r);
  return 'ok';
}

/* ---------- context: wat is de standaard op deze pagina? ---------- */
function addContext(){
  const f = FR.find(x => x.key === STATE.fr);
  if (f) return {kind:'serie', sec:f.name, cat:catOf(f.key) || ''};
  if (STATE.fr === 'myseries') return {kind:'serie', sec:'', cat:''};
  if (STATE.fr === 'films'){ const c = (STATE.sub || '').startsWith('col-') && FILM_COLS.find(x => 'col-' + x.k === STATE.sub); return {kind:'film', sec:c ? c.name : ''}; }
  if (STATE.fr === 'music'){ const c = MUSIC_CATS.find(x => x[0] === STATE.sub); return {kind:'artiest', sec:c ? stripEmoji(c[1]) : ''}; }
  if (STATE.fr === 'space'){ const c = SPACE_CATS.find(x => x[0] === STATE.sub); return {kind:'ruimte', sec:c ? stripEmoji(c[1]) : ''}; }
  return null;
}
const KIND_LBL = {serie:'📺 Serie', film:'🎬 Film', artiest:'🎵 Artiest / band', ruimte:'🛰 Ruimtevaart'};
function renderAddBar(){
  let bar = $('#addBar');
  if (!bar){ bar = document.createElement('form'); bar.id = 'addBar'; $('#subTabs').after(bar); }
  const ctx = addContext();
  if (!ctx){ bar.innerHTML = ''; bar.style.display = 'none'; return; }
  bar.style.display = '';
  bar.innerHTML = `<input type="search" id="abQ" placeholder="➕ Zoek een ${KIND_LBL[ctx.kind].slice(3).toLowerCase()} om toe te voegen${ctx.sec ? ' aan ' + esc(ctx.sec) : ''}…"><button class="btn">Zoek &amp; voeg toe</button>
    <span class="muted">${shared() ? '🌐 gedeeld met vrienden' : '💾 alleen in deze browser'}</span>`;
  bar.onsubmit = e => { e.preventDefault(); openAdd({...ctx, q:$('#abQ').value.trim()}); };
}

/* ---------- toevoeg-venster ---------- */
async function searchFor(kind, q){
  if (kind === 'serie') return (await SRC.tvmaze(q)).map(x => ({title:x.title, year:x.year, poster:x.poster, sub:'TVmaze', d:{id:x.tvmazeId, t:x.title, y:x.year}, key:'tvm:' + x.tvmazeId}));
  if (kind === 'film') return (await SRC.imdb(q, 'film')).map(x => ({title:x.title, year:x.year, poster:x.poster, sub:x.sub, d:{t:x.title, y:x.year, imdb:x.imdbID, poster:x.poster}, key:'imdb:' + x.imdbID}));
  if (kind === 'artiest'){ const r = await jsonp(`${DZ}/search/artist?q=${encodeURIComponent(q)}&limit=12`, 24);
    return (r.data || []).map(x => ({title:x.name, year:'', poster:'', sub:(x.nb_fan || 0).toLocaleString('nl-NL') + ' fans · ' + x.nb_album + ' albums', d:{n:x.name, id:x.id}, key:'dz:' + x.id})); }
  if (kind === 'ruimte'){ const r = await getJSON(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=10&format=json&origin=*`, 24);
    return (r.query?.search || []).map(x => ({title:x.title, year:'', poster:'', sub:strip(x.snippet).slice(0, 90) + '…', d:{n:x.title, w:x.title, t:strip(x.snippet)}, key:'wiki:' + x.title})); }
  return [];
}
function secOptions(kind){
  if (kind === 'serie') return FR.map(f => f.name);
  if (kind === 'film') return FILM_COLS.map(c => c.name);
  if (kind === 'artiest') return MUSIC_CATS.map(c => stripEmoji(c[1]));
  if (kind === 'ruimte') return SPACE_CATS.map(c => stripEmoji(c[1]));
  return [];
}
function openAdd(o){
  let ov = $('#addOv');
  if (!ov){ ov = document.createElement('div'); ov.id = 'addOv'; document.body.appendChild(ov); ov.onclick = e => { if (e.target === ov) ov.classList.remove('on'); }; }
  const A = {kind:o.kind, sel:null, res:[]};
  ov.innerHTML = `<div class="panel addbox"><button class="btn red" id="adX" style="float:right">✕</button>
    <h2 style="color:var(--acc)">➕ Toevoegen aan de databank</h2>
    <div class="tools"><select id="adK">${Object.entries(KIND_LBL).map(([k, l]) => `<option value="${k}" ${k === o.kind ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <input type="search" id="adQ" style="flex:1" value="${esc(o.q || '')}" placeholder="Titel of naam…"><button class="btn" id="adGo">Zoeken</button></div>
    <div id="adRes" class="adres"></div>
    <dl class="facts" style="align-items:center;margin-top:10px">
      <dt>Sectie</dt><dd><input type="text" id="adSec" list="adSecL" value="${esc(o.sec || '')}" placeholder="Kies of typ een nieuwe naam" style="width:100%"><datalist id="adSecL"></datalist><small class="muted" id="adSecInfo"></small></dd>
      <dt id="adCatL">Categorie</dt><dd id="adCatD"><input type="text" id="adCat" list="adCatLst" style="width:100%" placeholder="bv. Sci-fi of een nieuwe"><datalist id="adCatLst">${CATS.map(c => `<option value="${esc(stripEmoji(c.name))}">`).join('')}</datalist></dd>
      <dt>Jouw naam</dt><dd><input type="text" id="adBy" value="${esc(SET.naam || '')}" placeholder="zodat je vrienden zien wie het toevoegde" style="width:100%"></dd>
    </dl>
    <div class="tools"><button class="btn" id="adAdd" disabled>Toevoegen</button><span id="adMsg"></span></div>
    <p class="muted" style="font-size:12px">${shared() ? '🌐 Gedeelde databank: je toevoeging is meteen zichtbaar voor iedereen met de uitnodigingslink.' : '💾 Toevoegingen staan nu alleen in deze browser. Koppel in ⚙ Instellingen een gedeelde databank om samen met vrienden toe te voegen.'}</p></div>`;
  ov.classList.add('on');
  const cat0 = o.cat ? stripEmoji((CATS.find(c => c.k === o.cat) || {}).name || '') : '';
  $('#adCat').value = cat0;
  const fillSec = () => {
    A.kind = $('#adK').value;
    $('#adSecL').innerHTML = secOptions(A.kind).map(s => `<option value="${esc(s)}">`).join('');
    const isS = A.kind === 'serie'; $('#adCatL').style.display = $('#adCatD').style.display = isS ? '' : 'none';
    secInfo();
  };
  const secInfo = () => { const v = $('#adSec').value.trim(); $('#adSecInfo').textContent = !v ? '' : secOptions(A.kind).some(s => nrm(s) === nrm(v)) ? '✓ bestaande sectie' : '✨ nieuwe sectie wordt aangemaakt'; };
  const run = async () => {
    const q = $('#adQ').value.trim(); if (!q) return;
    $('#adRes').innerHTML = '<span class="loading">ZOEKEN…</span>'; $('#adMsg').textContent = ''; A.sel = null; $('#adAdd').disabled = true;
    try{ A.res = await searchFor(A.kind, q); }catch{ A.res = []; }
    $('#adRes').innerHTML = A.res.length ? A.res.map((x, i) => { const dup = exists({kind:A.kind, key:x.key, d:x.d});
      return `<div class="adi ${dup ? 'dup' : ''}" data-i="${i}">${x.poster ? `<img src="${esc(x.poster)}" alt="">` : `<span class="mzi" style="--mc:var(--acc)">${esc(mono(x.title))}</span>`}
        <div><b>${esc(x.title)}</b> <span class="muted">${esc(x.year || '')}</span><small>${esc(x.sub || '')}${dup ? ' · staat er al in' : ''}</small></div></div>`; }).join('') : '<p class="muted">Niets gevonden.</p>';
    $('#adRes').querySelectorAll('.adi').forEach(el => el.onclick = () => { $('#adRes').querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); el.classList.add('sel'); A.sel = A.res[+el.dataset.i]; $('#adAdd').disabled = false; $('#adMsg').textContent = ''; });
  };
  $('#adX').onclick = () => ov.classList.remove('on');
  $('#adK').onchange = () => { fillSec(); $('#adRes').innerHTML = ''; if ($('#adQ').value.trim()) run(); };
  $('#adSec').oninput = secInfo;
  $('#adGo').onclick = run; $('#adQ').onkeydown = e => { if (e.key === 'Enter') run(); };
  $('#adAdd').onclick = async () => {
    const sec = $('#adSec').value.trim();
    if (!A.sel) return;
    if (!sec){ $('#adMsg').innerHTML = '<b style="color:var(--red)">Kies of typ eerst een sectie.</b>'; return; }
    SET.naam = $('#adBy').value.trim(); LS.set('sf_settings', SET);
    const r = {kind:A.kind, key:A.sel.key, sec, cat:A.kind === 'serie' ? ($('#adCat').value.trim() || 'Overig') : null, d:A.sel.d, by:SET.naam || null, t:new Date().toISOString()};
    $('#adAdd').disabled = true;
    try{
      const res = await saveRec(r);
      if (res === 'dup'){ $('#adMsg').innerHTML = `<b class="dupmsg">🔁 ${DUP_MSG}</b>`; toast(DUP_MSG); $('#adAdd').disabled = false; return; }
      $('#adMsg').innerHTML = `<b style="color:var(--green,#5dff9b)">✓ “${esc(A.sel.title)}” staat nu in ${esc(sec)}</b>`;
      toast(`“${A.sel.title}” toegevoegd aan ${sec}`);
      renderMainTabs(); setTimeout(() => { ov.classList.remove('on'); goTo(r); }, 900);
    }catch(e){ $('#adMsg').innerHTML = `<b style="color:var(--red)">${esc(e.message)}</b>`; $('#adAdd').disabled = false; }
  };
  fillSec();
  if (o.q) run(); else $('#adQ').focus();
}
function goTo(r){
  if (r.kind === 'serie'){ const f = FR.find(x => nrm(x.name) === nrm(r.sec)); if (f) return go(f.key, 's' + r.d.id); }
  if (r.kind === 'film'){ const c = FILM_COLS.find(x => nrm(x.name) === nrm(r.sec)); if (c) return go('films', 'col-' + c.k); }
  if (r.kind === 'artiest'){ const c = MUSIC_CATS.find(x => nrm(stripEmoji(x[1])) === nrm(stripEmoji(r.sec))); if (c) return go('music', c[0]); }
  if (r.kind === 'ruimte'){ const c = SPACE_CATS.find(x => nrm(stripEmoji(x[1])) === nrm(stripEmoji(r.sec))); if (c) return go('space', c[0]); }
}

/* ---------- instellingen: samen met vrienden ---------- */
const SB_SQL = `create table bijdragen (
  id bigint generated always as identity primary key,
  kind text not null, key text not null, sec text not null, cat text,
  d jsonb not null, by text, t timestamptz default now(),
  unique (kind, key)
);
alter table bijdragen enable row level security;
create policy "iedereen leest" on bijdragen for select using (true);
create policy "iedereen voegt toe" on bijdragen for insert with check (true);`;
const _openSettings = openSettings;
openSettings = function(push){
  _openSettings(push);
  const p = document.createElement('div'); p.className = 'panel det';
  const link = shared() ? location.origin + location.pathname + '?sb=' + encodeURIComponent(SET.sbUrl) + '&k=' + encodeURIComponent(SET.sbKey) : '';
  p.innerHTML = `<h2>Samen met vrienden toevoegen</h2>
    <p class="summary">Met een gratis <a href="https://supabase.com" target="_blank" rel="noopener">Supabase</a>-project delen jij en je vrienden één lijst met toevoegingen. Staat iets er al in, dan krijgt iedereen de melding <i>"${DUP_MSG}"</i></p>
    <ol class="muted" style="font-size:13px"><li>Maak een gratis project op supabase.com.</li><li>Open de <b>SQL Editor</b>, plak de code hieronder en klik Run.</li><li>Kopieer bij <b>Project Settings → API</b> de Project URL en de <b>anon public</b>-sleutel naar de velden hieronder.</li><li>Stuur je vrienden de uitnodigingslink.</li></ol>
    <textarea readonly style="width:100%;height:150px;font-family:monospace;font-size:12px">${esc(SB_SQL)}</textarea>
    <dl class="facts" style="align-items:center">
      <dt>Project URL</dt><dd><input type="text" id="sbU" value="${esc(SET.sbUrl || '')}" placeholder="https://xxxx.supabase.co" style="width:100%"></dd>
      <dt>Anon-sleutel</dt><dd><input type="password" id="sbK" value="${esc(SET.sbKey || '')}" style="width:100%"></dd>
      <dt>Jouw naam</dt><dd><input type="text" id="sbN" value="${esc(SET.naam || '')}" style="width:100%"></dd></dl>
    <div class="tools"><button class="btn" id="sbSave">Koppelen</button>${link ? `<button class="btn blue" id="sbLink">Kopieer uitnodigingslink</button>` : ''}<span id="sbRes" class="muted"></span></div>
    <h2 style="margin-top:14px">Toevoegingen</h2>
    <p class="summary">${CB.list.length} lokaal · ${CB.shared.length} gedeeld.</p>
    <div class="tools"><button class="btn blue" id="cbExp">Exporteren</button><label class="btn alt" style="display:inline-block">Importeren<input type="file" id="cbImp" accept=".json" hidden></label>
      ${shared() && CB.list.length ? `<button class="btn" id="cbPush">Lokale toevoegingen delen</button>` : ''}</div>`;
  $('#left').appendChild(p);
  $('#sbSave').onclick = async () => {
    SET.sbUrl = $('#sbU').value.trim(); SET.sbKey = $('#sbK').value.trim(); SET.naam = $('#sbN').value.trim(); LS.set('sf_settings', SET);
    if (!shared()){ $('#sbRes').textContent = 'Ontkoppeld: toevoegingen blijven lokaal.'; return; }
    $('#sbRes').textContent = 'Testen…';
    try{ const r = await fetch(`${SET.sbUrl.replace(/\/$/, '')}/rest/v1/bijdragen?select=key&limit=1`, {headers:sbHead()}); if (!r.ok) throw new Error('HTTP ' + r.status);
      $('#sbRes').textContent = '✓ gekoppeld'; await loadShared(); openSettings(false); }
    catch(e){ $('#sbRes').textContent = '✗ werkt niet (' + e.message + '). Klopt de URL/sleutel en is de SQL uitgevoerd?'; }
  };
  if ($('#sbLink')) $('#sbLink').onclick = () => navigator.clipboard.writeText(link).then(() => toast('Uitnodigingslink gekopieerd'));
  $('#cbExp').onclick = () => { const b = new Blob([JSON.stringify([...CB.shared, ...CB.list], null, 2)], {type:'application/json'}); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'starfleet-toevoegingen.json'; a.click(); };
  $('#cbImp').onchange = async ev => { try{ const arr = JSON.parse(await ev.target.files[0].text()); let n = 0, dup = 0;
    for (const r of arr){ if (!r.kind || !r.key) continue; (await saveRec(r)) === 'ok' ? n++ : dup++; }
    toast(`${n} toegevoegd, ${dup} stonden er al in`); renderMainTabs(); openSettings(false); }catch{ toast('Ongeldig bestand'); } };
  if ($('#cbPush')) $('#cbPush').onclick = async () => { let n = 0; const loc = CB.list; CB.list = []; LS.set('sf_contrib', []);
    for (const r of loc){ try{ const res = await fetch(`${SET.sbUrl.replace(/\/$/, '')}/rest/v1/bijdragen`, {method:'POST', headers:{...sbHead(), Prefer:'return=minimal'}, body:JSON.stringify(r)}); if (res.ok) n++; }catch{} }
    toast(`${n} toevoegingen gedeeld`); await loadShared(); openSettings(false); };
};

/* ---------- inhaken ---------- */
const _go = go;
go = function(...a){ const r = _go(...a); try{ renderAddBar(); }catch(e){ console.warn(e); } return r; };
if (applyAll()) renderMainTabs();
fromHash(false);
loadShared();
