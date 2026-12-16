// Hand-drawn SVG illustrations keyed by topic id. Colours come from theme classes (.i-*) defined in the page CSS.
// Each entry: { title, caption, svg, hotspots?: [{ id, label, text }] } — elements with data-hot="<id>" become tappable.
window.ILLUSTRATIONS = {
  philology: {
    title: 'Where each word "lives"',
    caption: 'Three words describe the unseen realm below. Gehenna is different: a real valley you can walk through in Jerusalem today. Tap a layer.',
    hotspots: [
      { id: 'gehenna', label: 'Gehenna', text: 'Greek form of the Hebrew Gey Hinnom, the Valley of Hinnom beside Jerusalem. A real place of shame and burning, used by Jesus as a metaphor.' },
      { id: 'sheol', label: 'Sheol', text: 'Hebrew word for the realm of the dead, often translated "the grave" or "the pit" (Genesis 37:35; Psalm 16:10). Not associated with punishment or reward.' },
      { id: 'hades', label: 'Hades', text: 'Greek equivalent of Sheol. The Septuagint uses Hades to translate Sheol. A temporary holding place for the dead, not a place of torment or bliss.' },
      { id: 'tartarus', label: 'Tartarus', text: 'Used in 2 Peter 2:4: the angels that sinned were cast into tartarus, "into chains of darkness, to be reserved unto judgment".' },
    ],
    svg: `<svg viewBox="0 0 640 400" role="img" aria-label="Cross-section of the ancient picture: Jerusalem on the surface with the Valley of Hinnom beside it, Sheol and Hades below, Tartarus deepest">
      <defs><linearGradient id="ugrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="i-stop-a"/><stop offset="1" class="i-stop-b"/></linearGradient></defs>
      <rect x="0" y="0" width="640" height="120" class="i-sky"/>
      <circle cx="560" cy="44" r="18" class="i-sun"/>
      <path d="M0 120 L640 120 L640 400 L0 400 Z" fill="url(#ugrad)"/>
      <g data-hot="gehenna" class="hot"><path d="M300 120 C330 120 340 158 380 158 C420 158 430 120 460 120 Z" class="i-valley"/>
        <path d="M352 150 q6 -14 12 0 q6 -18 12 0 q6 -12 12 0" class="i-flame-s"/>
        <text x="380" y="190" class="i-lbl" text-anchor="middle">Gehenna</text><text x="380" y="206" class="i-sub" text-anchor="middle">Valley of Hinnom (on earth)</text></g>
      <g class="i-city"><rect x="120" y="78" width="150" height="42" rx="2"/><rect x="132" y="60" width="18" height="20"/><rect x="236" y="60" width="18" height="20"/><path d="M172 78 l23 -24 l23 24 z"/></g>
      <text x="195" y="108" class="i-lbl i-on-city" text-anchor="middle">Jerusalem</text>
      <g data-hot="sheol" class="hot"><rect x="40" y="226" width="560" height="64" rx="32" class="i-layer1"/>
        <text x="72" y="264" class="i-lbl">Sheol</text><text x="138" y="264" class="i-sub">Hebrew · the grave, realm of all the dead</text>
        <g class="i-bone" transform="translate(470 248)"><circle cx="0" cy="8" r="8"/><rect x="10" y="5" width="70" height="6" rx="3"/><circle cx="86" cy="4" r="4"/><circle cx="86" cy="12" r="4"/></g></g>
      <g data-hot="hades" class="hot"><rect x="70" y="296" width="500" height="44" rx="22" class="i-layer2"/>
        <text x="100" y="324" class="i-lbl">Hades</text><text x="166" y="324" class="i-sub">Greek name for the same realm</text></g>
      <g data-hot="tartarus" class="hot"><rect x="160" y="348" width="320" height="40" rx="20" class="i-layer3"/>
        <text x="320" y="373" class="i-lbl i-on-dark" text-anchor="middle">Tartarus · angels held for judgment</text></g>
    </svg>`
  },
  gehenna: {
    title: 'Jerusalem and the Valley of Hinnom',
    caption: 'Schematic map, not to scale. Gehenna was a real valley outside the city walls, once a site of child sacrifice. Its later link with a burning city dump is debated by scholars (see Straw Men and Quick Replies).',
    hotspots: [
      { id: 'hinnom', label: 'Valley of Hinnom', text: 'Gey Hinnom, "Gehenna". Site of Topheth, where children were sacrificed by fire (2 Kings 23:10; Jeremiah 19:6). A symbol of shame and judgment.' },
      { id: 'kidron', label: 'Kidron Valley', text: 'The Kidron Valley encompasses the Valley of Hinnom. An Early Roman (1st century CE) city dump has been excavated in the Kidron area.' },
      { id: 'temple', label: 'Temple Mount', text: 'The heart of the city. Gehenna lay just outside its walls, within sight of the people Jesus addressed.' },
      { id: 'olives', label: 'Mount of Olives', text: 'Across the Kidron Valley to the east.' },
    ],
    svg: `<svg viewBox="0 0 640 420" role="img" aria-label="Schematic map of ancient Jerusalem with the Hinnom Valley curving around the west and south and the Kidron Valley to the east">
      <rect width="640" height="420" class="i-land"/>
      <g data-hot="hinnom" class="hot"><path d="M150 40 C140 140 150 250 210 320 C260 370 340 380 420 352" class="i-river-w"/><path d="M150 40 C140 140 150 250 210 320 C260 370 340 380 420 352" class="i-river"/>
        <text x="96" y="210" class="i-lbl" transform="rotate(-80 96 210)">Valley of Hinnom · Gehenna</text>
        <g transform="translate(250 352)"><path d="M0 0 q6 -16 12 0 q6 -20 12 0 q6 -14 12 0" class="i-flame-s"/></g>
        <text x="236" y="392" class="i-sub">Topheth · refuse fires</text></g>
      <g data-hot="kidron" class="hot"><path d="M470 40 C462 140 450 260 420 352" class="i-river-w"/><path d="M470 40 C462 140 450 260 420 352" class="i-river"/>
        <text x="492" y="170" class="i-lbl" transform="rotate(84 492 170)">Kidron Valley</text></g>
      <path d="M200 90 L410 80 L420 250 L360 300 L230 290 L196 200 Z" class="i-wall"/>
      <text x="250" y="140" class="i-lbl">Jerusalem</text>
      <g data-hot="temple" class="hot"><rect x="340" y="110" width="58" height="46" rx="4" class="i-temple"/><text x="369" y="172" class="i-sub" text-anchor="middle">Temple Mount</text></g>
      <g data-hot="olives" class="hot"><path d="M520 300 l40 -70 l40 70 z" class="i-hill"/><text x="560" y="320" class="i-sub" text-anchor="middle">Mount of Olives</text></g>
      <g transform="translate(590 40)" class="i-compass"><circle r="16"/><path d="M0 -12 L5 4 L0 0 L-5 4 Z"/><text y="-22" text-anchor="middle" class="i-sub">N</text></g>
    </svg>`
  },
  early: {
    title: 'The six early schools of theology',
    caption: 'In the first centuries, the major teaching centres disagreed about hell. Only one taught eternal conscious torment. Tap a city.',
    hotspots: [
      { id: 'alex', label: 'Alexandria (2nd c.)', text: 'Taught that punishment is temporary and purifying, ending in restoration.' },
      { id: 'anti', label: 'Antioch (3rd c.)', text: 'Literal, historical reading of Scripture; also taught restoration.' },
      { id: 'caes', label: 'Caesarea (3rd c.)', text: 'Influenced by Origen; taught restoration.' },
      { id: 'edes', label: 'Eastern Syria (4th c.)', text: 'Syriac tradition: divine punishment is temporary and aimed at correction.' },
      { id: 'asia', label: 'Asia Minor (3rd c.)', text: 'Taught annihilationism: the wicked are ultimately destroyed, not tormented forever.' },
      { id: 'hippo', label: 'Hippo (late 4th–5th c.)', text: 'Augustine’s school in North Africa: the only one that taught eternal conscious torment.' },
    ],
    svg: `<svg viewBox="0 0 640 380" role="img" aria-label="Map of the Mediterranean showing six early theological schools coloured by their view of hell">
      <rect width="640" height="380" class="i-land"/>
      <path d="M0 190 C40 170 80 200 120 196 C150 192 170 210 200 214 C240 220 250 200 290 206 C320 210 330 186 360 182 C380 160 410 190 440 176 C470 162 500 170 530 160 C560 156 580 172 600 190 L610 230 C590 262 560 268 540 290 C510 300 470 296 430 300 C400 304 360 296 330 282 C300 272 270 284 240 290 C200 296 170 272 130 270 C90 268 60 252 20 250 L0 246 Z" class="i-sea"/>
      <text x="300" y="250" class="i-sea-lbl" text-anchor="middle">Mediterranean Sea</text>
      <g data-hot="hippo" class="hot"><circle cx="170" cy="282" r="10" class="i-dot-ect"/><text x="170" y="310" class="i-lbl" text-anchor="middle">Hippo</text></g>
      <g data-hot="alex" class="hot"><circle cx="500" cy="308" r="10" class="i-dot-res"/><text x="500" y="336" class="i-lbl" text-anchor="middle">Alexandria</text></g>
      <g data-hot="caes" class="hot"><circle cx="580" cy="262" r="10" class="i-dot-res"/><text x="560" y="292" class="i-lbl" text-anchor="middle">Caesarea</text></g>
      <g data-hot="anti" class="hot"><circle cx="590" cy="178" r="10" class="i-dot-res"/><text x="578" y="160" class="i-lbl" text-anchor="middle">Antioch</text></g>
      <g data-hot="edes" class="hot"><circle cx="612" cy="120" r="10" class="i-dot-res"/><text x="604" y="102" class="i-lbl" text-anchor="end">Eastern Syria</text></g>
      <g data-hot="asia" class="hot"><circle cx="470" cy="140" r="10" class="i-dot-ann"/><text x="470" y="122" class="i-lbl" text-anchor="middle">Asia Minor</text></g>
      <g class="i-legend" transform="translate(20 24)"><circle cx="8" cy="8" r="7" class="i-dot-res"/><text x="22" y="13" class="i-sub">Restoration (4 schools)</text>
        <circle cx="8" cy="32" r="7" class="i-dot-ann"/><text x="22" y="37" class="i-sub">Annihilation (1)</text>
        <circle cx="8" cy="56" r="7" class="i-dot-ect"/><text x="22" y="61" class="i-sub">Eternal torment (1)</text></g>
    </svg>`
  },
  lakeoffire: {
    title: 'A lake of "fire and sulfur" you can visit',
    caption: 'The Dead Sea: the lowest point on earth, rich in sulfur, visited for healing. Fire and sulfur were also used to refine gold. The book reads the lake of fire as purification.',
    hotspots: [
      { id: 'dead', label: 'Dead Sea', text: 'The lowest point on Earth\u2019s surface. Its mineral-rich waters, with sulfur, are known for healing and purifying; bathing there can feel like dipping in fire.' },
      { id: 'sodom', label: 'Sodom & Gomorrah', text: 'The Lord rained "sulfur and fire" on them (Genesis 19:24). Yet Ezekiel 16:53-55 promises God will restore the fortunes of Sodom.' },
      { id: 'jordan', label: 'Jordan River', text: 'Flows south from the Sea of Galilee into the Dead Sea.' },
      { id: 'jer', label: 'Jerusalem', text: 'West of the Dead Sea, in the hills of Judea.' },
    ],
    svg: `<svg viewBox="0 0 640 400" role="img" aria-label="Map showing the Sea of Galilee, the Jordan River flowing to the Dead Sea, Jerusalem to the west and Sodom to the south">
      <rect width="640" height="400" class="i-land"/>
      <ellipse cx="360" cy="46" rx="22" ry="30" class="i-sea"/><text x="392" y="50" class="i-sub">Sea of Galilee</text>
      <g data-hot="jordan" class="hot"><path d="M360 76 C350 110 372 140 356 170 C344 196 366 214 360 240" class="i-river-w"/><path d="M360 76 C350 110 372 140 356 170 C344 196 366 214 360 240" class="i-river"/><text x="376" y="160" class="i-sub">Jordan River</text></g>
      <g data-hot="dead" class="hot"><path d="M352 240 C334 260 336 320 346 350 C352 372 372 372 376 350 C384 316 386 262 368 240 Z" class="i-deadsea"/>
        <text x="400" y="300" class="i-lbl">Dead Sea</text><text x="400" y="318" class="i-sub">sulfur, salt, no life</text></g>
      <g data-hot="sodom" class="hot"><g transform="translate(330 378)"><path d="M0 0 q6 -16 12 0 q6 -20 12 0 q6 -14 12 0" class="i-flame-s"/></g><text x="300" y="396" class="i-sub" text-anchor="end">Sodom &amp; Gomorrah</text></g>
      <g data-hot="jer" class="hot"><circle cx="250" cy="262" r="9" class="i-dot-ect"/><text x="236" y="266" class="i-lbl" text-anchor="end">Jerusalem</text></g>
      <path d="M40 360 C120 330 200 350 250 300" class="i-dash"/>
    </svg>`
  },
  unquenchable: {
    title: 'The refiner’s fire',
    caption: 'In Scripture, fire often purifies: metal is heated until the dross rises and is removed. "He will sit as a refiner and purifier of silver" (Malachi 3:3).',
    hotspots: [
      { id: 'dross', label: 'Dross', text: 'Impurities rise to the surface and are skimmed away: the sin is destroyed, not the person.' },
      { id: 'silver', label: 'Pure silver', text: 'What remains after refining. Fire tests and cleanses; it does not exist to torture.' },
      { id: 'fire', label: 'The fire', text: 'Unquenchable fire "will not stop until it fully completes its task". It burns what it is meant to burn.' },
    ],
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="A crucible over a fire: dross rising off the top, pure silver below">
      <rect width="640" height="360" class="i-land"/>
      <g data-hot="fire" class="hot"><path d="M220 330 C230 280 260 300 262 262 C290 300 300 270 312 240 C330 290 350 270 356 250 C370 290 400 290 420 330 Z" class="i-fire"/><path d="M262 330 C270 300 290 310 300 284 C312 310 330 300 340 290 C350 312 368 316 376 330 Z" class="i-fire2"/><text x="440" y="320" class="i-lbl">The fire</text></g>
      <path d="M200 120 L440 120 L410 250 L230 250 Z" class="i-crucible"/>
      <g data-hot="silver" class="hot"><path d="M222 190 L418 190 L410 240 L232 240 Z" class="i-silver"/><text x="320" y="222" class="i-lbl i-on-silver" text-anchor="middle">pure silver</text></g>
      <g data-hot="dross" class="hot"><path d="M210 150 C240 140 260 160 290 150 C320 140 350 160 380 150 C400 144 420 152 430 150 L426 168 L214 168 Z" class="i-dross"/>
        <circle cx="260" cy="110" r="6" class="i-dross"/><circle cx="300" cy="92" r="4" class="i-dross"/><circle cx="350" cy="104" r="5" class="i-dross"/><circle cx="390" cy="84" r="3" class="i-dross"/>
        <text x="460" y="150" class="i-lbl">Dross rises</text><path d="M456 146 L434 156" class="i-dash"/></g>
    </svg>`
  },
  torah: {
    title: 'What the Torah says happens at death',
    caption: 'In the Torah, the dead "go down to Sheol", the realm of the dead. In Judaism, Sheol is where all souls rest until judgment day, not a place of torment.',
    hotspots: [
      { id: 'grave', label: 'Sheol', text: 'Jacob said, "I shall go down to Sheol to my son, mourning" (Genesis 37:34-35). Sheol simply means the realm of the dead, like a grave.' },
      { id: 'life', label: 'Blessings and curses', text: 'The Torah’s blessings are earthly: barns, flocks, the land (Deuteronomy 28). Its penalties, too, concern this life.' },
    ],
    svg: `<svg viewBox="0 0 640 340" role="img" aria-label="A resting skeleton in a grave beneath the ground, with a field and tree above">
      <rect width="640" height="140" class="i-sky"/><rect y="140" width="640" height="200" class="i-soil"/>
      <g data-hot="life" class="hot"><path d="M60 140 C120 110 180 130 240 120 L240 140 Z" class="i-hill"/><g transform="translate(520 60)"><rect x="-6" y="40" width="12" height="40" class="i-trunk"/><circle r="40" cy="30" class="i-leaf"/></g>
        <text x="40" y="40" class="i-lbl">This life: blessing or curse</text></g>
      <g data-hot="grave" class="hot"><rect x="150" y="200" width="340" height="96" rx="48" class="i-layer1"/>
        <g class="i-bone" transform="translate(200 246)">
          <circle cx="0" cy="0" r="16"/><circle cx="-5" cy="-3" r="3.4" class="i-hole"/><circle cx="6" cy="-3" r="3.4" class="i-hole"/>
          <rect x="18" y="-3" width="150" height="6" rx="3"/>
          <rect x="40" y="-16" width="4" height="32" rx="2"/><rect x="56" y="-18" width="4" height="36" rx="2"/><rect x="72" y="-18" width="4" height="36" rx="2"/><rect x="88" y="-16" width="4" height="32" rx="2"/>
          <path d="M168 0 L230 -16 M168 0 L230 16" stroke-width="6" stroke-linecap="round" class="i-bone-s"/>
          <path d="M60 -6 L110 -30 M60 6 L110 30" stroke-width="5" stroke-linecap="round" class="i-bone-s"/>
        </g>
        <text x="320" y="320" class="i-lbl" text-anchor="middle">Sheol: rest, silence, the grave</text></g>
    </svg>`
  },
  lazarus: {
    title: 'The great chasm in the parable',
    caption: 'A parable for a Jewish audience, full of symbolic names and images. It is read as a story with a message, not a literal map of the afterlife.',
    hotspots: [
      { id: 'abraham', label: 'Abraham’s side', text: 'Lazarus, the poor man, is comforted. His Hebrew name, Eleazar, means "God\u2019s Help" and recalls Abraham\u2019s steward Eleazar (Genesis 15:2-3).' },
      { id: 'gulf', label: 'The great chasm', text: 'A fixed gulf separates the two. The parable reverses their fortunes in life.' },
      { id: 'rich', label: 'The rich man in Hades', text: 'He is in BASANOS: usually translated "torment", but the word means a touchstone, a test.' },
    ],
    svg: `<svg viewBox="0 0 640 320" role="img" aria-label="Two cliffs separated by a deep chasm: Lazarus with Abraham on one side, the rich man on the other">
      <rect width="640" height="320" class="i-sky"/>
      <g data-hot="abraham" class="hot"><path d="M0 120 L250 120 L270 320 L0 320 Z" class="i-cliff"/><circle cx="150" cy="96" r="14" class="i-person"/><rect x="138" y="108" width="24" height="12" class="i-person"/><circle cx="190" cy="100" r="10" class="i-person"/>
        <text x="40" y="160" class="i-lbl">Abraham’s side</text><text x="40" y="178" class="i-sub">Lazarus comforted</text></g>
      <g data-hot="gulf" class="hot"><path d="M250 120 L390 120 L370 320 L270 320 Z" class="i-gulf"/><text x="320" y="300" class="i-lbl i-on-dark" text-anchor="middle">great chasm</text></g>
      <g data-hot="rich" class="hot"><path d="M390 120 L640 120 L640 320 L370 320 Z" class="i-cliff2"/><circle cx="470" cy="100" r="12" class="i-person"/>
        <g transform="translate(500 120)"><path d="M0 0 q6 -16 12 0 q6 -20 12 0 q6 -14 12 0" class="i-flame-s"/></g>
        <text x="430" y="160" class="i-lbl">The rich man</text><text x="430" y="178" class="i-sub">in Hades, thirsting</text></g>
    </svg>`
  },
  narrow: {
    title: 'Two roads, two gates',
    caption: 'The two-paths image is a familiar Jewish theme (Deuteronomy 30:19; Psalm 1:6): God’s way leads to blessing in life, the way of wickedness to destructive consequences.',
    hotspots: [
      { id: 'narrowg', label: 'Narrow gate', text: '"Small is the gate and narrow the road that leads to life, and only a few find it" (Matthew 7:14).' },
      { id: 'wideg', label: 'Wide gate', text: '"Wide is the gate and broad is the road that leads to destruction" (Matthew 7:13).' },
    ],
    svg: `<svg viewBox="0 0 640 320" role="img" aria-label="A wide road leading to a wide gate and a narrow path leading to a small gate">
      <rect width="640" height="320" class="i-land"/>
      <g data-hot="wideg" class="hot"><path d="M40 320 L260 320 L230 120 L90 120 Z" class="i-road"/><rect x="80" y="70" width="160" height="56" rx="6" class="i-gate"/><text x="160" y="104" class="i-lbl i-on-dark" text-anchor="middle">wide gate</text><text x="160" y="58" class="i-sub" text-anchor="middle">destruction</text></g>
      <g data-hot="narrowg" class="hot"><path d="M470 320 L500 320 L492 120 L478 120 Z" class="i-path"/><rect x="466" y="80" width="38" height="46" rx="6" class="i-gate-n"/><text x="485" y="60" class="i-sub" text-anchor="middle">life</text><text x="530" y="200" class="i-lbl">narrow road</text></g>
    </svg>`
  },
  sheepgoats: {
    title: 'Sheep and goats: judging the nations',
    caption: 'The nations are judged by how they treated "the least of these" (Matthew 25:40). The Greek word for punishment, kolasis, carried the sense of correction.',
    hotspots: [
      { id: 'sheep', label: 'Sheep', text: 'Those who fed the hungry, welcomed strangers, clothed the naked and visited the sick and imprisoned.' },
      { id: 'goats', label: 'Goats', text: 'Those who failed to care for the least. Their punishment is kolasis, a word originally used for corrective, remedial punishment.' },
    ],
    svg: `<svg viewBox="0 0 640 300" role="img" aria-label="A throne in the centre with a flock of sheep on the right and goats on the left">
      <rect width="640" height="300" class="i-land"/>
      <g transform="translate(320 120)"><rect x="-30" y="-50" width="60" height="80" rx="8" class="i-temple"/><path d="M-22 -60 l10 -16 l12 12 l12 -12 l10 16 z" class="i-sun"/></g>
      <g data-hot="sheep" class="hot">${[0,1,2,3,4].map(i => `<g transform="translate(${430 + (i % 3) * 56} ${150 + Math.floor(i / 3) * 60})"><ellipse rx="22" ry="15" class="i-wool"/><circle cx="20" cy="-6" r="8" class="i-face"/><rect x="-14" y="10" width="4" height="14" class="i-face"/><rect x="8" y="10" width="4" height="14" class="i-face"/></g>`).join('')}<text x="490" y="280" class="i-lbl" text-anchor="middle">sheep · right</text></g>
      <g data-hot="goats" class="hot">${[0,1,2,3,4].map(i => `<g transform="translate(${100 + (i % 3) * 56} ${150 + Math.floor(i / 3) * 60})"><ellipse rx="20" ry="13" class="i-goat"/><circle cx="-18" cy="-8" r="7" class="i-goat"/><path d="M-20 -14 l-6 -12 M-15 -14 l2 -12" class="i-horn"/><rect x="-12" y="9" width="4" height="14" class="i-goat"/><rect x="8" y="9" width="4" height="14" class="i-goat"/></g>`).join('')}<text x="160" y="280" class="i-lbl" text-anchor="middle">goats · left</text></g>
    </svg>`
  },
  wheattares: {
    title: 'Wheat and darnel: hard to tell apart',
    caption: 'Darnel (Greek zizania) looks almost exactly like wheat while it grows. The difference shows when the ears form, which is why the farmer says to let both grow until the harvest (Matthew 13:29-30).',
    hotspots: [
      { id: 'wheat', label: 'Wheat', text: 'The good seed: the "children of the kingdom" (Matthew 13:38). Its full ears appear at harvest.' },
      { id: 'darnel', label: 'Darnel', text: 'A weed that mimics wheat in the field. Its grain is harmful to eat, so it was separated out at harvest and burned.' },
      { id: 'harvest', label: 'The harvest', text: 'Jesus calls it "the end of the age" (Matthew 13:39-40). Readers differ on whether this is the close of the old-covenant age or the end of history.' },
    ],
    svg: `<svg viewBox="0 0 640 340" role="img" aria-label="Wheat stalks with drooping full ears beside darnel stalks with thin upright ears">
      <rect width="640" height="340" class="i-sky"/><rect y="290" width="640" height="50" class="i-soil"/>
      <g data-hot="wheat" class="hot">${[60,120,180,240].map(x => `<g transform="translate(${x} 0)"><path d="M0 290 C0 220 4 150 18 112" class="i-stem"/><g transform="translate(18 112) rotate(28)">${[0,1,2,3,4,5].map(k => `<ellipse cx="${k % 2 ? 5 : -5}" cy="${k * 9}" rx="6" ry="9" class="i-grain"/>`).join('')}</g><path d="M2 240 C-20 230 -30 210 -34 196" class="i-stem"/></g>`).join('')}
        <text x="150" y="324" class="i-lbl i-on-dark" text-anchor="middle">wheat · heavy ears bow</text></g>
      <g data-hot="darnel" class="hot">${[400,460,520,580].map(x => `<g transform="translate(${x} 0)"><path d="M0 290 C0 220 0 150 0 96" class="i-stem"/>${[0,1,2,3,4].map(k => `<ellipse cx="${k % 2 ? 4 : -4}" cy="${100 + k * 14}" rx="3" ry="6" class="i-darnel"/>`).join('')}<path d="M0 230 C16 220 26 200 30 186" class="i-stem"/></g>`).join('')}
        <text x="490" y="324" class="i-lbl i-on-dark" text-anchor="middle">darnel · thin ears stand up</text></g>
      <g data-hot="harvest" class="hot"><path d="M300 60 q20 -40 40 0" class="i-sickle"/><text x="320" y="88" class="i-sub" text-anchor="middle">harvest</text></g>
    </svg>`
  },
  lakeidentity: {
    title: 'Who is cast into the lake?',
    caption: 'Revelation names who is thrown in: the beast, the false prophet, the devil, then Death and Hades. This reading sees the murderer and the liar consumed, while the overcomer rises as a son (Revelation 21:7). Tap each figure.',
    hotspots: [
      { id: 'beast', label: 'The beast', text: 'Revelation 13:15: the beast causes those who will not worship its image to be killed: the murderer. Revelation 19:20: cast alive into the lake of fire.' },
      { id: 'prophet', label: 'The false prophet', text: 'Revelation 19:20: the false prophet deceived those who received the mark and worshipped the image: the liar who leads into idolatry.' },
      { id: 'devil', label: 'The devil', text: 'Revelation 20:10: the devil who deceived them was cast into the lake. Jesus called him "a murderer from the beginning… a liar, and the father of it" (John 8:44).' },
      { id: 'death', label: 'Death and Hades', text: 'Revelation 20:14: death and Hades were cast into the lake of fire. This is the second death.' },
      { id: 'lake', label: 'The lake', text: 'Revelation 21:8 lists the fearful, unbelieving, murderers, idolaters and liars. This reading sees these traits consumed. Revelation 20:15 also speaks of those not found in the book of life: see the objections.' },
      { id: 'son', label: 'The overcomer', text: 'Revelation 21:7: "He that overcometh shall inherit all things; and I will be his God, and he shall be my son."' },
    ],
    svg: `<svg viewBox="0 0 640 400" role="img" aria-label="The beast, the false prophet, the devil and Death and Hades falling into a lake of fire while an overcomer rises">
      <rect width="640" height="400" class="i-sky"/>
      <g data-hot="lake" class="hot"><ellipse cx="270" cy="345" rx="250" ry="42" class="i-lake"/>${[0,1,2,3,4,5,6,7,8].map(k => `<path class="flick" style="animation-delay:${(k * .17).toFixed(2)}s" d="M${70 + k * 50} 345 q10 -28 20 0 q10 -38 20 0" fill="none" stroke-width="3.5" stroke-linecap="round" class-name="i-flame-s"/>`).join('').replace(/class-name="i-flame-s"/g, '').replace(/<path class="flick"/g, '<path class="flick i-flame-s"')}<text x="270" y="392" class="i-lbl" text-anchor="middle">lake of fire</text></g>
      <g data-hot="beast" class="hot"><g class="drop" style="--i:0"><circle cx="90" cy="150" r="30" class="i-beast"/><path d="M70 126 l-10 -26 l20 16 M110 126 l10 -26 l-20 16" class="i-horn2"/><circle cx="80" cy="146" r="4" class="i-eye"/><circle cx="100" cy="146" r="4" class="i-eye"/></g><path d="M90 190 L110 300" class="flow-dash i-arrow"/><text x="90" y="62" class="i-lbl" data-w="104" text-anchor="middle">beast</text><text x="90" y="82" class="i-sub" data-w="104" text-anchor="middle">murderer</text></g>
      <g data-hot="prophet" class="hot"><g class="drop" style="--i:1"><circle cx="200" cy="140" r="16" class="i-person2"/><rect x="186" y="158" width="28" height="40" rx="8" class="i-person2"/><path d="M220 124 h52 a8 8 0 0 1 8 8 v16 a8 8 0 0 1 -8 8 h-40 l-10 10 v-10 h-2 a8 8 0 0 1 -8 -8 z" class="i-bubble"/><text x="248" y="146" class="i-sub2" text-anchor="middle">lies</text></g><path d="M200 205 L215 300" class="flow-dash i-arrow"/><text x="200" y="62" class="i-lbl" data-w="110" text-anchor="middle">false prophet</text><text x="200" y="82" class="i-sub" data-w="110" text-anchor="middle">liar</text></g>
      <g data-hot="devil" class="hot"><g class="drop" style="--i:2"><path d="M300 190 c20 -40 -30 -50 0 -80 c30 -30 60 10 40 30" class="i-serpent"/><circle cx="342" cy="138" r="5" class="i-eye"/></g><path d="M320 200 L320 300" class="flow-dash i-arrow"/><text x="330" y="42" class="i-lbl" data-w="108" text-anchor="middle">devil</text><text x="330" y="62" class="i-sub" data-w="108" text-anchor="middle">murderer and liar</text></g>
      <g data-hot="death" class="hot"><g class="drop" style="--i:3"><circle cx="440" cy="150" r="24" class="i-skull"/><circle cx="432" cy="146" r="5" class="i-hole2"/><circle cx="448" cy="146" r="5" class="i-hole2"/><rect x="430" y="168" width="20" height="10" rx="3" class="i-skull"/></g><path d="M440 190 L420 300" class="flow-dash i-arrow"/><text x="440" y="62" class="i-lbl" data-w="104" text-anchor="middle">death and</text><text x="440" y="82" class="i-lbl" data-w="104" text-anchor="middle">Hades</text></g>
      <g data-hot="son" class="hot"><circle class="halo" cx="580" cy="150" r="34" style="fill:var(--water);opacity:.4"/><g class="rise"><circle cx="580" cy="132" r="14" class="i-son"/><path d="M566 150 h28 v40 h-28 z" class="i-son"/><path d="M560 150 l-14 -18 M600 150 l14 -18" class="i-sonarm"/></g><path d="M580 300 L580 215" class="flow-dash i-up"/><text x="580" y="240" class="i-lbl" data-w="112" text-anchor="middle">overcomer</text><text x="580" y="260" class="i-sub" data-w="112" text-anchor="middle">a son (Rev 21:7)</text></g>
    </svg>`
  },
  olam: {
    title: 'Five "forevers" that ended',
    caption: 'The Hebrew olam, rendered "for ever" or "everlasting", often describes something lasting for an age. Each bar grows to the point where Scripture itself shows it ending. Tap a row.',
    hotspots: [
      { id: 'priest', label: 'Aaronic priesthood', text: 'Exodus 40:15 calls it "an everlasting priesthood". Hebrews 7:11-18 says the priesthood changed and the former command was set aside.' },
      { id: 'sabbath', label: 'Sabbath covenant', text: 'Exodus 31:16: "a perpetual covenant". Hebrews 4:8-9 speaks of "another day", a Sabbath rest that remains for the people of God.' },
      { id: 'law', label: 'Old covenant', text: 'Leviticus 24:8: "an everlasting covenant". Hebrews 8:13: God has "made the first old"; 2 Corinthians 3:11-13 speaks of what was "done away".' },
      { id: 'temple', label: 'Solomon’s temple', text: '1 Kings 8:13: a house for God to dwell in "for ever". It was destroyed by Babylon in 586 BC.' },
      { id: 'jonah', label: 'Jonah in the deep', text: 'Jonah 2:6: "the earth with her bars was about me for ever: yet hast thou brought up my life from corruption". His "for ever" lasted three days.' },
    ],
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="Five horizontal bars labelled olam, each stopping at an end marker">
      <rect width="640" height="360" class="i-land"/>
      <text x="20" y="30" class="i-sub">"olam" — for ever</text><text x="620" y="30" class="i-sub" text-anchor="end">where it ended</text>
      ${[['priest', 'Aaronic priesthood', 'Exodus 40:15', 'Hebrews 7'], ['sabbath', 'Sabbath covenant', 'Exodus 31:16', 'Hebrews 4'], ['law', 'Old covenant', 'Leviticus 24:8', 'Hebrews 8:13'], ['temple', 'Solomon’s temple', '1 Kings 8:13', '586 BC'], ['jonah', 'Jonah in the deep', 'Jonah 2:6', 'three days']].map(([id, l, r, e], k) => `<g data-hot="${id}" class="hot"><text x="20" y="${78 + k * 60}" class="i-lbl" data-w="172">${l}</text><text x="20" y="${96 + k * 60}" class="i-sub" data-w="172">${r}</text><rect class="growx i-bar" style="--i:${k}" x="200" y="${66 + k * 60}" width="${300 - k * 30}" height="26" rx="13"/><text x="${215}" y="${84 + k * 60}" class="i-on-bar">olam</text><g class="endmk" style="--i:${k}"><rect x="${503 - k * 30}" y="${60 + k * 60}" width="6" height="38" rx="3" class="i-end"/><text x="${520 - k * 30}" y="${84 + k * 60}" class="i-sub">${e}</text></g></g>`).join('')}
    </svg>`
  },
  mercymoment: {
    title: 'The Bible’s arithmetic',
    caption: 'The deadline doctrine gives mercy a lifetime and wrath eternity. Scripture gives anger a moment and kindness for ever (Isaiah 54:8; Psalm 30:5). Tap each row.',
    hotspots: [
      { id: 'deadline', label: 'The deadline doctrine', text: 'At death, mercy expires and anger becomes endless. This argument calls that "justice permanently unsatisfied".' },
      { id: 'bible', label: 'The Bible’s arithmetic', text: '"His anger lasts only a moment" (Psalm 30:5). "With everlasting kindness I will have compassion on you" (Isaiah 54:8). "He will not… harbor his anger forever" (Psalm 103:9).' },
    ],
    svg: `<svg viewBox="0 0 640 330" role="img" aria-label="Two pairs of bars: the deadline doctrine with short mercy and endless wrath, crossed out, and the Bible's arithmetic with short anger and endless kindness">
      <rect width="640" height="330" class="i-land"/>
      <g data-hot="deadline" class="hot"><text x="20" y="34" class="i-lbl">the deadline doctrine</text>
        <text x="20" y="72" class="i-sub" data-w="84">mercy</text><rect class="growx i-mercy" style="--i:0" x="110" y="58" width="120" height="22" rx="11"/><text x="240" y="74" class="i-sub">a lifetime</text>
        <text x="20" y="112" class="i-sub" data-w="84">wrath</text><rect class="growx i-wrath" style="--i:1" x="110" y="98" width="470" height="22" rx="11"/><text x="590" y="114" class="i-lbl">∞</text>
        <path class="strike" pathLength="1" d="M14 136 L620 44" style="stroke:var(--bad);stroke-width:5;stroke-linecap:round;fill:none"/></g>
      <g data-hot="bible" class="hot"><text x="20" y="194" class="i-lbl">the Bible's arithmetic</text>
        <text x="20" y="232" class="i-sub" data-w="84">anger</text><rect class="growx i-wrath" style="--i:2" x="110" y="218" width="34" height="22" rx="11"/><text x="154" y="234" class="i-sub">a moment</text>
        <text x="20" y="272" class="i-sub" data-w="84">kindness</text><rect class="growx i-kind" style="--i:3" x="110" y="258" width="470" height="22" rx="11"/><text x="590" y="274" class="i-lbl">∞</text>
        <text x="110" y="310" class="i-sub">Isaiah 54:8 · Psalm 30:5 · Psalm 103:9 · Micah 7:18 · Lamentations 3:31</text></g>
    </svg>`
  },
  destination: {
    title: 'Two ways to tell the good news',
    caption: 'One starts from your death and a destination. The other starts from what Jesus’ death accomplished and who it made you. Tap each path.',
    hotspots: [
      { id: 'dest', label: 'A destination', text: '"If you die tonight, do you know where you’re going?" Fear is used to produce faith and the threat of punishment to produce repentance.' },
      { id: 'ident', label: 'An identity', text: 'While we were still sinners Christ died for us (Romans 5:8). God’s kindness leads to repentance (Romans 2:4); faith works through love (Galatians 5:6); his blood made us kings and priests (Revelation 1:5-6).' },
    ],
    svg: `<svg viewBox="0 0 640 360" role="img" aria-label="Two paths: a destination path driven by fear, and an identity path driven by love that leads to manifesting Christ's life">
      <rect width="640" height="360" class="i-land"/>
      <g data-hot="dest" class="hot"><text x="20" y="34" class="i-lbl">a destination</text>
        ${[['die tonight?', 0], ['fear', 1], ['escape', 2], ['waiting', 3]].map(([l, k]) => `<g class="drop" style="--i:${k}"><rect x="${20 + k * 152}" y="52" width="130" height="44" rx="22" class="i-node-bad"/><text x="${85 + k * 152}" y="79" text-anchor="middle" class="i-on-node">${l}</text></g>`).join('')}
        <path d="M150 74 h22 M302 74 h22 M454 74 h22" class="i-arrow-bad"/><text x="20" y="124" class="i-quote">"Where will you go if you die tonight?"</text></g>
      <g data-hot="ident" class="hot"><text x="20" y="168" class="i-lbl">an identity</text>
        <path id="idpath" d="M85 208 C 160 208 160 268 240 268 C 320 268 320 208 400 208 C 480 208 480 268 560 268" class="i-path-good"/>
        ${[['love revealed', 85, 208], ['eyes opened', 240, 268], ['repentance', 400, 208], ['manifest his life', 560, 268]].map(([l, x, y], k) => `<g class="drop" style="--i:${k + 4}"><rect x="${x - 66}" y="${y - 22}" width="132" height="44" rx="22" class="i-node-good"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="i-on-node">${l}</text></g>`).join('')}
        <circle r="6" class="i-spark"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#idpath"/></animateMotion></circle>
        <circle r="6" class="i-spark"><animateMotion dur="5s" begin="2.5s" repeatCount="indefinite"><mpath href="#idpath"/></animateMotion></circle>
        <text x="20" y="330" class="i-quote">"Whose life will you manifest when you wake up tomorrow?"</text></g>
    </svg>`
  },
  sevenpieces: {
    title: 'Seven pieces, one picture',
    caption: 'Seven older ideas fly in and lock together into the picture of hell held around 150 CE. Tap each piece to see what it added and what the sources say.',
    hotspots: [
      { id: 'egypt', label: 'Egyptian scales', text: 'The heart was weighed against the feather of Ma\'at. A heavy heart was eaten by Ammit: a second death, not endless pain. Egypt\'s netherworld books also show fiery pits for the damned.' },
      { id: 'persia', label: 'Persian bridge', text: 'Every soul crossed the Chinvat Bridge, wide for the righteous, razor-thin for the wicked. At the end all rise, molten metal purifies everyone and the House of Lies is destroyed. The detailed texts are 9th century CE.' },
      { id: 'gehenna', label: 'Jewish valley', text: 'Gehenna, the Hinnom valley of child sacrifice, became Jeremiah\'s Valley of Slaughter (Jeremiah 7:32). Later visionaries made it a fiery pit; Jesus aimed it at hypocrites and those who make little ones stumble.' },
      { id: 'greece', label: 'Greek soul', text: 'Plato\'s immortal soul faced a courtroom after death. Most were punished, purified and reborn; the incurable stayed in Tartarus forever. A soul that cannot die is what makes endless punishment possible.' },
      { id: 'enoch', label: 'Enoch\'s Watchers', text: '1 Enoch turned Genesis 6:1-4 into an epic of rebel angels chained in darkness until judgment. Jude 14-15 quotes it; 2 Peter 2:4 echoes it.' },
      { id: 'macc', label: 'Maccabean martyrs', text: 'Under Antiochus IV (167 BCE) the faithful were tortured to death. Daniel 12:2 promised that many who sleep would rise, some to everlasting life, some to everlasting shame.' },
      { id: 'rome', label: 'Roman punishment', text: 'Rome used fire, beasts and crosses. Polycarp contrasted Rome\'s hour-long fire with the fire of judgment. Tertullian and the Apocalypse of Peter pictured God\'s justice with Rome\'s torturers.' },
      { id: 'core', label: 'By 150 CE', text: 'Judgment by deeds, imprisoned fallen angels, fire, the immortal soul and a final verdict were all in place. But Justin, Irenaeus, Clement and Origen still disagreed on how it ends.' }
    ],
    svg: `<svg viewBox="0 0 640 520" role="img" aria-label="Seven colored pieces, from Egypt, Persia, the Hinnom valley, Greece, Enoch, the Maccabees and Rome, fly in and form a ring around the words: by 150 CE the Christian hell had all its parts, but nothing was settled">
      <rect width="640" height="520" class="i-land"/>
      <circle cx="320" cy="260" r="124" class="i-ring7"/>
      ${[['egypt', 'Egypt', '#c4a447', 'M0 -16V14M-10 14H10M-17 -10H17M-17 -10L-23 4H-11ZM17 -10L11 4H23Z'],
         ['persia', 'Persia', '#d97236', 'M-20 10Q0 -22 20 10M-13 0V9M-6.5 -5V9M0 -7V9M6.5 -5V9M13 0V9M-22 10H22'],
         ['gehenna', 'Gehenna', '#4a4a4a', 'M0 -18C12 -6 13 3 9 10C5 17 -5 17 -9 10C-12 3 -7 -5 0 -18ZM0 2C5 7 4 13 0 14C-4 13 -4 7 0 2Z'],
         ['greece', 'Greece', '#335fa3', 'M0 -13V15M0 -5C-8 -19 -21 -15 -17 -3C-15 3 -6 3 0 -1M0 -5C8 -19 21 -15 17 -3C15 3 6 3 0 -1M0 3C-6 5 -13 13 -7 16C-3 17 0 11 0 7M0 3C6 5 13 13 7 16C3 17 0 11 0 7M0 -13L-5 -19M0 -13L5 -19'],
         ['enoch', 'Enoch', '#66419a', 'M-19 7L-7 -5A6 6 0 0 1 2 4L-10 16A6 6 0 0 1 -19 7ZM19 -7L7 5A6 6 0 0 1 -2 -4L10 -16A6 6 0 0 1 19 -7Z'],
         ['macc', 'Maccabees', '#44885a', 'M-14 10A14 14 0 0 1 14 10ZM0 -19V-12M-13 -14L-9 -9M13 -14L9 -9M-21 -2H-16M21 -2H16M-23 10H23'],
         ['rome', 'Rome', '#842835', 'M-16 -14H16M-12 -10H12M-7 -10V14M0 -10V14M7 -10V14M-13 16H13']]
        .map(([id, name, col, icon], k) => {
          const a = (-115 + k * 360 / 7) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
          const P = (r, w) => [(320 + c * r - s * w).toFixed(1), (260 + s * r + c * w).toFixed(1)].join(' ');
          const ix = (320 + c * 186).toFixed(1), iy = (260 + s * 186).toFixed(1);
          return `<g data-hot="${id}" class="hot"><g class="fly7" style="--i:${k};--dx:${(c * 150).toFixed(0)}px;--dy:${(s * 150).toFixed(0)}px">
            <path d="M${P(104, 0)} L${P(246, -78)} L${P(246, 78)} Z" fill="${col}" class="i-piece7"/>
            <g transform="translate(${ix} ${iy - 12}) scale(1.25)"><path d="${icon}" class="i-pic7"/></g>
            <text x="${ix}" y="${+iy + 32}" text-anchor="middle" class="i-p7lbl" data-w="84">${name}</text></g></g>`;
        }).join('')}
      <g data-hot="core" class="hot"><g class="pop7">
        <circle cx="320" cy="260" r="112" class="i-core7"/>
        <text x="320" y="200" text-anchor="middle" class="i-core7h" data-w="196">By 150 CE, the Christian</text>
        <text x="320" y="222" text-anchor="middle" class="i-core7h" data-w="196">hell had all its parts.</text>
        <path d="M262 236H378" class="i-core7rule"/>
        <text x="320" y="256" text-anchor="middle" class="i-core7s" data-w="190">Judgment by deeds · Fallen angels</text>
        <text x="320" y="274" text-anchor="middle" class="i-core7s" data-w="190">Fire · Immortal soul · Final verdict</text>
        <path d="M262 288H378" class="i-core7rule"/>
        <g class="late7"><text x="320" y="314" text-anchor="middle" class="i-core7n" data-w="196">But nothing was settled.</text></g>
        <path d="M290 324L326 350M328 322L290 352" pathLength="1" class="strike i-x7"/>
      </g></g>
    </svg>`
  },
  hadesemptied: {
    title: 'Hades emptied',
    caption: 'Hades is where the dead waited, the rich man among them. Christ holds its keys; it gives up its dead to be judged, and then Death and Hades are thrown into the lake of fire. Tap each part.',
    hotspots: [
      { id: 'hades', label: 'Hades', text: 'Sheol in Hebrew, Hades in Greek: where all the dead went (Genesis 37:35). Jesus went there and was not abandoned to it (Acts 2:31).' },
      { id: 'rich', label: 'The rich man', text: 'Luke 16:23: "in Hades, being in torment, he lifted up his eyes." His setting is Hades, with a great chasm fixed between him and Abraham’s side (16:26), not Gehenna or the lake.' },
      { id: 'keys', label: 'The keys', text: 'Revelation 1:18: "I was dead, and behold I am alive forevermore, and I have the keys of Death and Hades." God had promised to ransom from Sheol (Hosea 13:14).' },
      { id: 'judged', label: 'Judged by deeds', text: 'Revelation 20:13: Death and Hades gave up the dead in them, and they were judged, each one of them, according to what they had done.' },
      { id: 'lake', label: 'The lake of fire', text: 'Revelation 20:14: Death and Hades were thrown into the lake of fire. This is the second death. The waiting place itself ends.' },
      { id: 'when', label: 'When it closes', text: 'Full preterists, like the study this topic draws on, say AD 70: nobody goes to Hades today. Most Christians say at a future resurrection (2 Timothy 2:18). An ancient tradition adds that Christ led the righteous out at His rising.' },
    ],
    svg: `<svg viewBox="0 0 640 500" role="img" aria-label="The dead rise out of Hades to be judged, Christ holds the keys, and Hades is thrown into the lake of fire">
      <g data-hot="keys" class="hot"><g class="key8"><circle cx="70" cy="62" r="20" class="i-key8"/><circle cx="70" cy="62" r="7" class="i-key8h"/><path d="M90 62H160M140 62v16M152 62v12" class="i-key8"/></g>
        <text x="100" y="114" class="i-lbl" data-w="170" text-anchor="middle">Christ holds the keys</text><text x="100" y="134" class="i-sub" data-w="170" text-anchor="middle">Revelation 1:18</text></g>
      <g data-hot="judged" class="hot"><g class="glow8"><circle cx="480" cy="62" r="40" class="i-throne8g"/></g><path d="M458 84V46a22 22 0 0 1 44 0V84Z M450 84h60v10h-60z" class="i-throne8"/>
        ${[0,1,2,3,4].map(k => `<g class="up8" style="--i:${k};--dx:${-250 + k * 12}px"><circle cx="${400 + k * 40}" cy="140" r="8" class="i-risen8"/><path d="M${392 + k * 40} 152h16v22h-16z" class="i-risen8"/></g>`).join('')}
        <text x="480" y="200" class="i-lbl" data-w="210" text-anchor="middle">Judged by deeds</text><text x="480" y="220" class="i-sub" data-w="210" text-anchor="middle">Revelation 20:13</text></g>
      <path d="M200 212Q290 120 385 150" class="flow-dash i-up"/>
      <g data-hot="hades" class="hot"><path d="M40 380V270a140 72 0 0 1 280 0V380Z" class="i-hades8"/><g class="empty8"><path d="M40 380V270a140 72 0 0 1 280 0V380Z" class="i-hades8e"/></g>
        <text x="180" y="244" class="i-hades8t" data-w="120" text-anchor="middle">HADES</text></g>
      <path d="M232 268V376" class="i-chasm8"/>
      <g data-hot="rich" class="hot"><g class="out8">${[0,1,2,3].map(k => `<circle cx="${72 + k * 40}" cy="320" r="9" class="i-dead8"/><path d="M${63 + k * 40} 333h18v28h-18z" class="i-dead8"/>`).join('')}</g>
        <text x="132" y="296" class="i-sub8 i-sub8w" data-w="150" text-anchor="middle">the rich man</text></g>
      <g class="out8"><circle cx="276" cy="306" r="22" class="i-abr8"/><circle cx="276" cy="320" r="9" class="i-dead8"/><path d="M267 333h18v28h-18z" class="i-dead8"/></g>
      <text x="276" y="396" class="i-sub8" data-w="110" text-anchor="middle">Abraham’s side</text>
      <path d="M300 384Q350 410 368 428" class="flow-dash i-arrow"/>
      <g data-hot="lake" class="hot"><ellipse cx="480" cy="440" rx="150" ry="30" class="i-lake"/>
        ${[0,1,2,3,4,5].map(k => `<path class="flick i-fl8" style="animation-delay:${(k * .2).toFixed(1)}s" d="M${380 + k * 38} 436q8 -24 16 0q8 -32 16 0"/>`).join('')}
        <g class="sink8"><rect x="420" y="394" width="120" height="30" rx="8" class="i-crate8"/><text x="480" y="414" class="i-crate8t" data-w="108" text-anchor="middle">Death &amp; Hades</text></g>
        <text x="480" y="492" class="i-lbl" data-w="260" text-anchor="middle">Lake of fire: the second death</text></g>
      <g data-hot="when" class="hot"><rect x="372" y="250" width="232" height="104" rx="16" class="i-when8"/><circle cx="400" cy="280" r="14" class="i-clock8"/><path d="M400 272v8l6 4" class="i-clock8h"/>
        <text x="500" y="286" class="i-lbl" data-w="170" text-anchor="middle">When does it close?</text>
        <text x="488" y="314" class="i-sub" data-w="200" text-anchor="middle">AD 70 · at Easter (in part)</text><text x="488" y="336" class="i-sub" data-w="200" text-anchor="middle">· at a future judgment</text></g>
    </svg>`
  },
};
