/* ============================================================
   POKÉMON: A JOURNEY OF US — vanilla JS
   All editable content lives in the CONFIG block at the top.
   ============================================================ */

'use strict';

/* ---------- CONFIG: edit everything personal here ---------- */
const CONFIG = {
  couple: {
    trainer1: {
      name: 'TODO: Trainer 1 name',
      avatar: '🧢',
      avatarImg: '',
      favPokemon: 'TODO: e.g. Pikachu',
      favColor: 'TODO: e.g. Sky Blue',
      birthday: 'TODO: date',
      abilities: ['TODO: e.g. Perfect pancakes', 'TODO: remembers every anniversary'],
      description: 'TODO: one or two sentences about this trainer.'
    },
    trainer2: {
      name: 'TODO: Trainer 2 name',
      avatar: '🎀',
      avatarImg: '',
      favPokemon: 'TODO: e.g. Eevee',
      favColor: 'TODO: e.g. Forest Green',
      birthday: 'TODO: date',
      abilities: ['TODO: e.g. Finds lost socks', 'TODO: best hug giver'],
      description: 'TODO: one or two sentences about this trainer.'
    }
  },

  locations: [
    { id:'pallet',  title:'PALLET TOWN', emoji:'🏠',
      intro:'Where it all began. A small town, a first hello, and the start of everything.',
      photos: ['TODO:assets/images/memories/pallet1.jpg','TODO:assets/images/memories/pallet2.jpg'],
      message: '"Our first hello is still my favorite beginning."' },
    { id:'viridian', title:'VIRIDIAN FOREST', emoji:'🌲',
      intro:'A forest of first memories — walks, talks, and photos we\'ll keep forever.',
      photos: ['TODO:assets/images/memories/viridian1.jpg'],
      message: '"Every path we took led me closer to you."' },
    { id:'cerulean', title:'CERULEAN CITY', emoji:'💙',
      intro:'Our favorite moments, blue as the sky we watched them under.',
      photos: ['TODO:assets/images/memories/cerulean1.jpg','TODO:assets/images/memories/cerulean2.jpg'],
      message: '"You turned ordinary days into my favorite color."' },
    { id:'lavender', title:'LAVENDER TOWN', emoji:'💜',
      intro:'Through everything — the hard days, the quiet ones, the ones we held on.',
      photos: ['TODO:assets/images/memories/lavender1.jpg'],
      message: '"You stayed. That is the bravest thing anyone has ever done for me."' },
    { id:'vermilion', title:'VERMILION CITY', emoji:'⛵',
      intro:'Dates, trips, and the adventures that made us laugh until we cried.',
      photos: ['TODO:','TODO:'],
      message: '"Every trip with you is my favorite trip."' },
    { id:'indigo', title:'INDIGO PLATEAU', emoji:'🌌',
      intro:'One year together. The final badge. The letter waiting at the end.',
      photos: [],
      message: '"This isn\'t the end of our journey. It\'s only the beginning."' }
  ],

  memories: [
    { num:'001', title:'OUR FIRST PHOTO', date:'TODO: date', loc:'Pallet Town',
      img:'TODO:assets/images/memories/m1.jpg', desc:'One of the first pages of our favorite story.' },
    { num:'002', title:'OUR FIRST ADVENTURE', date:'TODO: date', loc:'Viridian Forest',
      img:'TODO:assets/images/memories/m2.jpg', desc:'Every moment became special because I was with you.' },
    { num:'003', title:'OUR LITTLE MOMENTS', date:'TODO: date', loc:'Cerulean City',
      img:'TODO:assets/images/memories/m3.jpg', desc:'Even the simplest days became unforgettable.' },
    { num:'004', title:'THE DAY YOU STAYED', date:'TODO: date', loc:'Lavender Town',
      img:'TODO:assets/images/memories/m4.jpg', desc:'You chose me on a day I almost chose to be alone.' },
    { num:'005', title:'THE TRIP WE STILL LAUGH ABOUT', date:'TODO: date', loc:'Vermilion City',
      img:'TODO:assets/images/memories/m5.jpg', desc:'Wrong train, right person.' }
  ],

  badges: [
    { id:'meeting',    name:'MEETING',    icon:'🤝', desc:'The beginning of everything.' },
    { id:'friendship', name:'FRIENDSHIP', icon:'🌟', desc:'Becoming each other\'s favorite person.' },
    { id:'trust',      name:'TRUST',      icon:'🔒', desc:'Learning to trust one another.' },
    { id:'laughter',   name:'LAUGHTER',   icon:'😂', desc:'All the silly moments.' },
    { id:'adventure',  name:'ADVENTURE',  icon:'🗺️', desc:'Exploring the world together.' },
    { id:'support',    name:'SUPPORT',    icon:'🛡️', desc:'Being there through everything.' },
    { id:'love',       name:'LOVE',       icon:'❤️', desc:'Choosing each other every day.' },
    { id:'forever',    name:'FOREVER',    icon:'♾️', desc:'One year down, forever to go.' }
  ],

  quiz: [
    { q:'Where did we first meet?',
      a:['TODO: answer 1','TODO: answer 2','TODO: answer 3','TODO: answer 4'], correct:0 },
    { q:'What was our first special date?',
      a:['TODO:','TODO:','TODO:','TODO:'], correct:1 },
    { q:'What\'s our favorite shared activity?',
      a:['TODO:','TODO:','TODO:','TODO:'], correct:2 },
    { q:'What makes us laugh the most?',
      a:['TODO:','TODO:','TODO:','TODO:'], correct:0 },
    { q:'What\'s our favorite memory together?',
      a:['TODO:','TODO:','TODO:','TODO:'], correct:3 }
  ],

  letter: 'My Dearest Love,\n\n' +
    'Happy first anniversary!\n\n' +
    "I can't believe it's already been a year since our journey began.\n\n" +
    'Thank you for every laugh, every adventure, every little moment, and every memory we\'ve created together.\n\n' +
    'Thank you for being my favorite person, my greatest teammate, and my partner in this adventure called life.\n\n' +
    'If I could choose my partner in every Pokémon game, in every adventure, and in every lifetime, I would still choose you.\n\n' +
    "Here's to more adventures, more memories, and many more years together.\n\n" +
    'I love you!\n\n' +
    'YOU ARE MY FAVORITE POKÉMON.',

  whosThat: {
    photo: 'TODO:assets/images/trainers/partner-reveal.jpg',
    caption: "It's you! My favorite person in this entire world."
  },

  secretMessage: 'TODO: our secret romantic message — the hidden Poké Ball reveals this.',
  secretKeyboard: { keys: ['a','r','c','e','l'], message: 'TODO: secret keyboard anniversary message' }
};

/* ---------- State ---------- */
const state = {
  badges: new Set(),
  visited: new Set(),
  sfxOn: true,
  musicOn: false,
  quiz: { step: 0, score: 0, answered: false }
};

/* ---------- Audio (replace placeholder files with royalty-free assets) ---------- */
const bgm = document.getElementById('bgm');
const SFX = { click: null, pokeball: null, badge: null };
function initSfx(){
  SFX.click  = makeAudio('assets/audio/sound-effects/click.mp3');
  SFX.pokeball = makeAudio('assets/audio/sound-effects/pokeball.mp3');
  SFX.badge  = makeAudio('assets/audio/sound-effects/badge.mp3');
  if (state.musicOn) { bgm.volume = 0.5; bgm.play().catch(() => {}); }
}
function makeAudio(src){ const a = new Audio(src); a.volume = 0.6; return a; }
function playSfx(key){ if (state.sfxOn && SFX[key]) { try { SFX[key].currentTime = 0; SFX[key].play(); } catch(e){} } }

/* ---------- localStorage persistence ---------- */
function saveProgress(){
  try {
    localStorage.setItem('pkmn_journey_badges', JSON.stringify([...state.badges]));
    localStorage.setItem('pkmn_journey_visited', JSON.stringify([...state.visited]));
  } catch(e){}
}
function loadProgress(){
  try {
    const b = JSON.parse(localStorage.getItem('pkmn_journey_badges'));
    const v = JSON.parse(localStorage.getItem('pkmn_journey_visited'));
    if (Array.isArray(b)) state.badges = new Set(b);
    if (Array.isArray(v)) state.visited = new Set(v);
  } catch(e){ state.badges = new Set(); state.visited = new Set(); }
}
function resetProgress(){
  try { localStorage.removeItem('pkmn_journey_badges'); localStorage.removeItem('pkmn_journey_visited'); } catch(e){}
  state.badges = new Set(); state.visited = new Set();
  buildMap(); buildBadges(); toast('Progress reset.');
}

/* ---------- Screen navigation ---------- */
const screens = {};
document.querySelectorAll('.screen').forEach(s => screens[s.id] = s);
function showScreen(id){
  Object.values(screens).forEach(s => s.classList.remove('active'));
  if (screens[id]) screens[id].classList.add('active');
  window.scrollTo(0,0);
}
function pixelFlash(){
  const t = document.getElementById('pixel-transition');
  t.classList.add('on');
  setTimeout(() => t.classList.remove('on'), 380);
}
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2600);
}
function typeText(el, text, i){
  i = i || 0;
  if (i === 0) el.textContent = '';
  if (i >= text.length) return;
  el.textContent += text[i];
  setTimeout(() => typeText(el, text, i+1), 28);
}

/* ---------- Hearts / confetti particles ---------- */
function spawnHearts(containerId, n){
  const c = document.getElementById(containerId);
  if (!c) return;
  for (let i=0;i<n;i++){
    const h = document.createElement('span');
    h.className = 'heart'; h.textContent = '❤️';
    h.style.left = Math.random()*100 + '%';
    h.style.animationDelay = (Math.random()*1.4) + 's';
    h.style.fontSize = (12 + Math.random()*18) + 'px';
    c.appendChild(h);
    setTimeout(() => h.remove(), 2600);
  }
}
function spawnConfetti(){
  const sky = document.getElementById('hall-sky');
  if (!sky) return;
  const colors = ['#E63946','#FFD93D','#FFC6D0','#A8DADC','#fff'];
  for (let i=0;i<40;i++){
    const s = document.createElement('span');
    s.textContent = ['✦','❤️','⭐','✿'][Math.floor(Math.random()*4)];
    s.style.left = Math.random()*100 + '%'; s.style.top = Math.random()*100 + '%';
    s.style.color = colors[Math.floor(Math.random()*colors.length)];
    s.style.fontSize = (10 + Math.random()*14) + 'px';
    s.style.position = 'absolute';
    s.style.animation = 'twinkle ' + (1.6 + Math.random()*2) + 's infinite';
    s.style.animationDelay = (Math.random()*2) + 's';
    sky.appendChild(s);
    setTimeout(() => s.remove(), 4200);
  }
}

/* ---------- Map ---------- */
const MAP_POS = {
  pallet:    { left: '12%', top: '16%' },
  viridian:  { left: '46%', top: '12%' },
  cerulean:  { left: '74%', top: '22%' },
  lavender:  { left: '22%', top: '62%' },
  vermilion: { left: '66%', top: '66%' },
  indigo:    { left: '82%', top: '82%' }
};
function buildMap(){
  const map = document.getElementById('world-map');
  map.innerHTML = '';
  CONFIG.locations.forEach(l => {
    const el = document.createElement('button');
    el.className = 'loc' + (state.visited.has(l.id) ? ' visited' : '');
    el.style.left = MAP_POS[l.id].left; el.style.top = MAP_POS[l.id].top;
    el.innerHTML = l.emoji + '<span class="loc-label">' + l.title + '</span>';
    el.setAttribute('aria-label', l.title);
    el.addEventListener('click', () => openLocation(l.id));
    map.appendChild(el);
  });
}
function openLocation(id){
  const l = CONFIG.locations.find(x => x.id === id);
  if (!l) return;
  pixelFlash(); playSfx('click');
  state.visited.add(id); saveProgress();
  document.getElementById('loc-title').textContent = l.title;
  document.getElementById('loc-scene').textContent = l.emoji;
  document.getElementById('loc-intro').textContent = l.intro;
  document.getElementById('loc-message').textContent = l.message;
  const ph = document.getElementById('loc-photos');
  ph.innerHTML = '';
  l.photos.forEach(p => {
    if (!p || p.startsWith('TODO:')) {
      const box = document.createElement('span');
      box.style.cssText = 'width:96px;height:96px;display:inline-flex;align-items:center;justify-content:center;border:3px dashed var(--dark);border-radius:8px;font-size:30px;color:var(--dark);background:var(--cream);';
      box.textContent = '📷';
      box.title = 'Replace with a real photo path in CONFIG.locations';
      ph.appendChild(box);
      return;
    }
    const img = document.createElement('img');
    img.src = p; img.alt = l.title + ' memory';
    img.addEventListener('click', () => openLightbox(p, l.title));
    ph.appendChild(img);
  });
  buildMap();
  showScreen('screen-location');
}

/* ---------- Dex ---------- */
function buildDex(){
  const grid = document.getElementById('dex-grid');
  grid.innerHTML = '';
  CONFIG.memories.forEach(m => {
    const card = document.createElement('div');
    card.className = 'dex-card';
    const imgTag = (m.img && !m.img.startsWith('TODO:'))
      ? '<img src="' + m.img + '" alt="' + m.title + '">'
      : '<span style="font-size:34px">📷</span>';
    card.innerHTML =
      '<div class="dex-card-inner">' +
        '<div class="dex-face dex-front">' +
          '<div class="scan-line"></div>' +
          '<div class="dex-num">NO. ' + m.num + '</div>' +
          imgTag +
          '<div class="dex-name">' + m.title + '</div>' +
        '</div>' +
        '<div class="dex-face dex-back">' +
          '<strong>' + m.title + '</strong><br>' + m.date + '<br>' + m.loc + '<br><br>' + m.desc +
        '</div>' +
      '</div>';
    card.addEventListener('click', () => {
      playSfx('click');
      if (m.img && !m.img.startsWith('TODO:')) openLightbox(m.img, m.title + ' — ' + m.date);
      else toast('Replace TODO photo paths in CONFIG.memories to see this memory.');
    });
    grid.appendChild(card);
  });
}

/* ---------- Trainers ---------- */
function buildTrainers(){
  const grid = document.getElementById('trainer-grid');
  grid.innerHTML = '';
  ['trainer1','trainer2'].forEach(k => {
    const t = CONFIG.couple[k];
    const av = (t.avatarImg && !t.avatarImg.startsWith('TODO:'))
      ? '<img src="' + t.avatarImg + '" alt="' + t.name + '" style="width:72px;height:72px;object-fit:cover;border:3px solid var(--dark);border-radius:8px;">'
      : '<div class="trainer-avatar">' + t.avatar + '</div>';
    const stats = ['LOVE','TRUST','HAPPINESS','TEAMWORK','ADVENTURE'].map(s =>
      '<div class="stat-bar"><div class="stat-fill"></div></div><p style="font-size:12px">' + s + ' 100%</p>').join('');
    const el = document.createElement('div');
    el.className = 'trainer-card';
    el.innerHTML = av +
      '<h3>' + t.name + '</h3>' +
      '<p><b>Fav. Pokémon:</b> ' + t.favPokemon + '</p>' +
      '<p><b>Fav. color:</b> ' + t.favColor + '</p>' +
      '<p><b>Birthday:</b> ' + t.birthday + '</p>' +
      '<p><b>Abilities:</b> ' + t.abilities.join(', ') + '</p>' +
      '<p>' + t.description + '</p>' +
      stats;
    grid.appendChild(el);
  });
}

/* ---------- Badges ---------- */
function buildBadges(){
  const grid = document.getElementById('badge-grid');
  grid.innerHTML = '';
  CONFIG.badges.forEach(b => {
    const locked = !state.badges.has(b.id);
    const el = document.createElement('div');
    el.className = 'badge' + (locked ? ' locked' : '');
    el.innerHTML = '<div class="b-icon">' + b.icon + '</div><div class="b-name">' + b.name + '</div>';
    el.title = locked ? '???' : b.desc;
    if (!locked) {
      el.addEventListener('click', () => toast(b.name + ' — ' + b.desc));
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toast(b.name + ' — ' + b.desc); } });
    }
    grid.appendChild(el);
  });
  document.getElementById('badge-count').textContent = state.badges.size + ' / 8 collected';
  if (state.badges.size === 8) toast('All eight badges! Indigo Plateau is waiting for you.');
}
function unlockBadge(id){
  state.badges.add(id); saveProgress(); buildBadges();
  playSfx('badge');
  spawnHearts('opening-hearts', 6);
  toast('Badge unlocked!');
}

/* ---------- Who's that Pokémon ---------- */
function setupWhos(){
  const sil = document.getElementById('whos-silhouette');
  const reveal = document.getElementById('whos-reveal');
  const btn = document.getElementById('btn-reveal');
  const replay = document.getElementById('btn-replay');
  btn.addEventListener('click', () => {
    if (reveal.textContent) return;
    playSfx('pokeball');
    sil.classList.add('revealed');
    if (CONFIG.whosThat.photo && !CONFIG.whosThat.photo.startsWith('TODO:')) {
      const img = document.createElement('img');
      img.src = CONFIG.whosThat.photo; img.alt = 'Reveal';
      sil.appendChild(img);
    }
    setTimeout(() => {
      reveal.textContent = CONFIG.whosThat.caption;
      replay.classList.remove('hidden');
      spawnHearts('whos-stage', 6);
    }, 650);
  });
  replay.addEventListener('click', () => {
    sil.classList.remove('revealed'); sil.innerHTML = '';
    reveal.textContent = ''; replay.classList.add('hidden');
  });
}

/* ---------- Quiz ---------- */
function renderQuiz(){
  const box = document.getElementById('quiz-box');
  const q = CONFIG.quiz[state.quiz.step];
  if (!q) {
    box.innerHTML = '<div class="quiz-score">SCORE: ' + state.quiz.score + ' / ' + CONFIG.quiz.length + '</div>' +
      '<p style="font-family:VT323,monospace;font-size:16px;line-height:1.6;white-space:pre-line">' +
      "Whether you get every answer right or not, you're still my favorite teammate." + '</p>';
    document.getElementById('btn-quiz-restart').classList.remove('hidden');
    return;
  }
  box.innerHTML = '<div class="quiz-q">Q' + (state.quiz.step+1) + '/' + CONFIG.quiz.length + ': ' + q.q + '</div>' +
    '<div class="quiz-choices">' + q.a.map((txt,i) =>
      '<button class="quiz-choice" data-i="' + i + '">' + txt + '</button>').join('') + '</div>';
  box.querySelectorAll('.quiz-choice').forEach(b => {
    b.addEventListener('click', () => {
      if (state.quiz.answered) return;
      state.quiz.answered = true;
      b.classList.add('selected');
      if (Number(b.dataset.i) === q.correct) { state.quiz.score++; playSfx('badge'); spawnHearts('quiz-box',5); }
      else playSfx('click');
      setTimeout(() => { state.quiz.step++; state.quiz.answered = false; renderQuiz(); }, 900);
    });
  });
}
function resetQuiz(){
  state.quiz.step = 0; state.quiz.score = 0; state.quiz.answered = false;
  document.getElementById('btn-quiz-restart').classList.add('hidden');
  renderQuiz();
}

/* ---------- Final & letter ---------- */
function setupFinal(){
  let opened = false;
  const btn = document.getElementById('btn-open-gift');
  btn.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    pixelFlash(); playSfx('pokeball');
    const stage = document.getElementById('letter-stage');
    stage.classList.add('sunset');
    document.getElementById('envelope').classList.add('opening');
    document.getElementById('env-letter').classList.add('opening');
    spawnHearts('letter-hearts', 14); spawnConfetti();
    typeText(document.getElementById('letter-paper'), CONFIG.letter);
    setTimeout(() => {
      document.getElementById('envelope').classList.add('hidden');
      document.getElementById('letter-opened').classList.remove('hidden');
    }, 550);
  });
  document.getElementById('btn-letter-close').addEventListener('click', () => showScreen('screen-final'));
  document.getElementById('envelope').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
  });
}
function runHall(){
  const sky = document.getElementById('hall-sky');
  sky.innerHTML = '';
  for (let i=0;i<26;i++){
    const s = document.createElement('span');
    s.className='star'; s.textContent='✦';
    s.style.left = Math.random()*100+'%'; s.style.top = Math.random()*100+'%';
    sky.appendChild(s);
  }
  const el = document.getElementById('hall-text');
  typeText(el, "You've completed our first adventure together.\n\n" +
    'One year of love, laughter, learning, and countless unforgettable memories.\n\n' +
    "But this isn't the end of our journey...\n\n" +
    "It's only the beginning.\n\n" +
    'Happy 1st Anniversary, My Love!');
}

/* ---------- Easter eggs ---------- */
function setupEasterEggs(){
  const pokeball = document.getElementById('egg-pokeball');
  let pkCount = 0;
  pokeball.addEventListener('click', () => {
    playSfx('pokeball');
    toast(CONFIG.secretMessage);
    spawnHearts('opening-hearts', 8);
  });
  pokeball.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' '){ e.preventDefault(); pokeball.click(); } });

  const pika = document.getElementById('egg-pikachu');
  pika.addEventListener('click', () => {
    pkCount++;
    if (pkCount >= 3) {
      playSfx('badge');
      pika.style.animation = 'none';
      pika.textContent = '💛';
      toast('Pika Pika! I love you!');
      spawnHearts('opening-hearts', 10);
      setTimeout(() => { pika.style.animation=''; pika.textContent='⚡'; pkCount=0; }, 2600);
    } else {
      playSfx('click');
    }
  });

  let combo = [];
  window.addEventListener('keydown', e => {
    combo.push(e.key.toLowerCase());
    if (combo.length > CONFIG.secretKeyboard.keys.length) combo.shift();
    if (combo.join('') === CONFIG.secretKeyboard.keys.join('')) {
      playSfx('badge');
      toast(CONFIG.secretKeyboard.message);
      spawnHearts('opening-hearts', 10);
      combo.length = 0;
    }
  });
}

/* ---------- Lightbox ---------- */
function openLightbox(src, caption){
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption || '';
  lb.classList.remove('hidden');
  playSfx('click');
}
function closeLightbox(){
  document.getElementById('lightbox').classList.add('hidden');
}

/* ---------- Audio controls ---------- */
function toggleMusic(){
  state.musicOn = !state.musicOn;
  if (state.musicOn) { bgm.volume = 0.5; bgm.play().catch(()=>{}); toast('Music ON'); }
  else { bgm.pause(); toast('Music OFF'); }
}
function toggleSfx(){
  state.sfxOn = !state.sfxOn;
  toast(state.sfxOn ? 'Sound effects ON' : 'Sound effects OFF');
  if (state.sfxOn) playSfx('click');
}

/* ---------- Professor dialogue ---------- */
const PROF_LINES = [
  'Hello, Trainer!',
  '',
  'Welcome to a very special adventure.',
  '',
  'Today marks a wonderful milestone: one whole year of memories, laughter, adventures, and love.',
  '',
  'Your mission is simple...',
  '',
  'Explore our journey, discover our memories, and collect all eight anniversary badges.',
  '',
  'Are you ready?'
];
function runProfessor(){
  const el = document.getElementById('prof-dialogue');
  typeText(el, PROF_LINES.join('\n'));
}

/* ---------- Wire everything ---------- */
function bindButtons(){
  const go = (id) => () => { pixelFlash(); playSfx('click'); showScreen(id); };

  document.getElementById('btn-newgame').addEventListener('click', () => {
    pixelFlash(); playSfx('click'); runProfessor(); showScreen('screen-professor');
  });
  document.getElementById('btn-continue').addEventListener('click', () => {
    pixelFlash(); playSfx('click'); buildMap(); showScreen('screen-map');
  });
  document.getElementById('btn-about').addEventListener('click', go('screen-about'));
  document.getElementById('btn-about-back').addEventListener('click', go('screen-opening'));
  document.getElementById('btn-lets-begin').addEventListener('click', () => {
    pixelFlash(); playSfx('badge'); buildMap(); showScreen('screen-map');
  });
  document.getElementById('btn-map-back').addEventListener('click', go('screen-map'));
  document.getElementById('btn-dex-back').addEventListener('click', go('screen-map'));
  document.getElementById('btn-trainers-back').addEventListener('click', go('screen-map'));
  document.getElementById('btn-badges-back').addEventListener('click', go('screen-map'));
  document.getElementById('btn-whos-back').addEventListener('click', go('screen-map'));
  document.getElementById('btn-quiz-back').addEventListener('click', go('screen-map'));
  document.getElementById('btn-final-back').addEventListener('click', go('screen-map'));

  // Logo click returns to map
  document.getElementById('logo').addEventListener('click', () => { buildMap(); showScreen('screen-map'); });

  // Map nav buttons (dex, trainers, badges, whos, quiz, final)
  const nav = document.getElementById('map-nav');
  const entries = [
    ['OUR MEMORY DEX', 'screen-dex', buildDex],
    ['TRAINER PROFILES', 'screen-trainers', buildTrainers],
    ['EIGHT BADGES', 'screen-badges', buildBadges],
    ["WHO'S THAT POKÉMON", 'screen-whos', setupWhos],
    ['LOVE QUEST', 'screen-quiz', () => { resetQuiz(); }],
    ['INDIGO PLATEAU (FINAL)', 'screen-final', runHall]
  ];
  entries.forEach(([label, id, fn]) => {
    const b = document.createElement('button');
    b.className = 'menu-btn'; b.textContent = label;
    b.style.fontSize = '10px'; b.style.padding = '6px 10px';
    b.addEventListener('click', () => { pixelFlash(); playSfx('click'); fn(); showScreen(id); });
    nav.appendChild(b);
  });

  document.getElementById('btn-quiz-restart').addEventListener('click', resetQuiz);
  document.getElementById('btn-music').addEventListener('click', toggleMusic);
  document.getElementById('btn-sfx').addEventListener('click', toggleSfx);
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // keep everything functional, just without motion
  }
}

/* ---------- Reset game option (exposed via logo long-press + console) ---------- */
window.__pkmnReset = resetProgress;

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  bindButtons();
  setupFinal();
  setupEasterEggs();
  spawnHearts('opening-hearts', 6);
  buildMap(); buildDex(); buildTrainers(); buildBadges(); setupWhos(); resetQuiz(); runHall();

  // Music starts only after first user interaction (autoplay policy)
  const firstPlay = () => {
    if (!state.musicOn) { state.musicOn = true; bgm.volume = 0.5; bgm.play().catch(()=>{}); }
    document.body.removeEventListener('click', firstPlay);
  };
  document.body.addEventListener('click', firstPlay);
});
