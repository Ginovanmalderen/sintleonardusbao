# Vrije Basisschool Sint-Leonardus — Zoutleeuw

Statische site op de gedeelde Aura-basis (`~/brand/aura-scholen/web/`).
Geen buildstap: HTML + één CSS-systeem + een kleine school.css + `aura.js`.
De map kan ongewijzigd op elke webserver of shared hosting gezet worden.

- **School**: Gesubsidieerde Vrije Basisschool Sint-Leonardus, Stationsstraat 16, 3440 Zoutleeuw
- **Telefoon**: 011 78 20 88 · directie 0486 40 37 74 · **e-mail**: directie@gvbszoutleeuw.be
- **Directie**: Tim Goutsmit · **companyName in Entra**: `SLZO` (203 accounts, oktober 2026)
- **Oude site**: www.gvbszoutleeuw.be (Joomla) — vervangen door deze map

### 19-12-2026 (Johan): kerstuitnodiging weg van de homepage, groepsfoto in de sectie Welkom

- De reclame/uitnodiging van de leerlingenraad voor het kerstfeest van 18 december is van
  `index.html`: de poster-miniatuur (`figure.poster#kerstfeest`), de link naar `#kerstfeest-groot`,
  het lichtkader (`div.lichtkader#kerstfeest-groot`) en het inline script dat het kader bij elk
  bezoek opensloeg, zijn alle drie verwijderd. Er staat niets meer over `kerstfeest` of
  `lichtkader` in de html.
- De figuur in de sectie Welkom is nu een gewone `figure.foto` met de **groepsfoto**:
  `assets/img/groepsfoto.webp` (1200×900, 95 kB), gemaakt van
  `~/brand/aura-scholen/fotos/sint-leonardus-bao-zoutleeuw/groepsfoto.jpg` (2000×1500, 392 kB,
  het team in een kring rond de camera, samen een hartje met de handen). Geen link, geen zoom,
  geen caption. Alt-tekst: "Het schoolteam van Sint-Leonardus staat in een kring rond de camera,
  kijkt naar beneden en vormt met de handen samen een hartje tegen de lucht".
- `school.css`: de `.poster`- en `.lichtkader`-regels (en hun commentaar) zijn geschrapt; gemeten
  op 1440: figuur 530×397 px, 4:3, geen lightbox meer op de pagina. `?v=` van `school.css` →
  `20261219a`; master `web/scholen/sint-leonardus-bao-zoutleeuw.css` gelijkgetrokken met de
  siteversie.
- De bestanden `assets/img/kerstfeest-leerlingenraad-2026.webp` (375 kB) en
  `kerstfeest-leerlingenraad-2026-thumb.webp` (75 kB) blijven in `assets/img/` staan en zijn nu
  unused assets; weg ermee kan op zijn woord. `seo.py --write` heeft `sitemap.xml` bijgewerkt.

### 17-12-2026 (Johan): foto pedagogisch project — rechte onderrand

Op de live site (`sintleonardusbao.aurascholen.be`) draagt de foto `pedagogisch-project-033.webp` in
`onze-school.html` (§ `#pedagogisch-project`) de klasse `foto foto--scheur` — de platformbuild zet
daar de gescheurde onderrand (`.foto--scheur` in `aura-base.css`: masker met `scheur-onder.svg` over
de onderste 30 px). De foto zelf is recht afgesneden (1200×1195, geen masker in het bestand); de
karteling komt dus volledig van de figuur. Lokaal stond `foto foto--vierkant` en was er niets aan de
hand — vandaar de fix via het sectie-id, dat de platformbuild wel laat staan:
`#pedagogisch-project figure.foto{…; -webkit-mask-image:none; mask-image:none}` in `school.css`.
`school.css?v=20261217a` op alle zes pagina's. Op de live DOM met de nieuwe `school.css` gemeten:
computed `mask-image: none`, figuur 640×640 en de onderrand over alle 565 gemeten kolommen op
hetzelfde pixelrij (y=259) — kaarsrecht, met de ronde hoeken van 8 px intact. `seo.py --check` 0,
`links.py --check` 0, `gate_fleet.py --site` groen, zip herbouwd. **Live pas na een nieuwe
platformbuild.**

### 17-12-2026 (Johan): canonieke host = `sintleonardusbao.aurascholen.be`

De site komt te staan op `https://sintleonardusbao.aurascholen.be/`; dat subdomein is de canonieke
host. In `web/scholen/sint-leonardus-bao-zoutleeuw.json` staat `domein` nu op
`sintleonardusbao.aurascholen.be`; `website` blijft `www.gvbszoutleeuw.be` (de oude site, die nu
301 → het subdomein doet). `seo.py --write` herschreef daarmee 11 bestanden: de SEO-head van alle
6 pagina's (canonical, `og:url`, `og:image`, JSON-LD `@id`/`url`/`image`/`logo`/`isPartOf.url`) plus
`sitemap.xml`, `robots.txt`, `llms.txt`, `.htaccess` en `404.html`. Er staat geen enkele verwijzing
naar `gvbszoutleeuw.be` meer in de HTML of de artefacten. Gemeten: `seo.py --check` 0 meldingen,
tweede `--write` 0 artefacten, `links.py --check` 0, `gate_fleet.py --site` groen, zip herbouwd.
Onderweg gedicht in `web/seo.py`: een absolute `og:image` van de vorige host werd niet herbouwd
(7 treffers) — `absolutise()` stript nu de host en `check_site()` keurt een afwijkende
`og:image`/`canonical` af.

### 16-12-2026 (Johan): platform-proof — foto's, vijf contactkaarten en de document-miniatuur

De live site (`sintleonardusbao.aurascholen.be`) is een platformbuild: `index.html`, `aura-base.css`
en `aura.js` komen uit de eigen bron van het platform, alleen `assets/css/school.css` wordt letterlijk
overgenomen. Die build stript alle inline `style="…"` én de modifiers `foto--staand`,
`foto--vierkant` en `contact-cards--vijf`, maar laat sectie-id's staan. Daardoor stonden alle negen
`figure.foto`-foto's er als 1184×888 (4:3, volle breedte) i.p.v. hun eigen maat — staande beelden
(900×1350, 900×1182) werden daardoor flink uitgerekt/afgesneden. Opgelost in `assets/css/school.css`,
zonder inline stijlen:
- foto's per sectie-id: `#pedagogisch-project` 640 px 1:1; `#zorg` 420 px 4:5; `#herstelbeleid`,
  `#gezondheid`, `#media`, `#schooluren`, `#openklasdag` 640 px 4:3; `#instapdata` 420 px 2:3;
  `#opvoedingsproject` 420 px 4:5 (telkens met dezelfde bovenmarge `clamp(24px,3vw,36px) auto 0`);
  de inline `style`-attributen op die figuren zijn uit de HTML gehaald. Op de live DOM geïnjecteerd en
  gemeten: 1184×888 → 640×640 / 420×525 / 640×480 / 420×630 / 420×525.
- vijf contactkaarten op `contact.html`: de klasse `contact-cards--vijf` valt weg op live; dezelfde
  6-kolomsregels gelden nu ook voor `.contact-cards:has(> .contact-card:nth-child(5))` (live gemeten:
  3 kolommen van 380 px → 6 kolommen van 179 px met kaarten van 380 px, rij 2 gecentreerd).
- `.doc-preview` (64 px voorblad-miniatuur) als platform-proof kopie in `school.css`: het platform
  heeft geen `.doc-preview` in zijn eigen `aura-base.css` (op De Bron live al zichtbaar: 117 px i.p.v.
  64 px).
- `school.css?v=20261216d` op alle pagina's; lokaal gemeten op 1440 en 390 (geen overloop), `seo.py
  --check` 0, `links.py --check` 0. **Live staat alles pas na een nieuwe platformbuild.** Het platform
  laat de lightbox van de leerlingenraad (`.lichtkader`) vallen en linkt de miniatuur rechtstreeks
  naar de volledige afbeelding — dat werkt, geen fix nodig.


### 16-12-2026 (Johan): kerstuitnodiging opent groot bij een bezoek aan de startpagina

- Het lichtkader (`#kerstfeest-groot`, de volledige affiche `kerstfeest-leerlingenraad-2026.webp`)
  staat nu **open zodra iemand `index.html` bezoekt**: het inline script onderaan `index.html`
  zet de class `.is-open` (CSS: `.lichtkader:target,.lichtkader.is-open{display:grid;…}`) en zet
  `overflow:hidden` op het `<html>`, dus de pagina erachter scrollt niet mee. Gemeten op 1440×900:
  afbeelding 724×792 px (max `min(92vw,760px)` breed en `88vh` hoog), gecentreerd, niets afgesneden.
- **Eén klik sluit**: op de afbeelding, de donkere rand of een willekeurige plek in het kader (of
  Esc). Daarna sta je op de homepage met een schone URL (geen anker; `history.replaceState`), niet
  in een nieuw tabblad en niet op een hash. De miniatuur in de sectie Welkom opent het kader
  opnieuw (klik wordt afgevangen, geen sprong naar `#kerstfeest-groot`); een tweede klik sluit
  het weer. Volgorde getest in headless Chrome: load → `grid`; klik afbeelding → `none` + URL
  zonder hash; klik miniatuur → `grid`; Escape → `none`; klik rand → `none`.
- Een gedeelde link met `#kerstfeest-groot` in de URL werkt nog steeds (via `:target`); na sluiten
  blijft daar `#kerstfeest` staan, dezelfde homepage met de miniatuur in beeld.
- Zonder JavaScript valt het kader terug op de oude `:target`-route. `?v=` van de CSS op alle
  pagina's naar `20261216c`. `aura-base.css` en `aura.js` zijn niet gewijzigd: dit is schoolspecifiek.
- Eerder gold: sluiten zette je terug op de miniatuur via `#kerstfeest` (15-12-2026); dat is nu
  vervangen door sluiten-op-de-homepage zoals hierboven.

### 15-12-2026 (Johan): knop opent in een nieuw tabblad

De knop "Bekijk de actuele vrije plaatsen" heeft nu `target="_blank" rel="noopener"`.

### 15-12-2026 (Johan): foto in de paginakop van onze-school.html groter

De fotokolom in `.page-head--foto .wrap` ging van 340 px naar **520 px** (het rood kader op de
printscreen is 513×431 px bij 1440). De foto meet nu 520×442 px; de tekstkolom blijft 608 px. Op
390 px blijft de foto op 320 px staan. `?v=` van de CSS naar `20261215h`.

### 15-12-2026 (Johan): klasfoto naar de hero, kerstuitnodiging in de sectie Welkom

- **Hero**: de leeuw (`leeuw.svg`) is uit de hero gehaald; de klasfoto `welkom-044.webp`
  staat er nu in de standaard `.hero-visual > .foto` (naast de kaart "Openklasdag 1ste
  leerjaar", die daarmee van `hero-card--below` naar de gewone overlay-kaart ging). De sectie
  is van `hero hero--warm hero--illustration` naar `hero hero--warm` gegaan; de regels
  `.hero--illustration …` (leeuw op 360 px, kaart onder de tekening) zijn uit `school.css`.
  `school.css` zet `.hero-visual .foto{aspect-ratio:4/3}` in plaats van het staande 4/3.4
  uit de base, omdat de klasfoto 3:2 is (anders 22 % breedte weg).
- **Kerstuitnodiging van de leerlingenraad** (aangeleverde printscreen, 1199×1312) staat in de
  sectie Welkom, op de plaats waar de klasfoto stond: `kerstfeest-leerlingenraad-2026-thumb.webp`
  (420×460, 75 kB) in een `<figure class="poster" id="kerstfeest">` met een link naar
  `#kerstfeest-groot`; de volledige afbeelding (`kerstfeest-leerlingenraad-2026.webp`, 1199×1312,
  375 kB) zit in een `<div class="lichtkader" id="kerstfeest-groot" role="dialog" aria-modal="true">`
  achteraan de pagina. Opent via `:target` (werkt ook zonder JS), sluit met een klik op de
  afbeelding of de donkere rand of met Esc; de sluitlink gaat naar `#kerstfeest`, dus je staat
  terug op de miniatuur. Klein scriptje onderaan `index.html` regelt de randklik en Esc.
- `leeuw.svg` blijft in `assets/img/` staan maar wordt niet meer gebruikt (op het moment 0
  verwijzingen); het is bewaard voor als de school hem later nodig heeft.
- `?v=` van de CSS naar `20261215k`.

### 15-12-2026 (Johan): voorblad-miniatuur in de pdf-kaart van het schoolreglement

De kaart `Schoolreglement 2026-2027` op `documenten.html` toont nu links een miniatuur van de
eerste pagina van de pdf (`assets/img/schoolreglement-2026-2027-voorblad.webp`, 200×283, 11 kB,
weergegeven op 64 px breed) in plaats van het `PDF`-badge; de meta-regel zegt nog steeds
"PDF · 1,0 MB". Het voorblad is gerenderd met **pypdfium2** (`page.render(scale=2.2)`, 54 pagina's,
595×842 pt) — er stond geen pdftoppm/gs/fitz op de machine; pypdfium2 staat in
`~/.local/lib/python3.14/site-packages` en is met `PYTHONPATH=… python3` te gebruiken (de venv-python
heeft geen pip). `school.css` kreeg `.doc-preview`; `?v=` naar `20261215l`.

### 15-12-2026 (Johan): vlootregel links — extern en documenten in een nieuw tabblad

Alle externe links en alle documentlinks (pdf, docx, zip, ics, …) op deze site hebben nu
`target="_blank" rel="noopener"` (13 links bijgekomen op Sint-Leonardus; de absolute link naar
`https://gvbszoutleeuw.be/` in `404.html` is weer intern geworden). Interne pagina's, ankers,
`mailto:` en `tel:` blijven in hetzelfde tabblad. Gezet en gecontroleerd met
`~/brand/aura-scholen/web/links.py --site ~/sites/sint-leonardus --write` en `--check` (exit 0).
Na elke paginawijziging opnieuw draaien; de regel staat in `web/README.md` onder "## Links" en in de
skill `brand-website-build`.

### 15-12-2026 (Johan): pijlerblokken teruggezet

Bij het inkorten van de sectie Welkom ("verwijder de tekst in sectie welkom, laat kader 'de
school in het kort' staan") is de hele sectie herbouwd vanuit de kaart; de
`<div class="pillars">` stond in dezelfde sectie en is daarbij weggevallen. De vijf blokken
(01 Groeien / 02 Zorg / 03 Team / 04 Identiteit / 05 Samen) staan nu terug onder het
`.split`-blok in de Welkom-sectie, met dezelfde tekst en iconen als op 15-12-2026 aangeleverd
en `data-reveal` in plaats van `class="pillar reveal"` (zoals de rest van de pagina). De
opmaakregels in `school.css` (zes kolommen, 3 + 2 gecentreerd, accenten oranje/geel/paars/oranje/
geel, onder 900 px één kolom) stonden er nog en kloppen: gemeten 1184 px breed, 760 px hoog,
drie kaarten in de eerste rij, twee gecentreerd in de tweede.

**Les:** bij het herbouwen van een sectie vanuit één kaart altijd de hele sectie doorspitten op
andere blokken (`.pillars`, `.split`, foto's) vóór je `s[:a] + nieuw + s[e:]` schrijft.

### 15-12-2026 (Johan): drie tekstcorrecties op onze-school.html

- **Pedagogisch project**: het woord "Opvoedend" is weg uit de titel ("Onderwijs op
  christelijk-gelovige basis") en uit de eerste zin van "Onze opdracht" ("Onderwijs op
  christelijk-gelovige basis: we werken aan de harmonische ontwikkeling …").
- **Zorg**: de lead eindigt nu op "… aan de basis van het leren en groeien van je kind." (was
  "… aan de basis van de opvoeding.").
- **Team, tab Lagere school, vak Zorg**: juf Jo is verwijderd (juf Hilde, juf Stephanie en juf
  Liesel blijven). In de kleuterschool stond zij niet — daar staat enkel juf Laure.

### 15-12-2026 (Johan): volgorde in de twee oranje kaders onder 'Kom kijken'

In beide kaders van `inschrijven.html#openklasdag` staat nu eerst de infotekst en daarna pas de
datum met uur en adres, de infoavond en de inschrijflink. De infotekst kreeg geen `margin-top`
meer (die ruimte komt van de h3 erboven), de datumparel kreeg `margin-top:.9rem`.

### 15-12-2026 (Johan): Aura-beeldmerk in de oranje band
De markering is ***wit*** (`currentColor`): op 15-12-2026 wilde Johan het merk wit in de hele vloot. De master heeft nu `background:currentColor` in plaats van de vaste bruine vulling.

De oranje band ("Wij zijn Aura. Wij maken samen het verschil.") toont het Aura-beeldmerk boven
"Straal. Leer. Leef." via `.band .slogan::before` met `mask:url(../img/aura-merk.png)`. Dat
bestand ontbrak in `assets/img/`, dus het vak bleef leeg. Nu gekopieerd (412×412, 3 kB, md5
`a38753846fe41e77b8cf538dfe69437c`) — samen met 14 andere sites waar het ook ontbrak. De
sectie Welkom (met de miniatuur) staat op 1440 op 760 px hoog, de band op 414 px.

### 15-12-2026 (Johan): pijlerblokken als eigen sectie "Waar wij voor staan"

De vijf pijlers staan niet meer onderaan de sectie Welkom maar in een eigen sectie direct
eronder: `<section class="section section--warm" id="waarden" aria-labelledby="waarden-titel">`
met een `section-head` en `<h2 class="h2" id="waarden-titel">Waar wij voor staan</h2>`, gevolgd
door dezelfde `<div class="pillars">` (3 + 2 gecentreerd, opmaakregels in `school.css`
ongewijzigd). Warme sectie gekozen zodat de witte pijlerkaarten er als kaarten afsteken tussen
Welkom (wit) en de Aura-band (oranje). Eyebrow erbij op vraag van Johan: `<span class="eyebrow">Onze school</span>` boven de titel
(zelfde rubriek als de pagina in het menu; geen lead). Gemeten op 1440: sectie 1092 px hoog (met de pijlers 760 px).

### 15-12-2026 (Johan): 172 geschrapt; 042, 033 en 012 nog niet aangeleverd

- **Media en ICT**: foto 172 is weg (ook `media-172.webp` is verwijderd); 194 staat alleen in een
  gewone `figure.foto` (max 640 px, gecentreerd) in plaats van de `.fotoband fotoband--twee`.
- **Vervangen op 15-12-2026 (Johan leverde ze na):** 024 → 042 (Zorg), 064 → 033 (Pedagogisch project),
  233 → 012 (Kleuters). Nieuwe webp's `zorg-042.webp` (900×1180, 110 kB),
  `pedagogisch-project-033.webp` (1200×1195, 152 kB), `kleuters-012.webp` (900×1350, 75 kB); de oude
  `zorg-024.webp`, `pedagogisch-project-064.webp` en `kleuters-233.webp` zijn verwijderd. De
  kleuterfoto kreeg `aspect-ratio:2/3` in de stijlint van de figuur (de bron is 2:3; in het 4:5-kader
  viel de opgestoken hand weg). Alt-teksten herschreven naar wat op de nieuwe foto's staat.

### 15-12-2026 (Johan, vraag van de directeur): overal het directieadres als mailadres

Alle 16 vermeldingen van `sintleonardusBaO@aurascholen.be` zijn vervangen door
`directie.sintleonardusBaO@aurascholen.be` (zelfde schrijfwijze als het adres dat al op de
contactpagina en in de teamtab stond): topbalk op alle 6 pagina's, contactkaart "De school",
footerblok op contact.html, footer op index.html, `inschrijven.html` ("… of mail …"), de
JSON-LD `email` en `llms.txt`. Het schoolprofiel `scholen/sint-leonardus-bao-zoutleeuw.json`
heeft `email` nu ook op het directieadres — anders zet `seo.py --write` JSON-LD en `llms.txt`
terug op het oude adres (`email_secretariaat` blijft `sintleonardusBaO@aurascholen.be`).

**Gevolgen om te weten:** (1) de topbalk toont nu het directieadres, terwijl Johan eerder zei
dat het directieadres niet in de topbalk hoort; (2) het secretariaatsadres komt niet meer op de
site voor — de kaarten "De school" en "Directie" tonen hetzelfde adres.
`verify_contact.py` geeft 7 fouten die er al stonden (telefoonlinks met letterlijke sterretjes in
de href, `bkozoutleeuw@zoutleeuw.be` en `nele.lambeets@aurascholen.be` niet in het profiel); de
mailadressen van deze wijziging zijn goed.

## Foto's geplaatst (15-12-2026, Johan)

Alle twaalf gevraagde foto's uit `~/brand/aura-scholen/fotos/sint-leonardus-bao-zoutleeuw/` zijn
omgezet naar webp in `assets/img/` (langste zijde 900–1400 px, 53–245 kB) en geplaatst:

| foto | plek | bestand | vorm |
|---|---|---|---|
| 001 | onze-school.html, paginakop (`.page-head--foto`, rechts naast de titel) — de bewerkte HDR-versie (luchtfoto) | `onze-school-001.webp` | 1400×1191, 340 px breed |
| 044 | index.html, sectie Welkom (naast de kaart "De school in het kort") | `welkom-044.webp` | 4:3, in een `.split` links |
| 033 | onze-school.html, Pedagogisch project | `pedagogisch-project-033.webp` | vierkant, 640 px (was 064) |
| 042 | onze-school.html, Zorg | `zorg-042.webp` | staand 4:5, 420 px (was 024) |
| 122 | onze-school.html, Gezondheid | `gezondheid-122.webp` | 4:3, 640 px |
| 194 | onze-school.html, Media en ICT | `media-194.webp` | 4:3, 640 px (172 geschrapt op 15-12-2026, Johan; de fotoband ging daardoor terug naar één figuur) |
| 179 | onze-school.html, Verbindend schoolklimaat (herstelbeleid) | `herstelbeleid-179.webp` | 4:3, 640 px |
| 270 | praktisch.html, Schooluren | `schooluren-270.webp` | 4:3, 640 px |
| 005 | documenten.html, Opvoedingsproject | `opvoedingsproject-005.webp` | staand 4:5, 420 px |
| 012 | inschrijven.html, Kleuters (instapdata) | `kleuters-012.webp` | staand 2:3, 420 px (was 233; de bronfoto is 2:3, in een 4:5-kader sneed de opgestoken hand eraf) |
| 102 | inschrijven.html, Kom kijken (openklasdagen) | `komkijken-102.webp` | 4:3, 640 px |

`school.css` kreeg `.foto--staand{aspect-ratio:4/5}` en `.foto--vierkant{aspect-ratio:1/1}` (de
basis-`.foto` knipt op 4:3), de paginakop-met-foto (`.page-head--foto`, van De Bron overgenomen) en
`.fotoband--twee` (twee foto's naast elkaar, onder 760 px onder elkaar). De foto's onderaan een
sectie staan gecentreerd (`margin:… auto 0`). De regel `.welkom-kaart` is weg (kaart staat nu in de
`.split`). `?v=` van de CSS naar `20261215g`. Alt-teksten beschrijven wat op de foto staat.

In de fotomap staan ook nog ongebruikte beelden: 004, 109-HDR, 134-HDR, 140-HDR, 170, 187,
212-HDR, 004-HDR-bewerkt en 001.jpg.

## contact.html, sectie Ligging: route via Google Maps (15-12-2026, Johan)

De twee OpenStreetMap-links ("Open de route op de kaart" in de infokaart en "Route plannen" in de
kaartvoet) wijzen nu naar Google Maps:

```
https://www.google.com/maps/dir/?api=1&destination=Stationsstraat%2016%2C%203440%20Zoutleeuw%2C%20Belgi%C3%AB
```

Ze openen in een nieuw tabblad (`target="_blank" rel="noopener"`). De statische kaartafbeelding met
"Kaart © OpenStreetMap" blijft staan — geen ingesloten kaart, dus geen externe requests.

### 15-12-2026 (Johan): eyebrow van de sectie Participatie is nu "Inspraak"

De sectie `participatie` op `contact.html` heeft als eyebrow nu **Inspraak** in plaats van
Schoolbestuur; de kop blijft "Participatie".

## contact.html: extra kaarten, sectie Participatie, namen schoolraad, Facebook ouderraad (15-12-2026, Johan)

- **Rechtstreeks**: twee kaarten bijgemaakt — **CLB** (Vrij CLB Brabant Oost, Veldbornstraat 18, 3300
  Tienen, 016 81 31 05, link naar vrijclb.be) en **Ouderraad** (Jennifer Paris, voorzitter, link naar
  de Facebookpagina). Vijf kaarten in een 3-koloms raster gaf een lege plek rechtsonder; de container
  heeft nu `contact-cards--vijf` in `school.css` (zes kolommen, kaart 4 en 5 in kolom 2-3 en 4-5), zo
  staat de tweede rij gecentreerd. `inschrijven.html` gebruikt ook `.contact-cards` en blijft
  ongewijzigd.
- **Participatie**: de kaarten Schoolraad en Ouderraad zaten naast de tekst van het schoolbestuur en
  staan nu in een eigen sectie `id="participatie"` (eyebrow Schoolbestuur, kop Participatie) met een
  `info-grid`. Daardoor werd `#bestuur` tekst-only (`.prose`, max-width 62ch). `#clb` kreeg
  `section--wit` om de afwisseling wit/warm te bewaren.
- **Namen schoolraad** gewijzigd: "Vertegenwoordigers van de ouders" → **Ouderraad: Jennifer Paris en
  Karen Vandenhoeck**; "Personeel" → **Leerkrachten: Jennifer Dils en Liesbeth Moaerts**. De regel
  "Lokale gemeenschap: Linda Hayen en Lisette Bellis." is blijven staan (niet vermeld in de opdracht).
- **Facebooklink ouderraad** toegevoegd in de kaart Ouderraad (Participatie) én in de nieuwe kaart
  Ouderraad bij Rechtstreeks: https://www.facebook.com/p/Ouderraad-GVBS-Zoutleeuw-100057108624396/
  (opent in een nieuw tabblad; URL geeft 200).
- `?v=` van de CSS op alle pagina's naar `20261215e`.

## Alle documentlinks openen in een nieuw tabblad; lead gezondheid aangepast (15-12-2026, Johan)

Alle tien links naar een pdf in `assets/docs/` (acht op `documenten.html`, twee op
`onze-school.html`: aanvraagformulier medicatie en ICT-gedragscode) hebben nu
`target="_blank" rel="noopener"`. De lead van de sectie Gezondheid en welzijn luidt nu "De documenten
die je nodig hebt wanneer er iets speelt." — "; ook in meerdere talen" is weg. De kop staat nog op
"Luizen, medicatie en ICT".

## documenten.html: sectievolgorde aangepast (15-12-2026, Johan)

Volgorde nu: 1. Schoolreglement (Schoolbrochure 2026-2027) · 2. Opvoedingsproject (Waar we voor staan)
· 3. Infofolders (Alles over jouw afdeling: instappertjes, kleuterschool, lagere school) · 4.
Gezondheid en welzijn (Aanvraagformulier medicatie) · 5. Verslag doorlichting. De afwisseling
wit/warm is mee omgezet: opvoedingsproject kreeg `section--warm section--torn`, infofolders
`section--wit`. De lead van de paginakop en de meta-description noemden nog de schoolraadverslagen
(die sectie is weg) en staan nu in de nieuwe volgorde.

## documenten.html: gezondheid, eerste schooldag, schoolraad en CTA (15-12-2026, Johan)

- Sectie "Gezondheid en welzijn": alleen de kaart **Aanvraagformulier medicatie** blijft; de ICT-gedragscode,
  luizen-actieplan, luizenbrief en de acht natkam-taalversies zijn weg, samen met het lege blok
  "Nat-kammethode in andere talen".
- De secties **De eerste schooldag** (`instappers`) en **De schoolraad** (`schoolraad-docs`) zijn
  verwijderd.
- CTA "Document niet gevonden?": "We sturen je het document graag door." → "We helpen je graag verder."
- Op `onze-school.html` is de dode link "Naar de luizeninfo" (`documenten.html#luizen`) verwijderd en
  de zin "Je vindt de documenten — ook in het Arabisch, … — op de documentenpagina." vervangen door
  "De afspraken en documenten staan in het schoolreglement."

Nog na te kijken: de kop van de sectie luidt nog "Luizen, medicatie en ICT" en de lead nog
"De documenten die je nodig hebt wanneer er iets speelt — ook in meerdere talen." — niet aangepast
(niet gevraagd). De pdf's van luizen, schoolraad (24 verslagen), engagementsverklaring,
opdrachtsverklaring en voor-het-eerst-naar-school staan nog in `assets/docs/` (ongebruikt).

## documenten.html, sectie Opvoedingsproject: lead en twee documenten weg (15-12-2026, Johan)

- De lead onder "Waar we voor staan" ("De teksten waarop onze school bouwt: …") is verwijderd.
- De kaarten "Opdrachtsverklaring" (`opdrachtsverklaring.pdf`) en "Engagementsverklaring katholiek
  onderwijs" (`engagementsverklaring.pdf`) zijn verwijderd. Over blijven "Pedagogisch project van
  onze school" en "Visiefolder — Spring mee op onze bus".
- Op `onze-school.html` heette de link in de kaart "De documenten" nog "Opdrachtsverklaring en
  pedagogisch project"; die heet nu "Pedagogisch project".
- De twee pdf's staan nog in `assets/docs/` (ongebruikt, `check_site.py` meldt ze).

## inschrijven.html, sectie Capaciteit: tabellen vervangen door link (15-12-2026, Johan)

De vrije plaatsen wisselen door het schooljaar heen, dus de twee overzichtstabellen (weergave
2 september 2026: kleuterschool per geboortejaar, lagere school per leerjaar) zijn van de pagina
gehaald. In de plaats staat een knop naar naarschoolinvlaanderen.be met het filter Zoutleeuw,
schooljaar 2026-2027, lager onderwijs, gewoon onderwijs:

```
https://naarschoolinvlaanderen.be/?filter_form%5Bcities%5D%5B%5D=3440-Zoutleeuw-Zoutleeuw&filter_form%5BschoolYear%5D=8&filter_form%5Btype%5D=primary_education&filter_form%5Blevel%5D=regular_education&filter_form%5B_token%5D=
```

De capaciteit zelf (125 kleuters, 300 lagere school) blijft in de lead staan; de zin "De vrije
plaatsen hieronder zijn een weergave van 2 september 2026" is vervangen door "De vrije plaatsen
veranderen doorheen het schooljaar: de actuele stand per leerjaar vind je op
naarschoolinvlaanderen.be."

## Kaart "Infoavond voor ouders van instappertjes" verhuisd naar de sectie Kleuters (15-12-2026, Johan)

De kaart staat nu onderaan de sectie `instapdata` (eyebrow "Kleuters"), boven "Kom kijken". Ze is
teruggezet zoals ze was, met één aanpassing: class `info` in plaats van `info--warm`, want de sectie
Kleuters is zelf warm (`section--warm`), waardoor een warme kaart onzichtbaar zou zijn. De kaart
"Kom kijken" houdt enkel de twee oranje kaarten.

Open: de twee data in de kaart zijn voorbije data (donderdag 27 augustus 2026 en maandag 14 december
2026) en de tekst spreekt over kleuters geboren in 2024. Niet aangepast — Johan gaf geen nieuwe
data door.

## inschrijven.html, sectie "Kom kijken": lead-tekst en instapklas-kaart (15-12-2026, Johan)

- Lead: "Je bent welkom — met of zonder peuter." → "Je bent welkom!"
- De kaart "Openklasdagen instapklas" is nu oranje (`info--oranje`), net als de kaart van het 1ste
  leerjaar: eerst de data, dan de uitleg, dan de infoavond, dan de inschrijflink met het formulier.
  Data geactualiseerd naar de twee openklasdagen die nog komen: **woensdag 24 februari 2027 en
  woensdag 12 mei 2027, van 10.40 tot 12.10 uur** (14/10 en 09/12 zijn voorbij).
  Nieuw in de kaart: **Infoavond met rondleiding: woensdag 24 februari 2027, van 10.40 tot 12.10 uur**
  (datum gekozen door Johan: tijdens de openklasdag).
- De aparte warme kaart "Infoavond voor ouders van instappertjes" (met de voorbije data 27 augustus
  2026 en 14 december 2026) is verwijderd.

Open: de tekst in de instapklas-kaart zegt nog "peuter van geboortejaar 2024 of 2025" — niet
aangepast, niet gevraagd.

## praktisch.html: opvang, afwezigheid, vakanties, afspraken en CTA ingekort (15-12-2026, Johan)

- **Opvang**: kop "De Leeuwtjes: van 6.30 tot 18.30 uur" → "De Leeuwtjes". In de kaart "Openingsuren"
  viel "en lokale vrije dagen" weg: "Op studiedagen is de opvang open: geef wel een seintje bij
  aanwezigheid." De kaarten "Schoolvrije dagen en vakanties" en "Middagtoezicht" zijn geschrapt;
  er staan nu twee kaarten (Kinderclub De Leeuwtjes en Openingsuren).
- **Ziekte en afwezigheid**: de paarse kaart "Leerplicht" is weg. In de kaart "Afwezigheid doorgeven"
  is de GIMME-verwijzing weg: "Mail je klasleerkracht of bel het secretariaat op 011 78 20 88." De
  inline `margin-top:16px` op die kaart is verwijderd zodat ze met de tekstkolom uitlijnt.
- **Vakanties**: eyebrow en kop omgedraaid — eyebrow "Vakanties en vrije dagen", kop "Schooljaar
  2026-2027". De lead eronder ("De data zoals ze in de infofolders…") is weg. In "Goed om te weten"
  is het laatste punt ("Het volledige rooster staat ook in de infofolder van je afdeling.") weg.
- **Afspraken**: bij het accordeonitem "Bewegingsopvoeding en zwemmen" is de zwemalinea weg en heet
  het item nu "Bewegingsopvoeding".
- **CTA-kaart**: "Bel het secretariaat op 011 78 20 88 of mail naar de directie. We helpen je graag
  verder."

## praktisch.html: sectie "Klaswerking" verwijderd (15-12-2026, Johan)

De sectie `#klaswerking` (eyebrow "Klaswerking" + de elf pdf-kaarten KS1–KS5 en LS1–LS6, klaswerking
van 2025-2026) is van `praktisch.html` gehaald. De pdf's zelf staan nog in `assets/docs/`
(3,3 MB, nu ongebruikt); `check_site.py` meldt ze als unused assets. Er linkt niets meer naar
`#klaswerking`. Het open punt "klaswerkingen zijn die van 2025-2026" vervalt daarmee.

## schoolvisie.html opgeheven; de drie secties staan nu op onze-school.html (15-12-2026, Johan)

`schoolvisie.html` is verwijderd. De secties mediakundige ontwikkeling, gezondheid en kinderrechten
zijn overgebracht naar `onze-school.html`, in deze volgorde:

1. Pedagogisch project
2. Zorg
3. Verbindend schoolklimaat (`herstelbeleid`)
4. Gezondheid
5. Media en ICT (`media`; de eyebrow heette "Mediakundige ontwikkeling")
6. Kinderrechten
7. Schoolteam

De achtergronden wisselen weer netjes af: warm → wit → warm (scheurrand) → wit → warm (scheurrand) →
wit → warm (scheurrand); daarvoor kreeg gezondheid `section--wit`, media `section--warm section--torn`
en het schoolteam `section--warm section--torn`. De kaart "Gedragscode ICT" stond als `info--warm`
in een witte sectie en is nu een gewone witte `.info`-kaart op de warme sectie.

Verder: het menu-item "Schoolvisie" is uit de hoofdnavigatie en het footermenu op alle pagina's
verwijderd (menu: Welkom, Onze school, Praktisch, Documenten, Contact + knop Inschrijven). De
meta-description van `onze-school.html` noemt de nieuwe secties. `seo.py --write` heeft sitemap.xml
en llms.txt bijgewerkt (6 pagina's). Er waren geen interne links naar `#media`, `#gezondheid` of
`#kinderrechten` en geen dubbele id's na het samenvoegen.

## Kaart "Gedragscode ICT" op schoolvisie.html: nieuwe tekst (15-12-2026, Johan)

De alinea in de kaart luidt nu: "In onze gedragscode staan de afspraken over het gebruik van
computers, internet en digitale toestellen op school." De downloadlink naar
`assets/docs/ict-gedragscode.pdf` blijft staan.

## schoolvisie.html: ICT-sectie herschreven naar drie blokken (15-12-2026, Johan)

In de sectie "Mediakundige ontwikkeling" (id `media`) zijn de koppen en alinea's onder de intro
vervangen door de aangeleverde tekst:

- Van beebot tot laptop (twee alinea's: kleuterschool met beebots, lagere school met laptops en de
  gratis typlessen in het vierde leerjaar, betaald door de ouderraad)
- Mediawijs opgroeien (veilig, kritisch en verantwoord gebruik; sociale media pas vanaf 13 jaar)
- Kansen voor elk kind (voorleessoftware Sprint, Bednet bij langdurige afwezigheid)

Weg zijn de koppen "Ook voor leerkrachten" (ICT voor lesvoorbereiding), "Eindtermen en leerplan"
(ZILL, Whizzkids, Padlet, Scoodle Play) en "Een inclusieve school" (drie alinea's). De eyebrow
"Mediakundige ontwikkeling", de kop "Digitalisering als hulpmiddel én als doel", de intro-alinea
daaronder en de kaart "Gedragscode ICT" zijn gebleven.

## Lagere school: 1ste en 2de leerjaar in de vorm van het 4de (15-12-2026, Johan)

In het tabblad "Lagere school" op `onze-school.html` zijn de losse kaarten per klas ("1ste leerjaar —
1A/1B" en "1ste leerjaar — 1B/1A", idem voor het 2de) samengevoegd tot één kaart per leerjaar, met
de klascode tussen haakjes achter de naam — zoals bij het 4de leerjaar:

- 1ste leerjaar: juf Martine (1A/1B), juf Sonja (1B/1A), juf Stephanie (1B/1A)
- 2de leerjaar: juf Sarah (2A/2B), juf Ona (2B/2A), juf Felien (2C/2A)

De vorige kaart "2de leerjaar — 2C/2A" had juf Jo; die is vervangen door juf Felien.
"Motorische ontwikkeling" stond op deze pagina al op "Lichamelijke opvoeding" (beide tabbladen) en
komt op de site niet meer voor.

## Schoolteam op onze-school.html: alleen voornamen, meester Nicky, lichamelijke opvoeding (15-12-2026, Johan)

- Achter "juf" en "meester" staat alleen nog de voornaam; de achternamen zijn overal in de drie
  teamtabbladen weggehaald. De klascode tussen haakjes blijft ("juf Marleen (3A)").
- "juf Nicky Nys" is "meester Nicky" geworden.
- De twee koppen "Motorische ontwikkeling" (kleuter- en lagere school) heten nu "Lichamelijke
  opvoeding".

Niet mee gewijzigd: de namen zonder juf/meester — kinderverzorging (Ann Beelen, Evi Sneyders),
zorgcoördinatie (Jennifer Dils), administratie (Fabienne Van Stekelenburg, Anneleen Lenaerts, Tina
Vertenten), onderhoud (Lies Corthouts, Evi Langenaeken) en directie (Tim Goutsmit) staan er nog met
achternaam. Op `inschrijven.html` staat ook nog het mailadres nele.lambeets@aurascholen.be.

## onze-school.html: scheurrand weg na de paginakop (15-12-2026, Johan)

Na het schrappen van de witte sectie "Beste ouders, beste kinderen" stond de sectie "Pedagogisch
project" (`section--warm section--torn`) direct onder de paginakop. De scheurrand is een masker dat
de bovenste 28 px van de sectie wegsnijdt en de achtergrond erdoor toont — en dat is hier de witte
body, niet een vorige sectie. Daardoor liep er een dunne witte golvende strook tussen kop en sectie.
`section--torn` van die eerste sectie gehaald; nu loopt warmwit in warmwit door zonder strook
(nagemeten op de pixels: geen enkele witte rij tussen y=206 en y=700). De sectie "herstelbeleid"
verderop houdt haar scheurrand, want daar gaat wit over in warm.

## onze-school.html: nieuwe lead, tekstblok "Beste ouders, beste kinderen" geschrapt (15-12-2026, Johan)

De lead onder de kop "Onze school" is vervangen door: "Een warme, katholieke basisschool in
Zoutleeuw, met een team dat elk kind bij naam kent. Samen met ouders gaan we elke dag op stap, vanuit
de vijf pijlers van ons opvoedingsproject." (Johan schreef "peilers"; hier "pijlers" gezet, zoals
elders op de site.)

De sectie met de kop "Beste ouders, beste kinderen" en de drie alinea's (Van harte welkom… / Wij
willen een school zijn… / Beste kinderen, wij heten jullie…) is volledig verwijderd. De pagina begint
nu meteen met het pedagogisch project; de sectie-afstand is dezelfde als op de andere pagina's
(eerste tekst op 648 px onder de paginakop, zoals schoolvisie en documenten).

## Menubalk: "Inschrijven" weg als menu-item (15-12-2026, Johan)

Uit de horizontale menubalk is het item `Inschrijven` verwijderd op alle zeven pagina's; de oranje
knop `Inschrijven` rechts in de nav blijft als enige ingang. Op `inschrijven.html` draagt die knop nu
`aria-current="page"`, zodat de actieve pagina aangeduid blijft. De link `Inschrijven` in het
footermenu is blijven staan.

## Footer-contactbalk: "Sint-Leonardus BaO" in plaats van "Vrije Basisschool Sint-Leonardus" (15-12-2026, Johan)

In de kaart "De school" van de footerbalk "Zo bereik je ons" op `index.html` staat nu
**Sint-Leonardus BaO** (adres ongewijzigd). De naam "Vrije Basisschool Sint-Leonardus" staat nog wel
in de meta-description en de JSON-LD van de pagina's en in de footer-copyrightregel — niet mee
gewijzigd.

## Sectie "Welkom": tekstkolom weg, kaart "De school in het kort" blijft (15-12-2026, Johan)

De prose-kolom met de eyebrow "Welkom", de kop "Van harte welkom op onze school", de drie alinea's,
de "Beste kinderen…"-alinea en de link "Lees wie we zijn" is van `index.html` gehaald. De kaart
"De school in het kort" (twee punten) blijft; ze stond in een `.split` naast de tekst en is nu
gecentreerd met `max-width:820px` via de class `welkom-kaart` in `school.css`. De kaart-kop draagt
nu het anker `welkom-titel` waar de sectie naar verwijst. `?v=` van de CSS naar `20261215c`.

## Sectie "In de kijker" verwijderd (15-12-2026, Johan)

De sectie met de eyebrow "In de kijker" en de kaarten "Drie dingen die nu tellen" (aanmelden
2027-2028, vakanties en vrije dagen, opvang De Leeuwtjes) is volledig van `index.html` gehaald. De
drie onderwerpen staan nog op hun eigen pagina (`inschrijven.html#aanmelden`,
`praktisch.html#vakanties`, `praktisch.html#opvang`), waar de kaarten naar linkten.

De kaart "In de kijker" in de hero (Openklasdag 1ste leerjaar, dinsdag 2 februari 2027) staat er nog
— de opdracht ging over de sectie.

## Vijf pijlers in plaats van drie (15-12-2026, Johan)

De drie kaarten onder "Welkom" zijn vervangen door vijf, woordelijk zoals aangeleverd:

| | num | titel | icoon |
|---|---|---|---|
| 1 | 01 — Groeien | Jouw eigen weg | kiem |
| 2 | 02 — Zorg | Een goede rit voor ieder-een | hart |
| 3 | 03 — Team | Een team met een hart aan het stuur | stuurwiel |
| 4 | 04 — Identiteit | Jezus heeft een plaats op onze bus | schild met vink |
| 5 | 05 — Samen | Samen op weg | drie personen |

De oude drie pijlers (Eigentijds en christelijk / Zorg begint in de klas / Samen school maken)
stonden alleen hier en zijn weg. `aura-base.css` rekent op drie kolommen; in `school.css` staat een
lokale regeling: zes kolommen met dubbele breedte per kaart, de vierde en vijfde in kolom 2-3 en 4-5
zodat de tweede rij gecentreerd staat, en onder 900 px één kolom. De vijfde kaart kreeg het gele
accent (na oranje, geel, paars, oranje). `?v=` van de CSS naar `20261215b`.

## Kaart "De school in het kort" ingekort (15-12-2026, Johan)

Van de vier punten blijven er twee over:
1. Kleuterschool en lagere school op één site, met een eigen speelplaats voor de kleuters.
2. Vier kleuterklassen van de instapklas tot de oudste kleuters, 6 leerjaren met twee klassen van elk
   in de lagere school.

Weg: "Opvang De Leeuwtjes elke schooldag van 6.30 tot 18.30 uur" en "Communicatie via GIMME…". De
opvanguren staan nog wel op `praktisch.html`; GIMME staat nog op `onze-school.html` en
`praktisch.html`. Het aantal klassen (vier kleuterklassen, zes leerjaren met elk twee klassen) stemt
overeen met de klassen op `onze-school.html` (KS1–KS4 en LS1–LS6).

## Nieuwe welkomsttekst in de hero van index.html (15-12-2026, Johan)

De hero-tekst links is vervangen door de aangeleverde welkomsttekst: de sectietitel (eyebrow) is nu
"Straal. Leer. Leef — Basisschool Sint-Leonardus in Zoutleeuw", de h1 is "Welkom bij Sint-Leonardus"
en daaronder staan vier alinea's (nieuwe bezoeker, vertrouwen van de ouders en het team, elk kind
voelt zich goed, uitnodiging tot contact). Woordelijk overgenomen. De oude hero-tekst ("Een school
waar elk kind zich goed voelt." + de lead over het hart van Zoutleeuw) is weg.

De drie vervolgalinea's hebben de class `hero-tekst` gekregen; in `school.css` staat
`.hero-copy .hero-tekst{margin-top:.95em; color:var(--bruin-80)}` zodat het blok als één tekst
leest. `?v=` van de CSS naar `20261215a`. De hero is nu ca. 1010 px hoog (was ca. 600 px): vier
alinea's naast de leeuw en de kaart "In de kijker".

De sectie "Welkom" eronder (met de kaart "De school in het kort") staat terug op de oorspronkelijke
tekst ("Van harte welkom op onze school…") — anders stond dezelfde welkomsttekst twee keer op de
pagina. `onze-school.html` heeft die oude tekst ook nog.

## Schoolbestuur-blok op contact.html: tekstmaat gelijk aan de contactkaarten (14-12-2026, vloot)

De sectie "Schoolbestuur — Aura Scholen vzw" stond in `.prose` met lopende tekst van 18 px; de
contactkaarten erboven (`.contact-card p`) staan op `.95rem` (15,2 px). In `aura-base.css` staat nu
`#bestuur .prose p{font-size:.95rem}`, zodat beide blokken gelijk lopen. `?v=` van de CSS opgehoogd
(20261214c). Gemeten in de browser: kaart en bestuur allebei 15,2 px / 26,6 px.

## Structuur

```
sint-leonardus/
├── index.html            Welkom
├── onze-school.html      Pedagogisch project, zorg, verbindend schoolklimaat, gezondheid,
│                         media en ICT, kinderrechten, schoolteam (tabs)
├── praktisch.html        Schooluren, opvang, brengen/halen, afwezigheid, vakanties, afspraken, klaswerking
├── inschrijven.html      Aanmeldsysteem 2027-2028, instapdata, openklasdagen, vrije plaatsen, voorwaarden
├── documenten.html       Schoolreglement, infofolders, opvoedingsproject, gezondheid, schoolraad
├── contact.html          Contactkaarten, kaart, schoolbestuur, schoolraad/ouderraad, CLB
├── assets/
│   ├── css/aura-base.css     gedeeld systeem — NIET hier aanpassen (zie hieronder)
│   ├── css/school.css        enkel de verschillen van deze school
│   ├── js/aura.js            menu, tabs, reveal, jaartal
│   ├── fonts/                Open Sans (latin + latin-ext, zelf gehost)
│   ├── img/                  logo's (kleur/wit/mono), favicon-set, leeuw.svg, kaart, og-beeld
│   └── docs/                 33 pdf's + schoolraad/ (24 verslagen)
└── README.md
```

## Bewerken

- **Systeem (kleuren, knoppen, secties, componenten)**: wijzig `~/brand/aura-scholen/web/aura-base.css`
  en kopieer daarna naar `assets/css/`. Nooit omgekeerd — anders lopen de scholen uiteen.
- **Deze school alleen**: `assets/css/school.css` (logogrootte, nav-typografie, hero-illustratie).
- **Tekst**: rechtstreeks in de `.html` die je wil aanpassen. Er is geen generator in deze map;
  de pagina's zijn de bron.
- **Documenten**: vervang het pdf in `assets/docs/` onder dezelfde naam, dan blijft de link werken.

## Tokens (uit BRANDBOOK_Aura Scholen_08-24)

| token | waarde | rol |
|---|---|---|
| `--oranje` | `#ff6e00` | primair: logo, knoppen, accenten — nooit als tekstkleur |
| `--geel` | `#f99d1c` | iconen, secundaire elementen, lijnen |
| `--bruin` | `#2e0b0c` | tekstkleur (vervangt zwart) |
| `--paars` | `#3d246a` | accent, max. 3–5 % van het oppervlak |
| `--warmwit` | `#fff8ec` | sectieachtergrond |
| `--oranje-300` | `#ff840a` | grote vlakken (footerband, CTA-kaart) met bruine tekst |
| `--oranje-600` | `#cc4f02` | quote-band met witte tekst |
| radii | 2 px (knoppen) / 8 px (kaarten) | hoekige vormtaal van de groepssite |
| font | Open Sans 300–800, zelf gehost | Arial als fallback |

Logo: nooit roteren of vervormen, kleurenlogo enkel op wit, wit logo enkel op oranje of donkerbruin.
De leeuw is een **illustratie**, geen logo: enkel op wit of warmwit, nooit in de header.

## Voor je live gaat

1. `python3 -m http.server 8099 --bind 0.0.0.0` in deze map en de pagina's op 1440 en 390 px nalopen.
2. Alle pdf's in `assets/docs/` openen (het zijn gecomprimeerde kopieën van de oude site).
3. De twee formulieren van Microsoft (`forms.cloud.microsoft`) testen vanuit een particuliere browser —
   ze werken enkel met de juiste tenantrechten.
4. `naarschoolinvlaanderen.be` en `onderwijskiezer.be` waren from deze server niet bereikbaar
   (timeout, geen DNS-fout); klik ze één keer aan voor je publiceert.
5. De Google-achtige externe links (Facebook ouderraad, Vrij CLB, mooimakers) zijn bewust gehouden.
6. Geen cookiebanner nodig: geen tracking, geen externe requests (kaart is een statische afbeelding).

## Fotografie ontbreekt

De oude site had geen bruikbare foto's (alleen een teamfoto van 412 px, postermateriaal en een
sepia-templatefoto). De site werkt daarom met de illustratie-hero. Zodra er 6–8 foto's zijn
(gevel, speelplaats, klasactiviteit, team), kunnen ze in de hero en in een `.fotoband` — de
structuur staat klaar.

## Beslissingen en openstaande punten

- **Beslist 21-10-2026 (Johan)**: de favicon is **voor alle scholen identiek**, zoals op
  aurascholen.be: het Aura-beeldmerk (oranje bol + oranje haakje, `#ff6e00`, transparant), géén
  schoolnaam en géén per-school lockup. De master staat in `~/brand/aura-scholen/web/favicon/`
  en wordt door `new-school.sh` gekopieerd. Set: `favicon.svg`, `favicon-32.png`,
  `favicon-512.png`, `favicon.ico` (32/48) en `apple-touch-icon.png` (180, wit vlak).
  De vorige set (een uitvergroot fragment van hetzelfde merk, zonder marge) is op alle vijf de
  sites vervangen.
- **Beslist 21-10-2026 (Johan)**: bij het schoolbestuur wordt **alleen de voorzitter** vermeld,
  mevrouw Chris Van Der Vorst. Andere bestuursleden komen op geen enkele schoolwebsite voor,
  ook niet als ze in het schoolreglement van een ouder schooljaar staan.
  Ook in de skill `brand-website-build` vastgelegd zodat een volgende build het niet terugzet.
- **Beslist 21-10-2026**: tijdlijn inschrijvingen 2027-2028 zoals in de ouderlijn (aanmelden 23/02,
  resultaten 16/04, inschrijven met ticket 27/04–18/05, vrij inschrijven vanaf 25/05). De oude site
  sprak zichzelf tegen met "vrijdag 23 april 2027"; 16 april 2027 is effectief een vrijdag.
- **Beslist 21-10-2026**: de instapdatum "12 april 2026" van de oude site is een tikfout —
  de infofolder zegt **maandag 12 april 2027**; die datum staat er nu.
- **Open**: lever je foto's aan? Dan vervang ik de illustratie-hero door echte beelden.
- **Open**: de klaswerkingen op `praktisch.html` zijn die van 2025-2026 (nieuwste beschikbaar).
  Zodra de set van 2026-2027 bestaat, vervang ik de pdf's.
- **Niet overgenomen**: de pagina's "Krachtige leeromgeving" en "Welbevinden" stonden op de oude
  site leeg ("under construction") — geen tekst verzonnen. De oude site was bovendien geïnfecteerd
  met Indonesische gokspam ("situs togel", "bandar togel", link naar `suis.cat`); die inhoud is
  niet overgenomen en de Joomla-installatie moet offline.
- **Niet overgenomen**: het project "sedentair gedrag" (bachelorproef Howest van twee
  laatstejaarsstudenten) — een eenmalig project van een voorbije jaargang.

## KORZO in de documenten

De pdf's op deze site zijn de eigen documenten van de school en zijn hier ongewijzigd
overgenomen. Sommige ervan vermelden nog de voormalige scholengemeenschap KORZO (klaswerking en schoolraadverslagen). Die documenten worden niet herschreven: ze zijn
wat de school heeft uitgegeven. Zodra de school een nieuwe versie aanlevert, vervang je het
bestand in `assets/docs/` en past niets anders aan.

Hetzelfde geldt voor het ondernemingsnummer (0410.414.621) en de vermelding RPR Leuven:
die staan in negen pdf's op de sites (schoolreglementen, brochures, het formulier medicatie,
een nieuwsbrief en het luizenactieplan). Ook die bestanden blijven zoals ze zijn — alleen de
webpagina's, `llms.txt` en de structured data zijn opgeschoond.


## `.doc-preview` in de master (16-12-2026)

De voorblad-miniatuur in de documentkaart (`.doc-preview`, eerste pagina van de pdf in de plaats van het
PDF-badge) zit sinds 16-12-2026 in `assets/css/aura-base.css` (de master). De twee regels zijn uit
`school.css` verwijderd: Sint-Leonardus en De Bron Budingen gebruikten dezelfde klasse, en een component
dat meer dan één school gebruikt hoort in de master. Stylesheets staan op `?v=20261216b`.
