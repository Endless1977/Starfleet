/* =====================================================================
   FILMCOLLECTIES — franchises en klassiekers, met kijkvolgorde.
   Klik op een film: opzoeken via IMDb (poster + id), details en scores via showItem,
   en toevoegen aan Mijn films. Gebruikt functies uit index.html.
   ===================================================================== */
'use strict';
/* films: [titel, jaar, noot]; chrono (optioneel): titels in verhaalvolgorde */
window.FILM_COLS = [
  {k:'trek', name:'Star Trek', c:'#ff9c00', note:'Alle bioscoopfilms, van de originele crew tot de Kelvin-tijdlijn.', films:[
    ['Star Trek: The Motion Picture',1979,'De originele crew en V\'Ger'],
    ['Star Trek II: The Wrath of Khan',1982,'"KHAAAN!"'],
    ['Star Trek III: The Search for Spock',1984],
    ['Star Trek IV: The Voyage Home',1986,'De walvissen in San Francisco'],
    ['Star Trek V: The Final Frontier',1989],
    ['Star Trek VI: The Undiscovered Country',1991,'Afscheid van de originele crew'],
    ['Star Trek Generations',1994,'Kirk ontmoet Picard'],
    ['Star Trek: First Contact',1996,'De Borg en Zefram Cochrane'],
    ['Star Trek: Insurrection',1998],
    ['Star Trek: Nemesis',2002,'Laatste TNG-film'],
    ['Star Trek',2009,'Kelvin-tijdlijn: nieuwe cast'],
    ['Star Trek Into Darkness',2013],
    ['Star Trek Beyond',2016],
    ['Star Trek: Section 31',2025,'Streamingfilm (Paramount+)']]},
  {k:'sw', name:'Star Wars (hoofdfilms)', c:'#ffe066', note:'Alleen de negen Skywalker-films, geen spin-offs.', films:[
    ['Star Wars',1977,'Episode IV – A New Hope'],
    ['The Empire Strikes Back',1980,'Episode V'],
    ['Return of the Jedi',1983,'Episode VI'],
    ['Star Wars: Episode I – The Phantom Menace',1999],
    ['Star Wars: Episode II – Attack of the Clones',2002],
    ['Star Wars: Episode III – Revenge of the Sith',2005],
    ['Star Wars: The Force Awakens',2015,'Episode VII'],
    ['Star Wars: The Last Jedi',2017,'Episode VIII'],
    ['Star Wars: The Rise of Skywalker',2019,'Episode IX']],
   chrono:['Star Wars: Episode I – The Phantom Menace','Star Wars: Episode II – Attack of the Clones','Star Wars: Episode III – Revenge of the Sith','Star Wars','The Empire Strikes Back','Return of the Jedi','Star Wars: The Force Awakens','Star Wars: The Last Jedi','Star Wars: The Rise of Skywalker']},
  {k:'term', name:'Terminator', c:'#ff3b3b', note:'"I\'ll be back."', films:[
    ['The Terminator',1984],['Terminator 2: Judgment Day',1991],['Terminator 3: Rise of the Machines',2003],
    ['Terminator Salvation',2009,'Zonder Schwarzenegger (alleen digitaal)'],['Terminator Genisys',2015],['Terminator: Dark Fate',2019,'Direct vervolg op T2']]},
  {k:'alien', name:'Alien', c:'#7fff9a', note:'"In space no one can hear you scream."', films:[
    ['Alien',1979],['Aliens',1986],['Alien 3',1992],['Alien: Resurrection',1997],
    ['Alien vs. Predator',2004,'Cross-over'],['Aliens vs. Predator: Requiem',2007,'Cross-over'],
    ['Prometheus',2012,'Prequel'],['Alien: Covenant',2017,'Prequel'],['Alien: Romulus',2024,'Speelt tussen Alien en Aliens']],
   chrono:['Prometheus','Alien: Covenant','Alien','Alien: Romulus','Aliens','Alien 3','Alien: Resurrection','Alien vs. Predator','Aliens vs. Predator: Requiem']},
  {k:'pred', name:'Predator', c:'#d4e04a', note:'"Get to the choppa!"', films:[
    ['Predator',1987],['Predator 2',1990],['Alien vs. Predator',2004,'Cross-over'],['Aliens vs. Predator: Requiem',2007,'Cross-over'],
    ['Predators',2010],['The Predator',2018],['Prey',2022,'Prequel in 1719'],['Predator: Killer of Killers',2025,'Animatiefilm'],['Predator: Badlands',2025]]},
  {k:'indy', name:'Indiana Jones', c:'#c9733a', note:'Harrison Ford met hoed en zweep.', films:[
    ['Raiders of the Lost Ark',1981],['Indiana Jones and the Temple of Doom',1984,'Prequel (speelt in 1935)'],['Indiana Jones and the Last Crusade',1989],
    ['Indiana Jones and the Kingdom of the Crystal Skull',2008],['Indiana Jones and the Dial of Destiny',2023]],
   chrono:['Indiana Jones and the Temple of Doom','Raiders of the Lost Ark','Indiana Jones and the Last Crusade','Indiana Jones and the Kingdom of the Crystal Skull','Indiana Jones and the Dial of Destiny']},
  {k:'mcu', name:'Marvel: Iron Man t/m Endgame', c:'#ff4d4d', note:'De Infinity Saga (fase 1–3), inclusief Black Widow, die zich in die tijdlijn afspeelt.', films:[
    ['Iron Man',2008],['The Incredible Hulk',2008],['Iron Man 2',2010],['Thor',2011],['Captain America: The First Avenger',2011],['The Avengers',2012],
    ['Iron Man 3',2013],['Thor: The Dark World',2013],['Captain America: The Winter Soldier',2014],['Guardians of the Galaxy',2014],['Avengers: Age of Ultron',2015],['Ant-Man',2015],
    ['Captain America: Civil War',2016],['Doctor Strange',2016],['Guardians of the Galaxy Vol. 2',2017],['Spider-Man: Homecoming',2017],['Thor: Ragnarok',2017],
    ['Black Panther',2018],['Avengers: Infinity War',2018],['Ant-Man and the Wasp',2018],['Captain Marvel',2019],['Avengers: Endgame',2019],['Spider-Man: Far From Home',2019,'Epiloog van de saga'],
    ['Black Widow',2021,'Speelt tussen Civil War en Infinity War']],
   chrono:['Captain America: The First Avenger','Captain Marvel','Iron Man','Iron Man 2','The Incredible Hulk','Thor','The Avengers','Iron Man 3','Thor: The Dark World','Captain America: The Winter Soldier','Guardians of the Galaxy','Guardians of the Galaxy Vol. 2','Avengers: Age of Ultron','Ant-Man','Captain America: Civil War','Black Widow','Black Panther','Spider-Man: Homecoming','Doctor Strange','Thor: Ragnarok','Ant-Man and the Wasp','Avengers: Infinity War','Avengers: Endgame','Spider-Man: Far From Home']},
  {k:'xmen', name:'X-Men', c:'#ffcc33', note:'De X-Men-films van Fox.', films:[
    ['X-Men',2000],['X2',2003],['X-Men: The Last Stand',2006],['X-Men Origins: Wolverine',2009],['X-Men: First Class',2011],['The Wolverine',2013],
    ['X-Men: Days of Future Past',2014],['X-Men: Apocalypse',2016],['Logan',2017],['Dark Phoenix',2019],['The New Mutants',2020]],
   chrono:['X-Men: First Class','X-Men Origins: Wolverine','X-Men: Days of Future Past','X-Men: Apocalypse','X-Men','X2','X-Men: The Last Stand','The Wolverine','Dark Phoenix','Logan']},
  {k:'dp', name:'Deadpool', c:'#e0303a', note:'Ryan Reynolds en de vierde muur.', films:[['Deadpool',2016],['Deadpool 2',2018],['Deadpool & Wolverine',2024,'Deadpool in het MCU']]},
  {k:'arnold', name:'Arnold Schwarzenegger', c:'#c2a060', note:'Zijn films in hoofd- of grote rollen.', films:[
    ['Hercules in New York',1970,'Debuut als "Arnold Strong"'],['Stay Hungry',1976],['Pumping Iron',1977,'Bodybuilding-documentaire'],
    ['Conan the Barbarian',1982],['The Terminator',1984],['Conan the Destroyer',1984],['Red Sonja',1985],['Commando',1985],['Raw Deal',1986],
    ['Predator',1987],['The Running Man',1987],['Red Heat',1988],['Twins',1988],['Total Recall',1990],['Kindergarten Cop',1990],
    ['Terminator 2: Judgment Day',1991],['Last Action Hero',1993],['True Lies',1994],['Junior',1994],['Eraser',1996],['Jingle All the Way',1996],
    ['Batman & Robin',1997,'Als Mr. Freeze'],['End of Days',1999],['The 6th Day',2000],['Collateral Damage',2002],['Terminator 3: Rise of the Machines',2003],
    ['The Expendables 2',2012],['The Last Stand',2013],['Escape Plan',2013],['Sabotage',2014],['The Expendables 3',2014],['Maggie',2015],
    ['Terminator Genisys',2015],['Aftermath',2017],['Terminator: Dark Fate',2019]]},
  {k:'rocky', name:'Rocky & Creed', c:'#ff6b3d', note:'"Yo, Adrian!"', films:[
    ['Rocky',1976],['Rocky II',1979],['Rocky III',1982],['Rocky IV',1985,'Tegen Ivan Drago'],['Rocky V',1990],['Rocky Balboa',2006],
    ['Creed',2015],['Creed II',2018],['Creed III',2023]]},
  {k:'rambo', name:'Rambo', c:'#6b8e23', note:'Sylvester Stallone als John Rambo.', films:[
    ['First Blood',1982],['Rambo: First Blood Part II',1985],['Rambo III',1988],['Rambo',2008],['Rambo: Last Blood',2019]]},
  {k:'expend', name:'The Expendables', c:'#8d93b8', note:'Alle actiehelden in één film.', films:[['The Expendables',2010],['The Expendables 2',2012],['The Expendables 3',2014],['Expend4bles',2023]]},
  {k:'diehard', name:'Die Hard', c:'#ff8c1a', note:'"Yippee-ki-yay."', films:[['Die Hard',1988],['Die Hard 2',1990],['Die Hard with a Vengeance',1995],['Live Free or Die Hard',2007],['A Good Day to Die Hard',2013]]},
  {k:'lethal', name:'Lethal Weapon', c:'#5c9dff', note:'"I\'m too old for this..."', films:[['Lethal Weapon',1987],['Lethal Weapon 2',1989],['Lethal Weapon 3',1992],['Lethal Weapon 4',1998]]},
  {k:'madmax', name:'Mad Max', c:'#e0a020', note:'Woestijn, V8\'s en Max Rockatansky.', films:[['Mad Max',1979],['Mad Max 2',1981,'The Road Warrior'],['Mad Max Beyond Thunderdome',1985],['Mad Max: Fury Road',2015],['Furiosa: A Mad Max Saga',2024]]},
  {k:'robo', name:'RoboCop', c:'#a8c8ff', note:'"Dead or alive, you\'re coming with me."', films:[['RoboCop',1987],['RoboCop 2',1990],['RoboCop 3',1993],['RoboCop',2014,'Remake']]},
  {k:'bttf', name:'Back to the Future', c:'#ff5c5c', note:'Marty, Doc en de DeLorean.', films:[['Back to the Future',1985],['Back to the Future Part II',1989],['Back to the Future Part III',1990]]},
  {k:'gb', name:'Ghostbusters', c:'#9aff6b', note:'"Who you gonna call?"', films:[['Ghostbusters',1984],['Ghostbusters II',1989],['Ghostbusters: Afterlife',2021],['Ghostbusters: Frozen Empire',2024]]},
  {k:'bhc', name:'Beverly Hills Cop', c:'#ffd27a', note:'Eddie Murphy als Axel Foley.', films:[['Beverly Hills Cop',1984],['Beverly Hills Cop II',1987],['Beverly Hills Cop III',1994],['Beverly Hills Cop: Axel F',2024]]},
  {k:'matrix', name:'The Matrix', c:'#3fff6b', note:'Rode pil of blauwe pil?', films:[['The Matrix',1999],['The Matrix Reloaded',2003],['The Matrix Revolutions',2003],['The Matrix Resurrections',2021]]},
  {k:'jp', name:'Jurassic Park', c:'#ffb347', note:'"Life finds a way."', films:[['Jurassic Park',1993],['The Lost World: Jurassic Park',1997],['Jurassic Park III',2001],['Jurassic World',2015],['Jurassic World: Fallen Kingdom',2018],['Jurassic World Dominion',2022],['Jurassic World Rebirth',2025]]},
  {k:'scifi80', name:'Sci-fi uit de jaren 80', c:'#c9a0ff', note:'Krull, The Last Starfighter, Enemy Mine en hun tijdgenoten.', films:[
    ['Flash Gordon',1980,'Muziek van Queen'],['Outland',1981],['Escape from New York',1981],['Tron',1982],['Blade Runner',1982],['E.T. the Extra-Terrestrial',1982],['The Thing',1982],
    ['Krull',1983],['WarGames',1983],['The Last Starfighter',1984],['Dune',1984,'Van David Lynch'],['Starman',1984],['2010: The Year We Make Contact',1984],
    ['Enemy Mine',1985],['Explorers',1985],['Cocoon',1985],['Lifeforce',1985],['Short Circuit',1986,'Johnny 5'],['Flight of the Navigator',1986],['Highlander',1986],['Big Trouble in Little China',1986],
    ['Innerspace',1987],['*batteries not included',1987],['Spaceballs',1987],['They Live',1988],['Short Circuit 2',1988],['The Abyss',1989]]},
  {k:'scifi90', name:'Sci-fi uit de jaren 90', c:'#8ec5ff', note:'Van Stargate tot Event Horizon.', films:[
    ['Stargate',1994,'De film vóór SG-1'],['Independence Day',1996],['Mars Attacks!',1996],['Men in Black',1997],['The Fifth Element',1997],['Starship Troopers',1997],['Event Horizon',1997],
    ['Contact',1997],['Gattaca',1997],['Armageddon',1998],['Deep Impact',1998],['Dark City',1998],['Galaxy Quest',1999,'Liefdevolle Star Trek-parodie'],['eXistenZ',1999]]},
  {k:'classic', name:'Klassiekers van vóór 1980', c:'#e0e0e0', note:'Waar het allemaal begon.', films:[
    ['The Day the Earth Stood Still',1951],['Forbidden Planet',1956,'Met Robby the Robot'],['2001: A Space Odyssey',1968],['Planet of the Apes',1968],
    ['Silent Running',1972],['Dark Star',1974],['Logan\'s Run',1976],['Close Encounters of the Third Kind',1977],['The Black Hole',1979]]},
  {k:'space', name:'Ruimte-thrillers (2000+)', c:'#00e5ff', note:'De nieuwere generatie: The Island, Gravity, Life en verwanten.', films:[
    ['Pitch Black',2000],['Minority Report',2002],['The Island',2005],['Serenity',2005,'De film na Firefly'],['Sunshine',2007],['Moon',2009],['Pandorum',2009],['District 9',2009],
    ['Tron: Legacy',2010],['Gravity',2013],['Edge of Tomorrow',2014],['Interstellar',2014],['The Martian',2015],['Life',2017],['Blade Runner 2049',2017],['Dune',2021,'Van Denis Villeneuve'],['Dune: Part Two',2024]]}
];

const FCOL = {order:'release'};
const filmItem = (t, y) => ({kind:'film', title:t, year:String(y), poster:'', overview:'', source:'Collectie'});
const inMine = (t, y) => DB.films.some(x => x.title.toLowerCase() === t.toLowerCase() && (!x.year || !y || String(x.year) === String(y)));
async function resolveFilm(t, y){
  const key = 'fres:' + t + '|' + y, c = LS.get(key, null);
  if (c) return c;
  let best = null;
  try{
    const list = await SRC.imdb(t, 'film');
    const n = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
    best = list.find(r => n(r.title) === n(t) && Math.abs(+r.year - y) <= 1) || list.find(r => Math.abs(+r.year - y) <= 1) || list.find(r => n(r.title) === n(t)) || null;
  }catch{}
  const it = best ? {...best, title:t, year:String(y)} : filmItem(t, y);
  if (best) LS.set(key, it);
  return it;
}
function renderCollections(){
  $('#left').innerHTML = `<div class="panel"><h2 style="color:var(--acc);font-size:24px">🎬 Filmcollecties</h2>
    <p class="muted">${FILM_COLS.length} collecties met ${FILM_COLS.reduce((a, c) => a + c.films.length, 0)} films. Klik op een collectie voor de kijkvolgorde. Je ziet per collectie hoeveel films al in <b>Mijn films</b> staan.</p></div>
    <div class="panel"><div class="fcgrid">${FILM_COLS.map(c => { const have = c.films.filter(f => inMine(f[0], f[1])).length;
      return `<a class="fcc" href="#films/col-${c.k}" style="--mc:${c.c}"><b>${esc(c.name)}</b><small>${c.films.length} films · ${esc(String(c.films[0][1]))}–${esc(String(Math.max(...c.films.map(f => f[1]))))}</small>
        <span class="fcbar"><i style="width:${Math.round(have / c.films.length * 100)}%"></i></span><small>${have}/${c.films.length} in Mijn films</small></a>`; }).join('')}</div></div>`;
  $('#right').innerHTML = `<div class="panel det"><h2>Filmcollecties</h2><p class="summary">Franchises en losse klassiekers, vooral sci-fi en actie uit de jaren '70, '80 en '90. Klik op een film voor poster, synopsis en scores. Met <b>+ alles toevoegen</b> zet je een hele reeks in één keer in Mijn films.</p></div>`;
}
function renderCollection(k){
  const c = FILM_COLS.find(x => x.k === k); if (!c) return renderCollections();
  const order = FCOL.order === 'chrono' && c.chrono ? c.chrono.map(t => c.films.find(f => f[0] === t)).filter(Boolean) : c.films;
  $('#left').innerHTML = `<div class="panel"><h2 style="color:${c.c};font-size:26px">${esc(c.name)}</h2><p class="summary">${esc(c.note || '')}</p>
    <div class="chips">${c.chrono ? `<button class="btn ${FCOL.order === 'release' ? 'red' : ''}" data-o="release">Releasevolgorde</button><button class="btn ${FCOL.order === 'chrono' ? 'red' : ''}" data-o="chrono">Chronologisch (verhaal)</button>` : ''}
      <button class="btn" id="fcAll">+ alles toevoegen aan Mijn films</button><a class="chip" href="#films/cols">← alle collecties</a></div>
    <ol class="order" id="fcList">${order.map(([t, y, n], i) => `<li data-t="${esc(t)}" data-y="${y}" class="film"><div>${esc(t)} <span class="kind f">FILM</span>${inMine(t, y) ? ' <span class="kind s">✓ IN MIJN FILMS</span>' : ''}${n ? `<small>${esc(n)}</small>` : ''}</div><span class="y">${y}</span></li>`).join('')}</ol></div>`;
  $('#left').querySelectorAll('[data-o]').forEach(b => b.onclick = () => { FCOL.order = b.dataset.o; renderCollection(k); });
  $('#fcList').querySelectorAll('li').forEach(li => li.onclick = async () => {
    $('#fcList').querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); li.classList.add('sel');
    $('#right').innerHTML = '<div class="panel"><span class="loading">FILM WORDT OPGEZOCHT…</span></div>';
    const it = await resolveFilm(li.dataset.t, +li.dataset.y);
    if (!it.overview){ try{
      const d = await getJSON(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(it.title + ' ' + it.year + ' film')}&gsrlimit=1&prop=extracts&exintro=1&explaintext=1&exsentences=4&format=json&origin=*`, 24 * 30);
      const p = d.query && Object.values(d.query.pages)[0]; if (p && p.extract) it.overview = p.extract + ' (Wikipedia)';
    }catch{} }
    showItem(it);
  });
  $('#fcAll').onclick = async () => {
    const b = $('#fcAll'); b.disabled = true; let added = 0;
    for (const [i, [t, y]] of c.films.entries()){
      b.textContent = `Bezig… ${i + 1}/${c.films.length}`;
      if (inMine(t, y)) continue;
      const it = await resolveFilm(t, y);
      DB.films.unshift({...it, uid:Date.now().toString(36) + Math.random().toString(36).slice(2, 6), added:new Date().toISOString().slice(0, 10), watched:false, my:0, notes:'', col:c.name});
      added++;
    }
    saveDB(); toast(`${added} films uit ${c.name} toegevoegd`); renderCollection(k);
  };
  $('#right').innerHTML = `<div class="panel det"><h2>${esc(c.name)}</h2><p class="summary">Klik links op een film voor de poster, de synopsis en de IMDb- en Rotten Tomatoes-scores, en om hem toe te voegen.</p>
    <p class="muted">${c.films.filter(f => inMine(f[0], f[1])).length} van ${c.films.length} staan al in Mijn films.</p></div>`;
  // achtergrond: posters van de eerste films
  Promise.all(c.films.slice(0, 10).map(f => resolveFilm(f[0], f[1]))).then(list => {
    if (STATE.fr !== 'films' || STATE.sub !== 'col-' + k) return;
    const urls = list.map(x => x.poster).filter(Boolean);
    const slides = []; for (let i = 0; i < urls.length; i += 5) slides.push({type:'collage', urls:urls.slice(i, i + 5)});
    setBackground(slides);
  });
}
