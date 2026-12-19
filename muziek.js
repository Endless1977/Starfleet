/* =====================================================================
   MUZIEK — artiesten per genre, met Wikipedia-bio en Deezer
   (top-nummers met 30 s fragment, albums met hoezen).
   Gebruikt $, esc, go, LS, getJSON, subTabs, setHash, setBackground uit index.html.
   ===================================================================== */
'use strict';

window.MUSIC_CATS = [
  ['rock',  '🎸 Rock & pop-rock'],
  ['metal', '🤘 Hardrock & metal'],
  ['pop',   '🎤 Pop & disco'],
  ['dance', '🎛 Dance, elektronica & trip-hop'],
  ['gabber','🔨 Gabber & happy hardcore'],
  ['icoon', '⭐ Rockiconen'],
  ['popicoon', '👑 Popiconen'],
  ['nl',    '🇳🇱 Nederpop & Nederlandstalig'],
  ['jazz',  '🎷 Jazz: Miles Davis & kring']
];
/* n = naam, dz = zoeknaam Deezer, w = zoekterm Wikipedia, l = land/stad, j = jaren, t = korte beschrijving, h = bekende nummers */
window.ARTISTS = [
  // ---- rock
  {c:'rock', n:'The Beatles', w:'The Beatles', l:'Liverpool', j:'1960–1970', t:'De band die popmuziek voorgoed veranderde: John, Paul, George en Ringo.', h:['Hey Jude','Let It Be','Yesterday','Come Together']},
  {c:'rock', n:'The Shadows', w:'The Shadows', l:'Londen', j:'1958–', t:'Instrumentale gitaarband rond Hank Marvin, ook de begeleidingsband van Cliff Richard.', h:['Apache','Wonderful Land','FBI']},
  {c:'rock', n:'The Rolling Stones', w:'The Rolling Stones', l:'Londen', j:'1962–', t:'Mick Jagger en Keith Richards: al ruim zestig jaar "the greatest rock and roll band in the world".', h:['(I Can\'t Get No) Satisfaction','Paint It Black','Gimme Shelter','Start Me Up']},
  {c:'rock', n:'Pink Floyd', w:'Pink Floyd', l:'Londen', j:'1965–2014', t:'Psychedelische en progressieve rock. The Dark Side of the Moon (1973) en The Wall (1979).', h:['Wish You Were Here','Comfortably Numb','Another Brick in the Wall','Money']},
  {c:'rock', n:'David Bowie', w:'David Bowie', l:'Londen', j:'1962–2016', t:'De kameleon van de rock: Ziggy Stardust, Aladdin Sane, de Berlijnse jaren en tot slot Blackstar (2016).', h:['Space Oddity','Heroes','Starman','Life on Mars?']},
  {c:'rock', n:'Queen', w:'Queen band', l:'Londen', j:'1970–', t:'Freddie Mercury, Brian May, Roger Taylor en John Deacon. Legendarisch optreden op Live Aid (1985).', h:['Bohemian Rhapsody','Don\'t Stop Me Now','We Will Rock You','Under Pressure']},
  {c:'rock', n:'Golden Earring', w:'Golden Earring', l:'Den Haag', j:'1961–2021', t:'De grootste Nederlandse rockband ooit, met internationale hits.', h:['Radar Love','Twilight Zone','When the Lady Smiles']},
  {c:'rock', n:'R.E.M.', w:'R.E.M. band', l:'Athens, Georgia (VS)', j:'1980–2011', t:'Pioniers van de alternatieve rock, met zanger Michael Stipe.', h:['Losing My Religion','Everybody Hurts','Man on the Moon','The One I Love']},
  {c:'rock', n:'Nirvana', w:'Nirvana band Kurt Cobain', l:'Aberdeen, Washington (VS)', j:'1987–1994', t:'Kurt Cobain, Krist Novoselic en Dave Grohl. Nevermind (1991) bracht grunge naar de wereld.', h:['Smells Like Teen Spirit','Come as You Are','Lithium','Heart-Shaped Box']},
  {c:'rock', n:'The B-52\'s', dz:'The B-52\'s', w:'The B-52s', l:'Athens, Georgia (VS)', j:'1976–', t:'Kleurrijke new wave met bijenkorfkapsels en surfgitaren.', h:['Love Shack','Rock Lobster','Roam']},
  {c:'rock', n:'Primus', w:'Primus band', l:'San Francisco', j:'1984–', t:'Les Claypool en zijn basgitaar: funky, vreemde en virtuoze alternatieve rock. Maakten ook de South Park-tune.', h:['Jerry Was a Race Car Driver','Tommy the Cat','My Name Is Mud','Wynona\'s Big Brown Beaver']},
  {c:'rock', n:'Lenny Kravitz', w:'Lenny Kravitz', l:'New York', j:'1989–', t:'Retro-rock met soul en funk, waarbij hij vaak alle instrumenten zelf speelt.', h:['Are You Gonna Go My Way','Fly Away','American Woman','It Ain\'t Over \'til It\'s Over']},
  // ---- metal & hardrock
  {c:'metal', n:'Metallica', w:'Metallica', l:'Los Angeles', j:'1981–', t:'Thrashmetal-giganten rond James Hetfield en Lars Ulrich. Master of Puppets (1986) en het Black Album (1991).', h:['Enter Sandman','Master of Puppets','Nothing Else Matters','One']},
  {c:'metal', n:'Twisted Sister', w:'Twisted Sister', l:'New York', j:'1972–2016', t:'Glamheavy metal met de geschminkte Dee Snider.', h:['We\'re Not Gonna Take It','I Wanna Rock']},
  {c:'metal', n:'Alice Cooper', w:'Alice Cooper', l:'Detroit', j:'1964–', t:'De uitvinder van shockrock: guillotines, slangen en theater op het podium.', h:['School\'s Out','Poison','No More Mr. Nice Guy','I\'m Eighteen']},
  // ---- pop
  {c:'pop', n:'ABBA', w:'ABBA', l:'Stockholm', j:'1972–1982, 2021–', t:'Agnetha, Björn, Benny en Anni-Frid. Wonnen het Eurovisiesongfestival 1974 met Waterloo en kwamen in 2021 terug met Voyage.', h:['Dancing Queen','Waterloo','Mamma Mia','The Winner Takes It All']},
  {c:'popicoon', n:'Michael Jackson', band:['The Jackson 5'], w:'Michael Jackson', l:'Gary, Indiana (VS)', j:'1964–2009', t:'De King of Pop. Thriller (1982) is het best verkochte album aller tijden.', h:['Billie Jean','Thriller','Beat It','Smooth Criminal']},
  {c:'popicoon', n:'Madonna', w:'Madonna', l:'Bay City, Michigan (VS)', j:'1982–', t:'De Queen of Pop, die zichzelf steeds opnieuw uitvond.', h:['Like a Prayer','Vogue','Like a Virgin','Frozen']},
  {c:'pop', n:'Dido', w:'Dido singer', l:'Londen', j:'1995–', t:'Zachte popliedjes; Thank You werd wereldberoemd als sample in Stan van Eminem.', h:['Thank You','White Flag','Here with Me']},
  {c:'pop', n:'Army of Lovers', w:'Army of Lovers', l:'Stockholm', j:'1987–', t:'Uitbundige Zweedse eurodisco met kostuums vol barok en glitter.', h:['Crucified','Obsession','Israelism']},
  {c:'pop', n:'Kiesza', w:'Kiesza', l:'Calgary (Canada)', j:'2014–', t:'Canadese zangeres en danseres, bekend van de in één shot gefilmde clip van Hideaway.', h:['Hideaway','Giant in My Heart']},
  // ---- dance & elektronica
  {c:'dance', n:'The Prodigy', w:'The Prodigy', l:'Braintree, Essex', j:'1990–', t:'Big beat en rave met Liam Howlett, Maxim en de onvergetelijke Keith Flint († 2019).', h:['Firestarter','Breathe','Out of Space','Smack My Bitch Up']},
  {c:'dance', n:'Aphex Twin', w:'Aphex Twin', l:'Cornwall', j:'1985–', t:'Richard D. James: experimentele elektronica, van ambient tot drill \'n\' bass.', h:['Windowlicker','Come to Daddy','Avril 14th','Xtal']},
  {c:'dance', n:'Red Jerry', w:'Hooj Choons', l:'Londen (Camden/Kentish Town)', j:'1990–', t:'Jeremy Dickens (VK, 1967): dj, producer en remixer. Richtte in 1991 met Phil Howells het dance- en trancelabel Hooj Choons op, dat tot 2002 meer dan 150 releases uitbracht. Ook bekend als Jag Limbo, Red Sun, RJ Project en The Quiet Man.', h:['\'Deeper\' Euphoria (mix, 1999)','Elements (2000)','Deep & Chilled Euphoria (2001)','Wizards of the Sonic (met Westbam, 1998)']},
  {c:'dance', n:'2 Brothers on the 4th Floor', w:'2 Brothers on the 4th Floor', l:'Nederland', j:'1990–', t:'Nederlandse eurodance van de broers Martin en Bobby Boer, met de stem van Des\'Ray en rapper D-Rock.', h:['Never Alone','Dreams (Will Come Alive)','Fly (Through the Starry Night)']},
  {c:'dance', n:'Massive Attack', w:'Massive Attack', l:'Bristol', j:'1988–', t:'De uitvinders van trip-hop. Blue Lines (1991) en Mezzanine (1998).', h:['Unfinished Sympathy','Teardrop','Angel','Protection']},
  {c:'dance', n:'Björk', w:'Björk', l:'Reykjavík', j:'1977–', t:'IJslandse eigenheimer, eerst bij The Sugarcubes en daarna solo met Debut, Post en Homogenic.', h:['Army of Me','It\'s Oh So Quiet','Hyperballad','Human Behaviour']},
  {c:'dance', n:'Beastie Boys', w:'Beastie Boys', l:'New York', j:'1981–2012', t:'Van hardcore punk naar hiphop: Ad-Rock, Mike D en MCA († 2012).', h:['Sabotage','(You Gotta) Fight for Your Right (To Party!)','Intergalactic','No Sleep till Brooklyn']},
  // ---- gabber & happy hardcore
  {c:'gabber', n:'Paul Elstak', w:'Paul Elstak', l:'Rotterdam', j:'1990–', t:'"The King of Happy Hardcore", oprichter van Rotterdam Records. Begon bij Euromasters en Rotterdam Termination Source.', h:['Luv U More','Rainbow in the Sky','The Promised Land']},
  {c:'gabber', n:'Charly Lownoise & Mental Theo', w:'Charly Lownoise & Mental Theo', l:'Den Haag', j:'1993–', t:'Het happy hardcore-duo van de jaren negentig.', h:['Wonderful Days','Stars','Live in Holland']},
  {c:'gabber', n:'Party Animals', w:'Party Animals band', l:'Nederland', j:'1995–', t:'Happy hardcore met mascotte Flappie.', h:['Have You Ever Been Mellow','Hava Naquila','Aquarius']},
  {c:'gabber', n:'Rotterdam Termination Source', w:'Rotterdam Termination Source', l:'Rotterdam', j:'1992–', t:'Een van de eerste Rotterdamse hardcore-acts, met de klassieker Poing.', h:['Poing','Merry X-Mess']},
  {c:'gabber', n:'Euromasters', w:'Euromasters', l:'Rotterdam', j:'1992–', t:'Het oergabberproject van Paul Elstak en Rob Fabrie.', h:['Alles naar de klote','Amsterdam waar lech dat dan?']},
  {c:'gabber', n:'Neophyte', w:'Neophyte DJ', l:'Rotterdam', j:'1992–', t:'Rotterdamse hardcorepioniers met een eigen label, Neophyte Records.', h:[]},
  {c:'gabber', n:'Rotterdam Terror Corps', w:'Rotterdam Terror Corps', l:'Rotterdam', j:'1993–', t:'Harde Rotterdamse gabber, vaste waarde op Thunderdome en Dominator.', h:[]},
  {c:'gabber', n:'3 Steps Ahead', w:'3 Steps Ahead', l:'Nederland', j:'1995–', t:'Gabberhits uit de hoogtijdagen van de ID&T-verzamelaars.', h:['Drop It','Hey Hey Can U Relate']},
  {c:'gabber', n:'DJ Buzz Fuzz', w:'Buzz Fuzz', l:'Nederland', j:'1993–', t:'Hardcore-dj en producer van het eerste uur.', h:[]},
  {c:'gabber', n:'Angerfist', w:'Angerfist', l:'Nederland', j:'2002–', t:'Gemaskerde vaandeldrager van de moderne hardcore.', h:[]},
  {c:'gabber', n:'Scott Brown', w:'Scott Brown DJ', l:'Glasgow', j:'1992–', t:'Schotse hardcore- en happy hardcore-producer.', h:[]},
  {c:'gabber', n:'Hixxy', w:'Hixxy', l:'Engeland', j:'1993–', t:'Een van de grondleggers van de Britse happy hardcore.', h:[]},
  // ---- rockiconen (zelf aangevuld)
  {c:'icoon', n:'Elvis Presley', w:'Elvis Presley', l:'Tupelo, Mississippi (VS)', j:'1954–1977', t:'The King of Rock and Roll.', h:['Heartbreak Hotel','Jailhouse Rock','Suspicious Minds','Hound Dog']},
  {c:'icoon', n:'Jimi Hendrix', band:['The Jimi Hendrix Experience'], w:'Jimi Hendrix', l:'Seattle', j:'1963–1970', t:'De meest invloedrijke elektrische gitarist ooit; legendarisch op Woodstock (1969).', h:['Purple Haze','All Along the Watchtower','Voodoo Child (Slight Return)','Hey Joe']},
  {c:'icoon', n:'Bob Dylan', w:'Bob Dylan', l:'Duluth, Minnesota (VS)', j:'1961–', t:'Singer-songwriter die in 2016 de Nobelprijs voor Literatuur kreeg.', h:['Like a Rolling Stone','Blowin\' in the Wind','Knockin\' on Heaven\'s Door']},
  {c:'rock', n:'The Who', w:'The Who', l:'Londen', j:'1964–', t:'Pete Townshend sloeg zijn gitaren aan gort; ze maakten de rockopera Tommy.', h:['My Generation','Baba O\'Riley','Won\'t Get Fooled Again','Pinball Wizard']},
  {c:'rock', n:'The Doors', w:'The Doors', l:'Los Angeles', j:'1965–1973', t:'Jim Morrison, the Lizard King, en het orgel van Ray Manzarek.', h:['Light My Fire','Riders on the Storm','Break On Through','The End']},
  {c:'metal', n:'Led Zeppelin', w:'Led Zeppelin', l:'Londen', j:'1968–1980', t:'Jimmy Page, Robert Plant, John Paul Jones en John Bonham: de blauwdruk van hardrock.', h:['Stairway to Heaven','Whole Lotta Love','Kashmir','Immigrant Song']},
  {c:'metal', n:'Black Sabbath', w:'Black Sabbath', l:'Birmingham', j:'1968–2025', t:'De uitvinders van heavy metal, met Ozzy Osbourne en de riffs van Tony Iommi.', h:['Paranoid','Iron Man','War Pigs']},
  {c:'metal', n:'Deep Purple', w:'Deep Purple', l:'Hertford', j:'1968–', t:'Hardrockpioniers met het bekendste gitaarriffje ter wereld.', h:['Smoke on the Water','Highway Star','Child in Time']},
  {c:'icoon', n:'Frank Zappa', band:['The Mothers of Invention'], w:'Frank Zappa', l:'Baltimore', j:'1955–1993', t:'Componist, gitarist en satiricus: van The Mothers of Invention tot orkestwerk. Ruim zestig albums.', h:['Bobby Brown','Peaches en Regalia','Joe\'s Garage','Muffin Man']},
  {c:'metal', n:'Kiss', dz:'KISS', w:'Kiss band', l:'New York', j:'1973–', t:'Make-up, vuurspuwen en Gene Simmons\' tong.', h:['Rock and Roll All Nite','I Was Made for Lovin\' You','Detroit Rock City']},
  {c:'metal', n:'AC/DC', w:'AC/DC', l:'Sydney', j:'1973–', t:'Angus Young in schooluniform. Back in Black (1980) is een van de best verkochte albums ooit.', h:['Highway to Hell','Back in Black','Thunderstruck','T.N.T.']},
  {c:'metal', n:'Motörhead', w:'Motörhead', l:'Londen', j:'1975–2015', t:'Lemmy Kilmister: luid, snel en compromisloos.', h:['Ace of Spades','Overkill']},
  {c:'rock', n:'Sex Pistols', w:'Sex Pistols', l:'Londen', j:'1975–1978', t:'Johnny Rotten en Sid Vicious: de punkexplosie in één album.', h:['Anarchy in the U.K.','God Save the Queen','Pretty Vacant']},
  {c:'metal', n:'Iron Maiden', w:'Iron Maiden', l:'Londen', j:'1975–', t:'Galopperende metal met mascotte Eddie.', h:['The Trooper','Run to the Hills','Fear of the Dark']},
  {c:'icoon', n:'Bruce Springsteen', band:['E Street Band'], w:'Bruce Springsteen', l:'New Jersey', j:'1972–', t:'The Boss, met de E Street Band.', h:['Born to Run','Born in the U.S.A.','Dancing in the Dark','Streets of Philadelphia']},
  {c:'rock', n:'U2', w:'U2', l:'Dublin', j:'1976–', t:'Bono en The Edge; The Joshua Tree (1987) en Achtung Baby (1991).', h:['With or Without You','One','Sunday Bloody Sunday','Where the Streets Have No Name']},
  {c:'metal', n:'Guns N\' Roses', w:'Guns N\' Roses', l:'Los Angeles', j:'1985–', t:'Axl Rose en Slash. Appetite for Destruction (1987) is het best verkochte debuutalbum in de VS.', h:['Sweet Child O\' Mine','Welcome to the Jungle','November Rain','Paradise City']},
  {c:'rock', n:'Foo Fighters', w:'Foo Fighters', l:'Seattle', j:'1994–', t:'Dave Grohl na Nirvana.', h:['Everlong','The Pretender','Learn to Fly','Best of You']},
  // ---- rockiconen: de mensen achter de bands
  {c:'icoon', n:'Kurt Cobain', dz:'Nirvana', band:['Nirvana'], w:'Kurt Cobain', l:'Aberdeen, Washington (VS)', j:'1967–1994', t:'Zanger, gitarist en songschrijver van Nirvana; de stem van de grunge-generatie. Onvergetelijk in MTV Unplugged in New York (1993).', h:['Smells Like Teen Spirit','Come as You Are','All Apologies','Heart-Shaped Box']},
  {c:'icoon', n:'Dave Grohl', dz:'Foo Fighters', band:['Nirvana','Foo Fighters'], w:'Dave Grohl', l:'Warren, Ohio (VS)', j:'1969–', t:'Drummer van Nirvana, daarna oprichter en frontman van Foo Fighters.', h:['Everlong','My Hero']},
  {c:'icoon', n:'Freddie Mercury', band:['Queen'], w:'Freddie Mercury', l:'Zanzibar / Londen', j:'1946–1991', t:'Frontman van Queen, met een stembereik van vier octaven. Schreef Bohemian Rhapsody.', h:['Bohemian Rhapsody','Somebody to Love','Barcelona','Living on My Own']},
  {c:'icoon', n:'John Lennon', band:['The Beatles'], w:'John Lennon', l:'Liverpool', j:'1940–1980', t:'Medeoprichter van The Beatles en later solo, vaak samen met Yoko Ono.', h:['Imagine','Instant Karma!','Jealous Guy']},
  {c:'icoon', n:'Paul McCartney', band:['The Beatles'], w:'Paul McCartney', l:'Liverpool', j:'1957–', t:'Bassist en songschrijver van The Beatles, daarna Wings en solo.', h:['Yesterday','Live and Let Die','Band on the Run']},
  {c:'icoon', n:'Mick Jagger', band:['The Rolling Stones'], w:'Mick Jagger', l:'Dartford', j:'1962–', t:'De zanger en het gezicht van The Rolling Stones.', h:['Satisfaction','Sympathy for the Devil']},
  {c:'icoon', n:'Keith Richards', band:['The Rolling Stones'], w:'Keith Richards', l:'Dartford', j:'1962–', t:'Gitarist van The Rolling Stones en bedenker van de riff van Satisfaction.', h:['Satisfaction','Happy']},
  {c:'icoon', n:'Jim Morrison', dz:'The Doors', band:['The Doors'], w:'Jim Morrison', l:'Melbourne, Florida (VS)', j:'1943–1971', t:'"The Lizard King", zanger en dichter van The Doors. Begraven op Père-Lachaise in Parijs.', h:['Light My Fire','Riders on the Storm','The End']},
  {c:'icoon', n:'Pete Townshend', band:['The Who'], w:'Pete Townshend', l:'Londen', j:'1964–', t:'Gitarist en songschrijver van The Who, met zijn windmolenslag; schreef de rockopera Tommy.', h:['My Generation','Pinball Wizard','Let My Love Open the Door']},
  {c:'icoon', n:'Jimmy Page', dz:'Led Zeppelin', band:['Led Zeppelin'], w:'Jimmy Page', l:'Heston (Londen)', j:'1957–', t:'Gitarist bij The Yardbirds en daarna oprichter van Led Zeppelin.', h:['Stairway to Heaven','Whole Lotta Love']},
  {c:'icoon', n:'Robert Plant', band:['Led Zeppelin'], w:'Robert Plant', l:'West Bromwich', j:'1968–', t:'Zanger van Led Zeppelin, daarna solo en met Alison Krauss (Raising Sand, 2007).', h:['Big Log','Rock and Roll (met Led Zeppelin)']},
  {c:'icoon', n:'Ozzy Osbourne', band:['Black Sabbath'], w:'Ozzy Osbourne', l:'Birmingham', j:'1968–2025', t:'"The Prince of Darkness", zanger van Black Sabbath en solo.', h:['Crazy Train','Mr. Crowley','Paranoid (met Black Sabbath)']},
  {c:'icoon', n:'Ritchie Blackmore', dz:'Rainbow', band:['Deep Purple','Rainbow'], w:'Ritchie Blackmore', l:'Weston-super-Mare', j:'1960–', t:'Gitarist van Deep Purple (de riff van Smoke on the Water) en oprichter van Rainbow.', h:['Smoke on the Water','Since You Been Gone (Rainbow)']},
  {c:'icoon', n:'Gene Simmons', dz:'KISS', band:['Kiss'], w:'Gene Simmons', l:'Haifa / New York', j:'1973–', t:'Bassist en "The Demon" van Kiss, met vuurspuwen en die tong.', h:['Rock and Roll All Nite','God of Thunder']},
  {c:'icoon', n:'Angus Young', dz:'AC/DC', band:['AC/DC'], w:'Angus Young', l:'Glasgow / Sydney', j:'1973–', t:'Leadgitarist van AC/DC, in schooluniform en met zijn duckwalk.', h:['Highway to Hell','Thunderstruck']},
  {c:'icoon', n:'Bon Scott', dz:'AC/DC', band:['AC/DC'], w:'Bon Scott', l:'Forfar / Perth', j:'1946–1980', t:'Zanger van AC/DC tot zijn dood in 1980, met Highway to Hell als laatste album.', h:['Highway to Hell','It\'s a Long Way to the Top']},
  {c:'icoon', n:'Lemmy Kilmister', dz:'Motörhead', band:['Hawkwind','Motörhead'], w:'Lemmy', l:'Stoke-on-Trent', j:'1945–2015', t:'Bassist en zanger, eerst bij Hawkwind en daarna oprichter van Motörhead.', h:['Ace of Spades','Overkill']},
  {c:'icoon', n:'Johnny Rotten', dz:'Sex Pistols', band:['Sex Pistols','Public Image Ltd'], w:'John Lydon', l:'Londen', j:'1975–', t:'John Lydon: zanger van de Sex Pistols, daarna Public Image Ltd.', h:['Anarchy in the U.K.','God Save the Queen']},
  {c:'icoon', n:'Bruce Dickinson', band:['Iron Maiden'], w:'Bruce Dickinson', l:'Worksop', j:'1979–', t:'De luchtsirene van Iron Maiden; vloog als piloot zelf de tourvliegtuigen van de band.', h:['The Trooper (met Iron Maiden)','Tears of the Dragon']},
  {c:'icoon', n:'Bono', dz:'U2', band:['U2'], w:'Bono', l:'Dublin', j:'1976–', t:'Paul Hewson, zanger van U2.', h:['With or Without You','One']},
  {c:'icoon', n:'Axl Rose', dz:'Guns N\' Roses', band:['Guns N\' Roses'], w:'Axl Rose', l:'Lafayette, Indiana (VS)', j:'1985–', t:'Zanger van Guns N\' Roses; viel in 2016 in als zanger van AC/DC.', h:['Sweet Child O\' Mine','November Rain']},
  {c:'icoon', n:'Slash', band:['Guns N\' Roses','Velvet Revolver'], w:'Slash musician', l:'Londen / Los Angeles', j:'1985–', t:'Saul Hudson, gitarist met hoge hoed van Guns N\' Roses en Velvet Revolver.', h:['Sweet Child O\' Mine','Anastasia']},
  // ---- popiconen
  {c:'popicoon', n:'Prince', band:['The Revolution'], w:'Prince musician', l:'Minneapolis', j:'1975–2016', t:'Multi-instrumentalist en showman; Purple Rain (1984) maakte hij met The Revolution.', h:['Purple Rain','When Doves Cry','Kiss','1999']},
  {c:'popicoon', n:'Whitney Houston', w:'Whitney Houston', l:'Newark, New Jersey (VS)', j:'1977–2012', t:'"The Voice": een van de best verkopende zangeressen ooit.', h:['I Will Always Love You','I Wanna Dance with Somebody','Greatest Love of All']},
  {c:'popicoon', n:'George Michael', band:['Wham!'], w:'George Michael', l:'Londen', j:'1981–2016', t:'Eerst met Andrew Ridgeley in Wham!, daarna solo met Faith (1987).', h:['Careless Whisper','Faith','Freedom! \'90','Last Christmas (Wham!)']},
  {c:'popicoon', n:'Tina Turner', band:['Ike & Tina Turner'], w:'Tina Turner', l:'Nutbush, Tennessee (VS)', j:'1958–2023', t:'De Queen of Rock \'n\' Roll; maakte in de jaren tachtig een grote solocomeback.', h:['What\'s Love Got to Do with It','The Best','Proud Mary','Private Dancer']},
  {c:'popicoon', n:'Elton John', w:'Elton John', l:'Pinner (Londen)', j:'1962–', t:'Pianist en showman, met teksten van Bernie Taupin.', h:['Your Song','Rocket Man','I\'m Still Standing','Candle in the Wind']},
  {c:'popicoon', n:'Cher', band:['Sonny & Cher'], w:'Cher', l:'El Centro, Californië (VS)', j:'1963–', t:'Begon met Sonny & Cher. Believe (1998) maakte de autotune beroemd.', h:['Believe','If I Could Turn Back Time','I Got You Babe (Sonny & Cher)']},
  {c:'popicoon', n:'Kylie Minogue', w:'Kylie Minogue', l:'Melbourne', j:'1987–', t:'Van de soap Neighbours naar de Australische popkoningin.', h:['Can\'t Get You Out of My Head','The Loco-Motion','Spinning Around']},
  {c:'popicoon', n:'Janet Jackson', band:['The Jacksons'], w:'Janet Jackson', l:'Gary, Indiana (VS)', j:'1982–', t:'Jongste van de familie Jackson; Rhythm Nation 1814 (1989).', h:['Rhythm Nation','That\'s the Way Love Goes','Together Again']},
  {c:'popicoon', n:'Stevie Wonder', w:'Stevie Wonder', l:'Saginaw, Michigan (VS)', j:'1961–', t:'Motown-wonderkind en multi-instrumentalist; Songs in the Key of Life (1976).', h:['Superstition','Sir Duke','I Just Called to Say I Love You']},
  {c:'popicoon', n:'Cyndi Lauper', w:'Cyndi Lauper', l:'New York', j:'1977–', t:'Kleurrijk jaren-tachtigicoon.', h:['Girls Just Want to Have Fun','Time After Time','True Colors']},
  {c:'popicoon', n:'Boy George', dz:'Culture Club', band:['Culture Club'], w:'Boy George', l:'Bexley (Londen)', j:'1981–', t:'Zanger van Culture Club en icoon van de New Romantics.', h:['Karma Chameleon','Do You Really Want to Hurt Me']},
  {c:'popicoon', n:'Annie Lennox', band:['Eurythmics'], w:'Annie Lennox', l:'Aberdeen', j:'1977–', t:'Met Dave Stewart vormde ze Eurythmics; daarna solo.', h:['Sweet Dreams (Eurythmics)','Why','No More I Love You\'s']},
  // ---- Nederland
  {c:'nl', n:'Focus', w:'Focus band', l:'Amsterdam', j:'1969–', t:'Progrock van Thijs van Leer (fluit, orgel, jodelen) en gitarist Jan Akkerman. Wereldhit met Hocus Pocus.', h:['Hocus Pocus','Sylvia','House of the King']},
  {c:'nl', n:'Jan Akkerman', w:'Jan Akkerman', l:'Amsterdam', j:'1960–', t:'Gitarist van Brainbox en Focus, daarna solo in rock, jazz en klassiek. Lezers van Melody Maker kozen hem in 1973 tot beste gitarist ter wereld.', h:['Hocus Pocus (met Focus)','Sylvia (met Focus)']},
  {c:'nl', n:'Earth & Fire', dz:'Earth And Fire', w:'Earth and Fire', l:'Den Haag', j:'1968–', t:'Symfonische rock en pop met zangeres Jerney Kaagman.', h:['Weekend','Memories','Seasons','Storm and Thunder']},
  {c:'nl', n:'De Raggende Manne', w:'De Raggende Manne', l:'Nederland', j:'1988–', t:'Ontstaan in 1988 uit een spontane jamsessie van Bob Fosko, Thijs de Melker, Anthony Del Monte Lyon en Walter Langdon. De VPRO zond de opnamen uit, en zo begon de band.', h:[]},
  {c:'nl', n:'Joost Belinfante', w:'Joost Belinfante', l:'Nederland', j:'', t:'Multi-instrumentalist: trombone, viool, mondharmonica, neusfluit, gitaar, drums en percussie.', h:[]},
  {c:'nl', n:'Corrie en de Grote Brokken', w:'Corrie van Binsbergen', l:'Nederland', j:'1996–', t:'Project van gitarist en componist Corrie van Binsbergen, met twaalf musici uit de Nederlandse pop en jazz.', h:[]},
  {c:'nl', n:'Herman Brood', dz:'Herman Brood & His Wild Romance', w:'Herman Brood', l:'Zwolle', j:'1964–2001', t:'Rock-\'n-rolljunkie, pianist en schilder, met His Wild Romance.', h:['Saturday Night','Never Be Clever','Rock & Roll Junkie']},
  {c:'nl', n:'Shocking Blue', w:'Shocking Blue', l:'Den Haag', j:'1967–1974', t:'Met zangeres Mariska Veres. Venus werd in 1970 een nummer 1-hit in Amerika.', h:['Venus','Never Marry a Railroad Man']},
  {c:'nl', n:'Doe Maar', w:'Doe Maar band', l:'Nederland', j:'1978–1984 (en reünies)', t:'Ska en reggae in het Nederlands, met Henny Vrienten en Ernst Jansz: de Doe Maar-gekte van de vroege jaren tachtig.', h:['Is dit alles','De bom','Smoorverliefd','Pa']},
  // ---- jazz
  {c:'jazz', n:'Miles Davis', w:'Miles Davis', l:'Alton, Illinois (VS)', j:'1944–1991', t:'Trompettist die de jazz telkens opnieuw uitvond: bebop, cool jazz, modale jazz en fusion. Kind of Blue (1959) is het best verkochte jazzalbum ooit; Bitches Brew (1970) begon de jazzrock.', h:['So What','Freddie Freeloader','Bitches Brew','\'Round Midnight']},
  {c:'jazz', n:'Charlie Parker', w:'Charlie Parker', l:'Kansas City', j:'1937–1955', t:'"Bird", grondlegger van de bebop. Bij hem begon de jonge Miles Davis.', h:['Ornithology','Ko-Ko','Yardbird Suite']},
  {c:'jazz', n:'Dizzy Gillespie', w:'Dizzy Gillespie', l:'Cheraw, South Carolina (VS)', j:'1935–1993', t:'Bebop-trompettist met bolle wangen en een omhoog gebogen trompet.', h:['A Night in Tunisia','Salt Peanuts','Manteca']},
  {c:'jazz', n:'Thelonious Monk', w:'Thelonious Monk', l:'New York', j:'1940–1973', t:'Eigenzinnige pianist en componist; speelde met Miles op de Christmas Eve-sessie van 1954.', h:['\'Round Midnight','Straight, No Chaser','Blue Monk']},
  {c:'jazz', n:'John Coltrane', w:'John Coltrane', l:'Hamlet, North Carolina (VS)', j:'1945–1967', t:'Saxofonist in het kwintet van Miles en op Kind of Blue; daarna A Love Supreme (1965).', h:['Giant Steps','My Favorite Things','A Love Supreme','Naima']},
  {c:'jazz', n:'Cannonball Adderley', w:'Cannonball Adderley', l:'Tampa, Florida (VS)', j:'1955–1975', t:'Altsaxofonist op Kind of Blue; zijn album Somethin\' Else (1958) is met Miles als sideman.', h:['Mercy, Mercy, Mercy','Autumn Leaves']},
  {c:'jazz', n:'Bill Evans', w:'Bill Evans pianist', l:'Plainfield, New Jersey (VS)', j:'1955–1980', t:'Lyrische pianist, mede-architect van Kind of Blue.', h:['Waltz for Debby','Peace Piece','Blue in Green']},
  {c:'jazz', n:'Charles Mingus', w:'Charles Mingus', l:'Nogales, Arizona (VS)', j:'1943–1979', t:'Bassist, bandleider en componist; speelde al jong met Miles en Bird.', h:['Goodbye Pork Pie Hat','Moanin\'','Better Git It in Your Soul']},
  {c:'jazz', n:'Dave Brubeck', w:'Dave Brubeck', l:'Concord, Californië (VS)', j:'1951–2012', t:'Cool jazz in vreemde maatsoorten; het album Time Out (1959).', h:['Take Five','Blue Rondo à la Turk']},
  {c:'jazz', n:'Herbie Hancock', w:'Herbie Hancock', l:'Chicago', j:'1961–', t:'Pianist in Miles\' tweede grote kwintet, daarna funk en elektronica.', h:['Cantaloupe Island','Watermelon Man','Chameleon','Rockit']},
  {c:'jazz', n:'Wayne Shorter', w:'Wayne Shorter', l:'Newark, New Jersey (VS)', j:'1959–2023', t:'Saxofonist en hoofdcomponist van het tweede kwintet van Miles; medeoprichter van Weather Report.', h:['Footprints','Speak No Evil','Juju']},
  {c:'jazz', n:'Chick Corea', w:'Chick Corea', l:'Chelsea, Massachusetts (VS)', j:'1962–2021', t:'Speelde elektrische piano op Bitches Brew en richtte Return to Forever op.', h:['Spain','La Fiesta','500 Miles High']},
  {c:'jazz', n:'Weather Report', w:'Weather Report', l:'New York', j:'1970–1986', t:'Fusionband van Joe Zawinul en Wayne Shorter, beide Miles-veteranen, later met Jaco Pastorius.', h:['Birdland','Teen Town','Black Market']},
  {c:'jazz', n:'Mahavishnu Orchestra', w:'Mahavishnu Orchestra', l:'New York', j:'1971–1976', t:'Razendsnelle jazzrock van gitarist John McLaughlin, die op In a Silent Way en Bitches Brew speelde.', h:['Meeting of the Spirits','Birds of Fire']},
  {c:'jazz', n:'Keith Jarrett', w:'Keith Jarrett', l:'Allentown, Pennsylvania (VS)', j:'1964–', t:'Speelde orgel en piano in de elektrische band van Miles (1970–71); daarna het geïmproviseerde The Köln Concert (1975).', h:['The Köln Concert','My Song']}
];

const MZ = {audio:null, playing:null};
function jsonp(url, ttlH = 168){
  if (MEM.has(url)) return Promise.resolve(MEM.get(url));
  const c = LS.get('c:' + url, null);
  if (c && Date.now() - c.t < ttlH * 3.6e6){ MEM.set(url, c.d); return Promise.resolve(c.d); }
  return new Promise((res, rej) => {
    const cb = 'dz' + Math.random().toString(36).slice(2), sc = document.createElement('script');
    const done = () => { delete window[cb]; sc.remove(); clearTimeout(t); };
    const t = setTimeout(() => { done(); rej(new Error('timeout')); }, 12000);
    window[cb] = d => { done(); MEM.set(url, d); if (!LS.set('c:' + url, {t:Date.now(), d})){ pruneCache(); LS.set('c:' + url, {t:Date.now(), d}); } res(d); };
    sc.onerror = () => { done(); rej(new Error('netwerk')); };
    sc.src = url + (url.includes('?') ? '&' : '?') + 'output=jsonp&callback=' + cb;
    document.head.appendChild(sc);
  });
}
const DZ = 'https://api.deezer.com';
const norm = s => String(s).toLowerCase().replace(/^the\s+/, '').replace(/[^a-z0-9]/g, '');
async function dzArtist(a){
  const key = 'dzid:' + (a.dz || a.n), c = LS.get(key, null);
  if (c) return c;
  const r = await jsonp(`${DZ}/search/artist?q=${encodeURIComponent(a.dz || a.n)}&limit=10`);
  const list = (r && r.data) || [];
  const exact = list.filter(x => norm(x.name) === norm(a.dz || a.n)).sort((x, y) => y.nb_fan - x.nb_fan);
  const hit = exact[0] || list[0];
  if (!hit) return null;
  const o = {id:hit.id, name:hit.name, fans:hit.nb_fan, albums:hit.nb_album, link:hit.link};
  LS.set(key, o); return o;
}
async function wikiBio(a){
  for (const lang of ['nl', 'en']){
    try{
      const q = encodeURIComponent(lang === 'nl' ? (a.w || a.n) : (a.w || a.n) + ' music');
      const d = await getJSON(`https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrlimit=1&prop=extracts&exintro=1&explaintext=1&exsentences=5&format=json&origin=*`, 24 * 14);
      const p = d.query && Object.values(d.query.pages)[0];
      if (p && p.extract && p.extract.length > 60) return {lang, title:p.title, text:p.extract};
    }catch{}
  }
  return null;
}

function openMusic(sub, push){
  sub = sub || 'alle'; STATE.sub = sub;
  subTabs([{k:'alle', label:'★ Alle artiesten'}, ...MUSIC_CATS.map(([k, l]) => ({k, label:l}))], sub, k => go('music', k));
  setHash('music/' + sub, push);
  $('#title').textContent = 'Muziek Databank';
  const list = sub === 'alle' ? ARTISTS : ARTISTS.filter(a => a.c === sub);
  const catName = k => (MUSIC_CATS.find(c => c[0] === k) || [, ''])[1];
  const card = a => `<div class="mzc" data-a="${ARTISTS.indexOf(a)}" style="--mc:${mzColor(a.c)}"><div class="mzi">${esc(mono(a.n))}</div>
    <div><b>${esc(a.n)}</b><small>${a.band ? '🎸 ' + esc(a.band.join(', ')) + (a.j ? ' · ' + esc(a.j) : '') : esc([a.l, a.j].filter(Boolean).join(' · '))}</small></div></div>`;
  const groups = sub === 'alle' ? MUSIC_CATS.map(([k, l]) => [l, ARTISTS.filter(a => a.c === k)]) : [[catName(sub), list]];
  $('#left').innerHTML = `<div class="panel"><h2 style="color:var(--acc);font-size:26px">🎵 Muziek</h2>
    <p class="summary">${ARTISTS.length} artiesten en bands. Klik op een naam voor de biografie, de bekendste nummers met een fragment van 30 seconden, en de albums.</p>
    <div class="chips"><input type="search" id="mzQ" placeholder="Zoek elke artiest of band (Deezer)…" style="flex:1;min-width:220px"><button class="btn" id="mzGo">Zoeken</button></div>
    <div id="mzRes"></div></div>
    ${groups.map(([l, arr]) => `<div class="panel"><h3 class="mzh">${esc(l)}</h3><div class="mzgrid">${arr.map(card).join('')}</div></div>`).join('')}`;
  $('#left').querySelectorAll('[data-a]').forEach(el => el.onclick = () => { $('#left').querySelectorAll('.mzc.sel').forEach(x => x.classList.remove('sel')); el.classList.add('sel'); showArtist(ARTISTS[+el.dataset.a]); });
  const doSearch = async () => {
    const q = $('#mzQ').value.trim(); if (!q) return;
    $('#mzRes').innerHTML = '<p class="muted">Zoeken…</p>';
    try{
      const r = await jsonp(`${DZ}/search/artist?q=${encodeURIComponent(q)}&limit=12`, 24);
      $('#mzRes').innerHTML = `<div class="mzgrid" style="margin-top:8px">${(r.data || []).map(x => `<div class="mzc" data-dz="${x.id}" data-n="${esc(x.name)}" style="--mc:#8ec5ff"><div class="mzi">${esc(mono(x.name))}</div><div><b>${esc(x.name)}</b><small>${(x.nb_fan || 0).toLocaleString('nl-NL')} fans · ${x.nb_album} albums</small></div></div>`).join('') || '<p class="muted">Niets gevonden.</p>'}</div>`;
      $('#mzRes').querySelectorAll('[data-dz]').forEach(el => el.onclick = () => {
        const a = {n:el.dataset.n, c:'', l:'', j:'', t:'', h:[]}; LS.set('dzid:' + a.n, {id:+el.dataset.dz, name:a.n}); showArtist(a);
      });
    }catch{ $('#mzRes').innerHTML = '<p class="muted">Deezer is nu niet bereikbaar.</p>'; }
  };
  $('#mzGo').onclick = doSearch; $('#mzQ').onkeydown = e => { if (e.key === 'Enter') doSearch(); };
  $('#right').innerHTML = `<div class="panel det"><h2>Muziek</h2><p class="summary">Kies links een artiest. Je hoort per nummer een gratis fragment van 30 seconden via Deezer, en je kunt doorklikken naar Spotify, YouTube, Deezer en Wikipedia.</p>
    <h4>Genres</h4><div class="chips">${MUSIC_CATS.map(([k, l]) => `<a class="chip" href="#music/${k}">${esc(l)} <b>${ARTISTS.filter(a => a.c === k).length}</b></a>`).join('')}</div></div>`;
  setBackground([]);
}
const mono = n => n.replace(/^the\s+/i, '').split(/[\s&-]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const mzColor = c => ({rock:'#ff9c00', metal:'#ff4d4d', pop:'#ff6fb5', dance:'#00e5ff', gabber:'#5dff9b', icoon:'#ffcc66', popicoon:'#ff9cf0', nl:'#ff8c1a', jazz:'#c9a0ff'})[c] || '#8ec5ff';

async function showArtist(a){
  const tok = Symbol(); showArtist.t = tok;
  stopPreview();
  const q = encodeURIComponent(a.n);
  $('#right').innerHTML = `<div class="panel det"><h2 style="color:${mzColor(a.c)}">${esc(a.n)}</h2>
    ${a.l ? `<div class="chips"><span class="chip">📍 ${esc(a.l)}</span>${a.j ? `<span class="chip">📅 ${esc(a.j)}</span>` : ''}<span class="chip">${esc((MUSIC_CATS.find(c => c[0] === a.c) || [, ''])[1])}</span></div>` : ''}
    ${a.band ? `<h4>Band${a.band.length > 1 ? 's' : ''}</h4><div class="chips">${a.band.map(b => { const x = ARTISTS.find(y => y.n === b);
      return x ? `<button class="btn" data-band="${ARTISTS.indexOf(x)}">🎸 ${esc(b)} →</button>` : `<a class="chip link" target="_blank" rel="noopener" href="https://nl.wikipedia.org/w/index.php?search=${encodeURIComponent(b)}">🎸 ${esc(b)} ↗</a>`; }).join('')}</div>` : ''}
    ${a.dz && a.band ? `<p class="muted" style="font-size:12px">De nummers hieronder zijn van ${esc(a.dz)}.</p>` : ''}
    ${a.t ? `<p class="summary">${esc(a.t)}</p>` : ''}
    ${a.h && a.h.length ? `<h4>Bekendste nummers</h4><div class="chips">${a.h.map(h => `<span class="chip">♪ ${esc(h)}</span>`).join('')}</div>` : ''}
    <div class="chips" style="margin:10px 0">
      <a class="chip link" target="_blank" rel="noopener" href="https://open.spotify.com/search/${q}">Spotify ↗</a>
      <a class="chip link" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${q}">YouTube ↗</a>
      <a class="chip link" target="_blank" rel="noopener" href="https://www.deezer.com/search/${q}">Deezer ↗</a>
      <a class="chip link" target="_blank" rel="noopener" href="https://musicbrainz.org/search?type=artist&query=${q}">MusicBrainz ↗</a>
      <a class="chip link" target="_blank" rel="noopener" href="https://www.setlist.fm/search?query=${q}">Setlists ↗</a></div>
    <div id="mzBio"><p class="muted">Biografie laden…</p></div>
    <h4>Top-nummers <small class="muted">(fragment van 30 s)</small></h4><div id="mzTop"><p class="muted">Laden…</p></div>
    <h4>Albums</h4><div id="mzAlb"><p class="muted">Laden…</p></div></div>`;
  $('#right').querySelectorAll('[data-band]').forEach(b => b.onclick = () => showArtist(ARTISTS[+b.dataset.band]));
  wikiBio(a).then(b => { if (showArtist.t !== tok) return;
    $('#mzBio').innerHTML = b ? `<h4>Biografie <small class="muted">(Wikipedia ${b.lang.toUpperCase()})</small></h4><p class="summary">${esc(b.text)}</p>
      <p><a target="_blank" rel="noopener" href="https://${b.lang}.wikipedia.org/wiki/${encodeURIComponent(b.title.replace(/ /g, '_'))}">${esc(b.title)} op Wikipedia ↗</a></p>` : ''; });
  try{
    const ar = await dzArtist(a); if (showArtist.t !== tok) return;
    if (!ar) throw 0;
    const [top, alb] = await Promise.all([jsonp(`${DZ}/artist/${ar.id}/top?limit=10`), dzAlbums(ar.id)]);
    if (showArtist.t !== tok) return;
    const tr = (top && top.data) || [];
    $('#mzTop').innerHTML = tr.length ? `<ol class="mztracks">${tr.map((t, i) => `<li><button class="mzplay" data-p="${esc(t.preview || '')}" ${t.preview ? '' : 'disabled'} title="Fragment afspelen">▶</button>
      <img src="${esc(t.album?.cover_small || '')}" alt="" loading="lazy"><span><b>${esc(t.title)}</b><small>${esc(t.album?.title || '')} · ${Math.floor(t.duration / 60)}:${String(t.duration % 60).padStart(2, '0')}</small></span></li>`).join('')}</ol>` : '<p class="muted">Geen nummers gevonden.</p>';
    $('#mzTop').querySelectorAll('.mzplay').forEach(b => b.onclick = () => playPreview(b));
    const seen = new Set(), albums = (alb || []).filter(x => x.record_type === 'album' && !seen.has(norm(x.title)) && seen.add(norm(x.title)))
      .sort((x, y) => (x.release_date || '').localeCompare(y.release_date || ''));
    const albHtml = arr => arr.map(x => `<a href="${esc(x.link)}" target="_blank" rel="noopener" title="${esc(x.title)}"><img src="${esc(x.cover_medium)}" alt="" loading="lazy"><b>${esc(x.title)}</b><small>${esc((x.release_date || '').slice(0, 4))}</small></a>`).join('');
    $('#mzAlb').innerHTML = albums.length ? `<div class="mzalb">${albHtml(albums.slice(0, 24))}</div>
      ${albums.length > 24 ? `<button class="btn" id="mzMore" style="margin-top:8px">Toon alle ${albums.length} albums</button>` : ''}
      <p class="muted" style="font-size:12px">${albums.length} albums volgens Deezer (${ar.fans ? ar.fans.toLocaleString('nl-NL') + ' fans' : ''}). Heruitgaven en verzamelalbums kunnen ertussen staan; Deezer geeft vaak de datum van de heruitgave.</p>` : '<p class="muted">Geen albums gevonden.</p>';
    if ($('#mzMore')) $('#mzMore').onclick = () => { $('#mzAlb .mzalb').innerHTML = albHtml(albums); $('#mzMore').remove(); };
    const covers = albums.map(x => x.cover_xl || x.cover_big).filter(Boolean);
    if (covers.length && STATE.fr === 'music'){
      const slides = []; for (let i = 0; i < covers.length && i < 20; i += 5) slides.push({type:'collage', urls:covers.slice(i, i + 5)});
      setBackground(slides);
    }
  }catch{ if (showArtist.t === tok){ $('#mzTop').innerHTML = '<p class="muted">Deezer is nu niet bereikbaar.</p>'; $('#mzAlb').innerHTML = ''; } }
}
async function dzAlbums(id){
  const out = [];
  for (let i = 0; i < 4; i++){
    const r = await jsonp(`${DZ}/artist/${id}/albums?limit=100&index=${i * 100}`);
    const d = (r && r.data) || []; out.push(...d);
    if (!r || !r.next || d.length < 100) break;
  }
  return out;
}
function stopPreview(){ if (MZ.audio){ MZ.audio.pause(); MZ.audio = null; } if (MZ.playing){ MZ.playing.textContent = '▶'; MZ.playing.classList.remove('on'); MZ.playing = null; } }
function playPreview(btn){
  const was = MZ.playing === btn; stopPreview(); if (was || !btn.dataset.p) return;
  MZ.audio = new Audio(btn.dataset.p); MZ.audio.volume = .8; MZ.audio.play().catch(() => toast('Afspelen lukt niet in deze browser'));
  MZ.playing = btn; btn.textContent = '■'; btn.classList.add('on');
  MZ.audio.onended = stopPreview;
}
