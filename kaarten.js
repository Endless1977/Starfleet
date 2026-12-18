/* =====================================================================
   RUIMTEVAART — KAARTEN: zonnestelsel en heelal (overzicht)
   Gebruikt $, esc, go, SPACE, SPACE_LIVE, showProbe uit index.html.
   ===================================================================== */
'use strict';

/* Planeten: a = halve lange as (AE), L0 = gemiddelde lengte op J2000 (graden), P = omlooptijd (dagen) */
window.PLANETS = [
  {n:'Mercurius', a:0.387, L0:252.25, P:87.97,   r:4,  c:'#b7a99a', d:'4.879 km', m:'0', dag:'59 aarddagen', cat:'binnen',
   t:'De kleinste planeet en het dichtst bij de zon. Overdag 430 °C, \'s nachts −180 °C. MESSENGER bracht hem volledig in kaart; BepiColombo draait er sinds november 2026 omheen.'},
  {n:'Venus', a:0.723, L0:181.98, P:224.70,  r:7,  c:'#f2d38b', d:'12.104 km', m:'0', dag:'243 aarddagen (achteruit)', cat:'binnen',
   t:'Een broeikas met een dampkring van koolzuurgas en wolken van zwavelzuur: aan de oppervlakte 465 °C en 92 keer de luchtdruk op aarde. De Sovjet-Venera-landers maakten er de enige foto\'s vanaf het oppervlak.'},
  {n:'Aarde', a:1.000, L0:100.46, P:365.256, r:7,  c:'#4fa3ff', d:'12.742 km', m:'1 (de Maan)', dag:'24 uur', cat:'aarde',
   t:'Thuis. De enige plek waarvan we zeker weten dat er leven is. De lichtblauwe stip die Voyager 1 in 1990 fotografeerde vanaf 6 miljard km.'},
  {n:'Mars', a:1.524, L0:355.45, P:686.98,  r:5,  c:'#ff6b3d', d:'6.779 km', m:'2 (Phobos en Deimos)', dag:'24 u 37 min', cat:'mars',
   t:'De rode planeet, met Olympus Mons (de hoogste vulkaan van het zonnestelsel) en Valles Marineris. De meest bezochte planeet na de aarde: rovers als Curiosity en Perseverance rijden er rond.'},
  {n:'Jupiter', a:5.203, L0:34.40, P:4332.59, r:16, c:'#e0b48a', d:'139.820 km', m:'ruim 90', dag:'9 u 56 min', cat:'buiten',
   t:'De reus van het zonnestelsel: zwaarder dan alle andere planeten samen. De Grote Rode Vlek is een storm groter dan de aarde. De maan Europa heeft waarschijnlijk een oceaan onder het ijs.'},
  {n:'Saturnus', a:9.537, L0:49.94, P:10759.22, r:14, c:'#f0d9a0', d:'116.460 km', m:'ruim 270', dag:'10 u 33 min', cat:'buiten', ring:true,
   t:'De planeet met de ringen, van ijs en gesteente. Zo licht dat hij zou drijven in een (heel groot) bad water. Cassini draaide er 13 jaar omheen; Huygens landde in 2005 op de maan Titan.'},
  {n:'Uranus', a:19.19, L0:313.23, P:30688.5, r:10, c:'#9ee7ec', d:'50.724 km', m:'29', dag:'17 u 14 min', cat:'buiten',
   t:'Een ijsreus die op zijn kant ligt (as 98° gekanteld), waardoor elke pool 42 jaar zon en 42 jaar nacht krijgt. Alleen Voyager 2 is er langsgevlogen, in 1986.'},
  {n:'Neptunus', a:30.07, L0:304.88, P:60182,  r:10, c:'#5b7cff', d:'49.244 km', m:'16', dag:'16 u 6 min', cat:'buiten',
   t:'De buitenste planeet, met de snelste winden van het zonnestelsel (ruim 2.000 km/u). Ontdekt in 1846 door wiskunde, nog vóór iemand hem had gezien. Voyager 2 bezocht hem in 1989.'},
  {n:'Ceres', a:2.77, L0:153.0, P:1680, r:3, c:'#9a9a9a', d:'940 km', m:'0', dag:'9 u', cat:'klein', dwerg:true,
   t:'Dwergplaneet en het grootste object in de planetoïdengordel. Dawn draaide er van 2015 tot 2018 omheen en vond heldere zoutvlekken in de krater Occator.'},
  {n:'Pluto', a:39.48, L0:238.9, P:90560, r:3, c:'#d9b38c', d:'2.377 km', m:'5 (o.a. Charon)', dag:'6,4 aarddagen', cat:'buiten', dwerg:true,
   t:'Tot 2006 de negende planeet, nu een dwergplaneet in de Kuipergordel. New Horizons vloog er in 2015 langs en vond het hartvormige ijsveld Tombaugh Regio.'},
  {n:'Eris', a:67.8, L0:205, P:203830, r:3, c:'#e8e8f0', d:'2.326 km', m:'1 (Dysnomia)', dag:'15,8 aarddagen', cat:'klein', dwerg:true,
   t:'Dwergplaneet in de verstrooide schijf, nu zo\'n 96 AE van de zon. De ontdekking in 2005 leidde ertoe dat Pluto zijn planeetstatus verloor.'}
];
/* richting (ecliptische lengte, graden) waarin de verste sondes ons zonnestelsel verlaten, ongeveer */
window.PROBE_DIR = {'Voyager 1':255, 'Voyager 2':290, 'Pioneer 10':70, 'Pioneer 11':285, 'New Horizons':287};
window.PROBE_DY = {'Voyager 2':22, 'Pioneer 11':-18, 'New Horizons':4};

/* Heelal: ly = afstand in lichtjaren, ra = rechte klimming (uren) als richting op de kaart */
window.COSMOS = [
  {n:'Voyager 1', ly:0.00274, ra:17.2, c:'#00e5ff', k:'Sonde', t:'Het verste door mensen gemaakte voorwerp: ruim één lichtdag van huis. Om Alpha Centauri te bereiken zou Voyager 1 nog zo\'n 75.000 jaar nodig hebben (hij vliegt er overigens niet heen).', probe:'Voyager 1'},
  {n:'Proxima Centauri', ly:4.24, ra:14.3, c:'#ff7a5c', k:'Rode dwerg', dy:-18, t:'De dichtstbijzijnde ster na de zon. Draait om Alpha Centauri A en B. Heeft minstens één planeet in de leefbare zone: Proxima b. Het doel van het project Breakthrough Starshot.'},
  {n:'Alpha Centauri A & B', ly:4.37, ra:14.66, c:'#ffe28a', k:'Dubbelster', t:'Het dichtstbijzijnde sterrenstelsel: twee zonachtige sterren plus Proxima. Aan de zuidelijke hemel de op twee na helderste ster. In Star Trek de thuisbasis van Zefram Cochrane na de eerste warpvlucht.'},
  {n:"Barnards ster", ly:5.96, ra:17.96, c:'#ff7a5c', k:'Rode dwerg', al:1, t:'De ster met de snelste eigen beweging aan de hemel. In 2024 werden er vier kleine planeten bij gevonden.'},
  {n:'Wolf 359', ly:7.86, ra:10.94, c:'#ff7a5c', k:'Rode dwerg', t:'Een van de dichtstbijzijnde sterren. Bij Trekkies bekend van de slag bij Wolf 359 (2367), waar de Borg 39 Federatieschepen vernietigden.'},
  {n:'Sirius', ly:8.6, ra:6.75, c:'#cfe3ff', k:'Dubbelster', al:1, t:'De helderste ster aan de nachthemel, in het sterrenbeeld Grote Hond. Heeft een witte dwerg als begeleider, Sirius B.'},
  {n:'Epsilon Eridani', ly:10.5, ra:3.55, c:'#ffc078', k:'Ster met planeet', dy:22, t:'Een jonge, zonachtige ster met een stofschijf en minstens één gasreus. In Babylon 5 de ster waarbij het station staat.'},
  {n:'Tau Ceti', ly:11.9, ra:1.73, c:'#ffe28a', k:'Zonachtige ster', t:'Lijkt sterk op de zon en heeft mogelijk meerdere planeten. Een klassieker in sciencefiction.'},
  {n:'40 Eridani (Vulcan)', ly:16.3, ra:4.25, c:'#ffc078', k:'Drievoudige ster', t:'Een drievoudig sterrenstelsel. Gene Roddenberry en astronomen wezen 40 Eridani A aan als de ster van Spocks thuisplaneet Vulcan.'},
  {n:'Vega', ly:25, ra:18.6, c:'#cfe3ff', k:'Heldere ster', t:'Een van de helderste sterren van de noordelijke hemel. In de film Contact komt het signaal van Vega.'},
  {n:'Arcturus', ly:36.7, ra:14.26, c:'#ffb36b', k:'Rode reus', al:1, t:'De helderste ster van het noordelijk halfrond, een oranje reus in Ossenhoeder.'},
  {n:'TRAPPIST-1', ly:40.7, ra:23.1, c:'#ff5c5c', k:'Planetenstelsel', t:'Een kleine rode dwerg met zeven aardachtige planeten, waarvan er drie in de leefbare zone liggen.'},
  {n:'Aldebaran', ly:65, ra:4.6, c:'#ffa060', k:'Rode reus', al:1, t:'Het rode oog van de Stier. Pioneer 10 vliegt in die richting en komt er over ongeveer twee miljoen jaar in de buurt.'},
  {n:'Poolster', ly:433, ra:2.53, c:'#fff3c0', k:'Superreus', t:'Staat bijna precies boven de noordpool van de aarde en lijkt daardoor stil te staan. Zeelieden navigeerden er eeuwenlang op.'},
  {n:'Pleiaden (Zevengesternte)', ly:444, ra:3.79, c:'#a8c8ff', k:'Sterrenhoop', t:'Een open sterrenhoop van jonge blauwe sterren, met het blote oog zichtbaar als een klein steelpannetje.'},
  {n:'Betelgeuze', ly:548, ra:5.92, c:'#ff6a3d', k:'Rode superreus', al:1, t:'De rode schouder van Orion. Zal ooit als supernova ontploffen; dan is hij zelfs overdag te zien.'},
  {n:'Orionnevel', ly:1344, ra:5.59, c:'#ff8fd1', k:'Nevel', t:'Een kraamkamer van sterren, onder Orions gordel met het blote oog als vlekje te zien.'},
  {n:'Krabnevel', ly:6500, ra:5.58, c:'#9affd0', k:'Supernovarest', t:'De resten van een supernova die in 1054 zo fel was dat hij wekenlang overdag te zien was. In het hart draait een pulsar 30 keer per seconde.'},
  {n:'Melkwegcentrum (Sgr A*)', ly:26700, ra:17.76, c:'#ffcc66', k:'Zwart gat', t:'Het centrum van onze Melkweg, met een superzwaar zwart gat van 4 miljoen zonsmassa\'s. In 2022 voor het eerst afgebeeld door de Event Horizon Telescope.'},
  {n:'Grote Magelhaense Wolk', ly:160000, ra:5.39, c:'#c9a0ff', k:'Dwergsterrenstelsel', t:'Een begeleider van de Melkweg, met het blote oog te zien vanaf het zuidelijk halfrond.'},
  {n:'Kleine Magelhaense Wolk', ly:200000, ra:0.88, c:'#c9a0ff', k:'Dwergsterrenstelsel', dy:-16, al:1, t:'De kleine zus van de Grote Magelhaense Wolk.'},
  {n:'Andromedastelsel', ly:2.5e6, ra:0.71, c:'#8ec5ff', k:'Spiraalstelsel', dy:10, t:'Het dichtstbijzijnde grote sterrenstelsel en het verste object dat je met het blote oog kunt zien. Botst over zo\'n 4 à 5 miljard jaar met de Melkweg.'},
  {n:'Driehoeksnevel (M33)', ly:2.73e6, ra:1.56, c:'#8ec5ff', k:'Spiraalstelsel', t:'Het derde grote stelsel van de Lokale Groep, na Andromeda en de Melkweg.'},
  {n:'Virgocluster', ly:5.4e7, ra:12.45, c:'#ffd27a', k:'Cluster', dy:-14, t:'Een cluster van zo\'n 1.500 sterrenstelsels, het hart van onze Lokale Supercluster.'},
  {n:'Grote Attractor', ly:2.5e8, ra:16.25, c:'#ff9cf0', k:'Zwaartekrachtcentrum', t:'Het zwaartekrachtcentrum van de Laniakea-supercluster, waar de Melkweg en duizenden andere stelsels naartoe bewegen.'},
  {n:'3C 273 (quasar)', ly:2.4e9, ra:12.48, c:'#5dff9b', k:'Quasar', dy:20, t:'De eerste ontdekte quasar en de helderste: het actieve hart van een ver sterrenstelsel.'},
  {n:'Kosmische achtergrondstraling', ly:4.6e10, ra:21.6, c:'#ff6b6b', k:'Rand van het waarneembare heelal', al:1, dy:-14, t:'Het oudste licht dat we kunnen zien, uitgezonden zo\'n 380.000 jaar na de oerknal. Door de uitdijing ligt die rand nu op ongeveer 46,5 miljard lichtjaar.'}
];

const SVGNS = 'http://www.w3.org/2000/svg';
function starfield(n, size, seed){
  let s = seed || 7, out = '';
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) out += `<circle cx="${(rnd() * size).toFixed(1)}" cy="${(rnd() * size).toFixed(1)}" r="${(rnd() * 1.2 + .2).toFixed(2)}" fill="#fff" opacity="${(rnd() * .6 + .15).toFixed(2)}"/>`;
  return out;
}
const fmtNum = (v, d = 0) => v.toLocaleString('nl-NL', {maximumFractionDigits:d});

/* ---------------- ZONNESTELSEL ---------------- */
function renderSolarMap(mode){
  mode = mode || renderSolarMap.mode || 'log'; renderSolarMap.mode = mode;
  const W = 1000, C = W / 2, R = 470, days = (Date.now() - Date.UTC(2000, 0, 1, 12)) / 864e5;
  const rad = a => mode === 'log' ? 34 + (R - 34) * Math.log10(a / 0.3) / Math.log10(200 / 0.3) : 22 + (R - 22) * a / 5.6;
  const ang = L => (L - 90) * Math.PI / 180; /* 0° (lentepunt) naar rechts, tegen de klok in */
  const xy = (a, L) => { const r = rad(a), t = -(L * Math.PI / 180); return [C + r * Math.cos(t), C + r * Math.sin(t)]; };
  const vis = p => mode === 'log' || p.a <= 5.6;
  let g = starfield(260, W, 11);
  const band = (a1, a2, col, label) => {
    if (mode !== 'log' && a1 > 5.6) return '';
    const r1 = rad(a1), r2 = rad(Math.min(a2, mode === 'log' ? 1e9 : 5.6));
    return `<circle cx="${C}" cy="${C}" r="${(r1 + r2) / 2}" fill="none" stroke="${col}" stroke-width="${r2 - r1}" opacity=".13"/>
      <text x="${C}" y="${label === 'Planetoïdengordel' ? C + r2 + 18 : C - r2 - 4}" text-anchor="middle" class="mapl dim">${label}</text>`;
  };
  g += band(2.2, 3.3, '#c9a0ff', 'Planetoïdengordel');
  if (mode === 'log'){
    g += band(30, 50, '#8ec5ff', 'Kuipergordel');
    g += `<circle cx="${C}" cy="${C}" r="${rad(120)}" fill="none" stroke="#00e5ff" stroke-dasharray="6 6" opacity=".5"/>
      <text x="${C}" y="${C - rad(120) - 6}" text-anchor="middle" class="mapl" fill="#00e5ff">Heliopauze (~120 AE)</text>`;
  }
  PLANETS.forEach((p, i) => {
    if (!vis(p)) return;
    g += `<circle cx="${C}" cy="${C}" r="${rad(p.a)}" fill="none" stroke="${p.c}" stroke-width="${p.dwerg ? .8 : 1.2}" ${p.dwerg ? 'stroke-dasharray="3 5"' : ''} opacity=".45"/>`;
  });
  g += `<circle cx="${C}" cy="${C}" r="22" fill="url(#sun)"/><circle cx="${C}" cy="${C}" r="13" fill="#fff6c0" data-sun="1" style="cursor:pointer"/>`;
  PLANETS.forEach((p, i) => {
    if (!vis(p)) return;
    const L = (p.L0 + 360 * days / p.P) % 360, [x, y] = xy(p.a, L);
    g += `<g class="mapo" data-p="${i}">
      ${p.ring ? `<ellipse cx="${x}" cy="${y}" rx="${p.r * 1.9}" ry="${p.r * .6}" fill="none" stroke="#e8d6a0" stroke-width="2.5" opacity=".85"/>` : ''}
      <circle cx="${x}" cy="${y}" r="${p.r}" fill="${p.c}" style="filter:drop-shadow(0 0 6px ${p.c})"/>
      <circle cx="${x}" cy="${y}" r="${Math.max(p.r + 8, 14)}" fill="transparent"/>
      <text x="${x}" y="${y - p.r - 6}" text-anchor="middle" class="mapl" fill="${p.c}">${esc(p.n)}</text></g>`;
  });
  if (mode === 'log'){
    SPACE_LIVE.forEach(o => {
      const km = o.km + (Date.now() - Date.parse(o.anchor)) / 1000 * o.v, au = km / 149597870.7;
      const x = SPACE.find(s => s.w === o.n), [px, py] = xy(Math.min(au, 200), PROBE_DIR[o.n] ?? 0);
      g += `<g class="mapo" data-probe="${SPACE.indexOf(x)}"><path d="M${px} ${py - 6}L${px + 5} ${py + 4}L${px - 5} ${py + 4}Z" fill="#00e5ff" style="filter:drop-shadow(0 0 5px #00e5ff)"/>
        <circle cx="${px}" cy="${py}" r="12" fill="transparent"/>
        <text x="${px + 9}" y="${py + 6 + (PROBE_DY[o.n] || 0)}" class="mapl" fill="#7fefff" style="font-size:17px">${esc(o.n)} · ${fmtNum(au)} AE</text></g>`;
    });
  }
  $('#left').innerHTML = `<div class="panel"><h2 style="color:var(--cyan);font-size:26px;text-shadow:0 0 12px var(--cyan)">☀️ Kaart van het zonnestelsel</h2>
    <p class="summary">De planeten staan op hun positie van vandaag, gezien van boven de noordpool van de aarde. Klik op een planeet of sonde voor details.</p>
    <div class="chips" style="margin-bottom:8px">
      <button class="btn ${mode === 'log' ? 'red' : ''}" data-m="log">Hele zonnestelsel (logaritmisch)</button>
      <button class="btn ${mode === 'lin' ? 'red' : ''}" data-m="lin">Tot Jupiter (op schaal)</button></div>
    <svg viewBox="0 0 ${W} ${W}" class="spacemap"><defs><radialGradient id="sun"><stop offset="0" stop-color="#fff3a0"/><stop offset=".5" stop-color="#ffb300" stop-opacity=".8"/><stop offset="1" stop-color="#ff7a00" stop-opacity="0"/></radialGradient></defs>${g}</svg>
    <p class="muted" style="font-size:12px">${mode === 'log' ? 'Afstanden logaritmisch, anders past alles niet op één kaart: Neptunus staat 78 keer zo ver van de zon als Mercurius. De richting van de sondes is bij benadering.' : 'Afstanden op schaal (de planeten zelf niet). Dwergplaneten in stippellijn.'} Planeetgrootte niet op schaal; banen vereenvoudigd tot cirkels.</p></div>`;
  const L = $('#left');
  L.querySelectorAll('[data-m]').forEach(b => b.onclick = () => renderSolarMap(b.dataset.m));
  L.querySelectorAll('[data-p]').forEach(el => el.onclick = () => showPlanet(PLANETS[+el.dataset.p]));
  L.querySelectorAll('[data-probe]').forEach(el => el.onclick = () => showProbe(SPACE[+el.dataset.probe]));
  L.querySelector('[data-sun]').onclick = () => showPlanet({n:'De Zon', c:'#ffcc33', d:'1.392.700 km', m:'8 planeten, 5 dwergplaneten', dag:'ca. 25 dagen (evenaar)', cat:'zon',
    t:'Een gele dwergster van 4,6 miljard jaar oud, goed voor 99,86% van alle massa in het zonnestelsel. Het licht doet 8 minuten en 20 seconden over de reis naar de aarde. Parker Solar Probe kwam er het dichtst bij.'});
  showPlanet(PLANETS[2], true);
}
function showPlanet(p, intro){
  const missions = p.cat ? SPACE.filter(x => x.c === p.cat) : [];
  const catName = (SPACE_CATS.find(c => c[0] === p.cat) || [, ''])[1];
  $('#right').innerHTML = `<div class="panel det"><h2 style="color:${p.c}">${esc(p.n)}${p.dwerg ? ' <small class="muted">dwergplaneet</small>' : ''}</h2>
    <div class="chips">
      ${p.a ? `<span class="chip">Afstand tot de zon: <b>${fmtNum(p.a, 2)} AE</b> (${fmtNum(p.a * 149.6, 0)} mln km)</span>` : ''}
      ${p.P ? `<span class="chip">Jaar: <b>${p.P < 1000 ? fmtNum(p.P, 0) + ' dagen' : fmtNum(p.P / 365.25, 1) + ' jaar'}</b></span>` : ''}
      <span class="chip">Diameter: <b>${esc(p.d)}</b></span><span class="chip">Dag: <b>${esc(p.dag)}</b></span><span class="chip">Manen: <b>${esc(p.m)}</b></span></div>
    <p class="summary">${esc(p.t)}</p>
    ${p.a ? `<p class="muted">Licht van de zon doet er ${p.a * 8.317 < 60 ? fmtNum(p.a * 8.317, 1) + ' minuten' : fmtNum(p.a * 8.317 / 60, 1) + ' uur'} over.</p>` : ''}
    ${missions.length ? `<h4>Missies · ${esc(catName)}</h4><div class="chips">${missions.slice(0, 14).map(x => `<button class="btn" data-i="${SPACE.indexOf(x)}">${esc(x.n)}</button>`).join('')}</div>
      <p><a href="#space/${p.cat}">Alle missies in ${esc(catName)} →</a></p>` : ''}
    ${intro ? '<p class="muted">Klik links op een andere planeet.</p>' : ''}</div>`;
  $('#right').querySelectorAll('[data-i]').forEach(b => b.onclick = () => showProbe(SPACE[+b.dataset.i]));
}

/* ---------------- HEELAL ---------------- */
function renderCosmosMap(){
  const W = 1000, C = W / 2, R = 470, lo = -3, hi = Math.log10(5e10);
  const rad = ly => ly <= 0 ? 0 : 18 + (R - 18) * (Math.log10(ly) - lo) / (hi - lo);
  let g = starfield(420, W, 29);
  /* ringen per factor 10 */
  const lbl = {'-2':'0,01 lj', '-1':'0,1 lj', '0':'1 lichtjaar', '1':'10 lj', '2':'100 lj', '3':'1.000 lj', '4':'10.000 lj', '5':'100.000 lj', '6':'1 miljoen lj', '7':'10 miljoen lj', '8':'100 miljoen lj', '9':'1 miljard lj', '10':'10 miljard lj'};
  for (let e = -2; e <= 10; e++){
    const r = rad(10 ** e);
    g += `<circle cx="${C}" cy="${C}" r="${r}" fill="none" stroke="#5c9dff" stroke-width="${e === 0 ? 1.2 : .6}" opacity="${e === 0 ? .55 : .28}"/>
      <text x="${C + r * Math.cos(1.05) + 3}" y="${C + r * Math.sin(1.05) + 5}" class="mapl dim" style="font-size:14px">${lbl[e]}</text>`;
  }
  const band = (a, b, col, label, op = .12) => {
    const r1 = rad(a), r2 = rad(b);
    return `<circle cx="${C}" cy="${C}" r="${(r1 + r2) / 2}" fill="none" stroke="${col}" stroke-width="${r2 - r1}" opacity="${op}"/>
      <text x="${C - (r1 + r2) / 2 + 5}" y="${C}" text-anchor="middle" transform="rotate(-90 ${C - (r1 + r2) / 2} ${C})" class="mapl" fill="${col}" opacity=".85" style="font-size:16px">${label}</text>`;
  };
  g += band(0.03, 1.5, '#8ec5ff', 'Oortwolk (kometen)');
  g += band(1500, 50000, '#ffcc66', 'Melkweg (schijf ~100.000 lj breed)', .08);
  g += band(1e6, 5e6, '#c9a0ff', 'Lokale Groep', .07);
  g += `<circle cx="${C}" cy="${C}" r="${rad(4.6e10)}" fill="none" stroke="#ff6b6b" stroke-width="3" opacity=".5"/>`;
  g += `<circle cx="${C}" cy="${C}" r="16" fill="url(#sun2)"/><circle cx="${C}" cy="${C}" r="7" fill="#fff3a0" data-c="-1" style="cursor:pointer"/>
    <text x="${C}" y="${C - 14}" text-anchor="middle" class="mapl" fill="#ffcc33">Zon</text>`;
  COSMOS.forEach((o, i) => {
    const r = rad(o.ly), t = -(o.ra / 24 * 2 * Math.PI), x = C + r * Math.cos(t), y = C + r * Math.sin(t);
    g += `<g class="mapo" data-c="${i}"><circle cx="${x}" cy="${y}" r="${o.probe ? 4 : 5}" fill="${o.c}" style="filter:drop-shadow(0 0 6px ${o.c})"/>
      <circle cx="${x}" cy="${y}" r="13" fill="transparent"/>
      <text x="${o.al ? x - 8 : x + 8}" y="${y + 6 + (o.dy || 0)}" ${o.al ? 'text-anchor="end"' : ''} class="mapl" fill="${o.c}">${esc(o.n)}</text></g>`;
  });
  $('#left').innerHTML = `<div class="panel"><h2 style="color:var(--cyan);font-size:26px;text-shadow:0 0 12px var(--cyan)">🌌 Kaart van het heelal</h2>
    <p class="summary">Van Voyager 1 tot de rand van het waarneembare heelal. Elke ring is tien keer zo ver als de vorige. Klik op een punt voor details.</p>
    <svg viewBox="0 0 ${W} ${W}" class="spacemap"><defs><radialGradient id="sun2"><stop offset="0" stop-color="#fff3a0"/><stop offset="1" stop-color="#ff9c00" stop-opacity="0"/></radialGradient></defs>${g}</svg>
    <p class="muted" style="font-size:12px">Afstanden logaritmisch. De richting komt overeen met de plek aan de hemel (rechte klimming), zodat objecten die aan de hemel bij elkaar staan, zoals Orion en de Krabnevel, ook hier bij elkaar staan. Dit is een overzicht, geen sterrenkaart.</p></div>`;
  $('#left').querySelectorAll('[data-c]').forEach(el => el.onclick = () => showCosmos(+el.dataset.c));
  showCosmos(1);
}
function showCosmos(i){
  const o = i < 0 ? {n:'De Zon', ly:0, c:'#ffcc33', k:'Onze ster', t:'Het middelpunt van deze kaart. Van hieruit gezien is zelfs de dichtstbijzijnde ster 268.000 keer zo ver als de zon van de aarde.'} : COSMOS[i];
  const km = o.ly * 9.4607e12, voy = km / (16.99 * 3600 * 24 * 365.25);
  $('#right').innerHTML = `<div class="panel det"><h2 style="color:${o.c}">${esc(o.n)}</h2>
    <div class="chips"><span class="chip">${esc(o.k)}</span>
      ${o.ly ? `<span class="chip">Afstand: <b>${o.ly < 0.1 ? fmtNum(o.ly * 365.25, 1) + ' lichtdagen' : o.ly >= 1e6 ? fmtNum(o.ly / 1e6, 1) + ' miljoen lichtjaar' : fmtNum(o.ly, o.ly < 100 ? 2 : 0) + ' lichtjaar'}</b></span>
      <span class="chip">${km < 1e15 ? fmtNum(km / 1e9, 1) + ' miljard km' : km.toExponential(1).replace('e+', ' × 10^') + ' km'}</span>` : ''}</div>
    <p class="summary">${esc(o.t)}</p>
    ${o.ly && !o.probe ? `<p class="muted">Het licht dat je vannacht ziet, vertrok ${o.ly < 1 ? fmtNum(o.ly * 365.25, 0) + ' dagen' : fmtNum(o.ly, 0) + ' jaar'} geleden. Met de snelheid van Voyager 1 (17 km/s) ben je er ${fmtNum(voy, 0)} jaar over onderweg.</p>` : ''}
    ${o.probe ? `<button class="btn" id="cosProbe">Open de missie</button>` : ''}
    <p><a href="https://nl.wikipedia.org/w/index.php?search=${encodeURIComponent(o.n.replace(/\s*\(.*\)/, ''))}" target="_blank" rel="noopener">Wikipedia ↗</a></p></div>`;
  if (o.probe){ const x = SPACE.find(s => s.w === o.probe); $('#cosProbe').onclick = () => showProbe(x); }
}
