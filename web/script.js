// skin default karakter ogik (sinkron dengan folder custom/)
const DEFAULT_SKIN = {
  bodyColor: '#4C97FF',
  eyeColor: '#38BDF8',
  arrowColor: '#EF4444',
  hat: 'antenna',
  face: 'smile'
};

let ogikSkin = { ...DEFAULT_SKIN, ...JSON.parse(localStorage.getItem('ogik_skin') || '{}') };

// generator svg robot ogik
function getRobotSvg(skin = ogikSkin) {
  let hatSvg = '';
  if (skin.hat === 'crown') {
    hatSvg = `<polygon points="34,30 37,17 44,24 50,15 56,24 63,17 66,30" fill="#FFD166" stroke="#1A202C" stroke-width="3" stroke-linejoin="round"/>`;
  } else if (skin.hat === 'horns') {
    hatSvg = `
      <polygon points="31,32 23,16 39,27" fill="#F97316" stroke="#1A202C" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="69,32 77,16 61,27" fill="#F97316" stroke="#1A202C" stroke-width="3" stroke-linejoin="round"/>`;
  } else if (skin.hat === 'cat') {
    hatSvg = `
      <polygon points="27,34 30,14 45,27" fill="${skin.bodyColor}" stroke="#1A202C" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="73,34 70,14 55,27" fill="${skin.bodyColor}" stroke="#1A202C" stroke-width="3.5" stroke-linejoin="round"/>`;
  } else {
    hatSvg = `<line x1="50" y1="22" x2="50" y2="30" stroke="#1A202C" stroke-width="4" stroke-linecap="round"/>`;
  }

  let faceSvg = '';
  if (skin.face === 'wink') {
    faceSvg = `
      <circle cx="40" cy="54" r="6" fill="${skin.eyeColor}"/>
      <circle cx="38" cy="52" r="2.2" fill="#FFFFFF"/>
      <path d="M 54 54 Q 60 49 66 54" fill="none" stroke="${skin.eyeColor}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 45 61 Q 50 65 55 61" fill="none" stroke="${skin.eyeColor}" stroke-width="2.5" stroke-linecap="round"/>`;
  } else if (skin.face === 'focus') {
    faceSvg = `
      <rect x="33" y="51" width="14" height="6" rx="3" fill="${skin.eyeColor}"/>
      <rect x="53" y="51" width="14" height="6" rx="3" fill="${skin.eyeColor}"/>
      <line x1="44" y1="62" x2="56" y2="62" stroke="${skin.eyeColor}" stroke-width="2.5" stroke-linecap="round"/>`;
  } else if (skin.face === 'cool') {
    faceSvg = `
      <polygon points="31,49 48,49 45,59 33,59" fill="${skin.eyeColor}"/>
      <polygon points="52,49 69,49 67,59 55,59" fill="${skin.eyeColor}"/>
      <line x1="48" y1="53" x2="52" y2="53" stroke="${skin.eyeColor}" stroke-width="3"/>
      <path d="M 46 62 Q 52 65 57 60" fill="none" stroke="${skin.eyeColor}" stroke-width="2.5" stroke-linecap="round"/>`;
  } else {
    faceSvg = `
      <circle cx="40" cy="54" r="6" fill="${skin.eyeColor}"/>
      <circle cx="38" cy="52" r="2.2" fill="#FFFFFF"/>
      <circle cx="60" cy="54" r="6" fill="${skin.eyeColor}"/>
      <circle cx="58" cy="52" r="2.2" fill="#FFFFFF"/>
      <ellipse cx="33" cy="61" rx="3" ry="1.8" fill="#FB7185" opacity="0.75"/>
      <ellipse cx="67" cy="61" rx="3" ry="1.8" fill="#FB7185" opacity="0.75"/>
      <path d="M 45 61 Q 50 65 55 61" fill="none" stroke="${skin.eyeColor}" stroke-width="2.5" stroke-linecap="round"/>`;
  }

  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <polygon points="50,2 62,16 54,16 54,22 46,22 46,16 38,16" fill="${skin.arrowColor}" stroke="#1A202C" stroke-width="3" stroke-linejoin="round"/>
    ${hatSvg}
    <rect x="10" y="45" width="12" height="24" rx="6" fill="#E2E8F0" stroke="#1A202C" stroke-width="4"/>
    <rect x="78" y="45" width="12" height="24" rx="6" fill="#E2E8F0" stroke="#1A202C" stroke-width="4"/>
    <rect x="19" y="29" width="62" height="56" rx="20" fill="${skin.bodyColor}" stroke="#1A202C" stroke-width="4.5"/>
    <path d="M 32 33 H 68" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.4"/>
    <rect x="27" y="41" width="46" height="29" rx="11" fill="#1A202C"/>
    <rect x="30" y="44" width="40" height="23" rx="8" fill="#0F172A"/>
    ${faceSvg}
  </svg>`;
}

const ICONS = {
  forward: `<svg viewBox="0 0 100 100" fill="none" stroke="#FFFBE6" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
    <line x1="50" y1="82" x2="50" y2="22"/>
    <polyline points="26,44 50,20 74,44"/>
  </svg>`,
  turnLeft: `<svg viewBox="0 0 100 100" fill="none" stroke="#FFFBE6" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="68" cy="76" r="8" fill="#F2AE3D" stroke="none"/>
    <path d="M 68 68 L 68 46 Q 68 30 52 30 L 26 30"/>
    <polyline points="42,16 24,30 42,44"/>
  </svg>`,
  turnRight: `<svg viewBox="0 0 100 100" fill="none" stroke="#FFFBE6" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="32" cy="76" r="8" fill="#F2AE3D" stroke="none"/>
    <path d="M 32 68 L 32 46 Q 32 30 48 30 L 74 30"/>
    <polyline points="58,16 76,30 58,44"/>
  </svg>`,
  funcRute: `<svg viewBox="0 0 100 100">
    <rect x="10" y="18" width="80" height="64" rx="14" fill="rgba(255,255,255,0.22)" stroke="#FFFBE6" stroke-width="7"/>
    <text x="50" y="59" text-anchor="middle" fill="#FFFBE6" font-family="'Rubik', sans-serif" font-weight="800" font-size="24">RUTE</text>
  </svg>`,
  repeat: `<svg viewBox="0 0 100 100" fill="none" stroke="#351E1E" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 76 42 A 28 28 0 1 0 70 68"/>
    <polyline points="76,20 76,42 54,42"/>
  </svg>`,
  wall: `<svg viewBox="0 0 100 100">
    <rect x="8" y="8" width="84" height="84" rx="8" fill="#B33D1B" stroke="#351E1E" stroke-width="5"/>
    <line x1="8" y1="36" x2="92" y2="36" stroke="#351E1E" stroke-width="4"/>
    <line x1="8" y1="64" x2="92" y2="64" stroke="#351E1E" stroke-width="4"/>
    <line x1="50" y1="8" x2="50" y2="36" stroke="#351E1E" stroke-width="4"/>
  </svg>`,
  star: `<svg viewBox="0 0 100 100">
    <polygon points="50,8 62,35 92,38 69,58 76,88 50,72 24,88 31,58 8,38 38,35" fill="#F2AE3D" stroke="#874009" stroke-width="5" stroke-linejoin="round"/>
  </svg>`,
  finish: `<svg viewBox="0 0 100 100">
    <line x1="26" y1="15" x2="26" y2="88" stroke="#351E1E" stroke-width="7" stroke-linecap="round"/>
    <path d="M 26 18 L 80 32 L 26 48 Z" fill="#26564E" stroke="#351E1E" stroke-width="4" stroke-linejoin="round"/>
  </svg>`,
  portal: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="39" fill="#351E1E" stroke="#2E9696" stroke-width="8"/>
    <circle cx="50" cy="50" r="24" fill="none" stroke="#F7F1C6" stroke-width="4" stroke-dasharray="14 8"/>
    <circle cx="50" cy="50" r="11" fill="#2E9696"/>
  </svg>`,
  checkpointOff: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="34" fill="#F6DFD2" stroke="#CF6834" stroke-width="7" stroke-dasharray="12 6"/>
    <circle cx="50" cy="50" r="16" fill="#CF6834"/>
  </svg>`,
  checkpointOn: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="34" fill="#D1EAE4" stroke="#26564E" stroke-width="7"/>
    <polyline points="32,51 45,64 70,38" fill="none" stroke="#26564E" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
};

const CARD_TYPES = [
  { id: 'FWD', color: 'blue', label: 'MAJU 1', icon: ICONS.forward },
  { id: 'LEFT', color: 'blue', label: 'BELOK KIRI', icon: ICONS.turnLeft },
  { id: 'RIGHT', color: 'blue', label: 'BELOK KANAN', icon: ICONS.turnRight },
  { id: 'RUTE', color: 'purple', label: 'JALANKAN RUTE', icon: ICONS.funcRute },
  { id: 'LOOP2', color: 'orange', label: 'ULANGI 2x', icon: ICONS.repeat },
  { id: 'LOOP3', color: 'orange', label: 'ULANGI 3x', icon: ICONS.repeat },
  { id: 'LOOP4', color: 'orange', label: 'ULANGI 4x', icon: ICONS.repeat },
  { id: 'END_LOOP', color: 'orange', label: 'AKHIR ULANGI', icon: ICONS.repeat }
];

const COLS = ['A', 'B', 'C', 'D', 'E', 'F'];

function parseCoord(str) {
  return { col: COLS.indexOf(str[0]), row: parseInt(str[1], 10) - 1 };
}

function toCoord(col, row) {
  return `${COLS[col]}${row + 1}`;
}

function createRng(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function generate100Missions() {
  const tierConfig = [
    { tier: 1, stars: '★☆☆☆', tierName: 'MUDAH', steps: 6, starCount: 1, wallCount: 0, hasPortal: false, hasCheck: false },
    { tier: 2, stars: '★★☆☆', tierName: 'SEDANG', steps: 9, starCount: 2, wallCount: 5, hasPortal: false, hasCheck: false },
    { tier: 3, stars: '★★★☆', tierName: 'SULIT', steps: 11, starCount: 2, wallCount: 6, hasPortal: true, hasCheck: false },
    { tier: 4, stars: '★★★★', tierName: 'MASTER', steps: 13, starCount: 3, wallCount: 7, hasPortal: true, hasCheck: true }
  ];

  const list = [];
  for (let i = 1; i <= 100; i++) {
    const tierIdx = Math.floor((i - 1) / 25);
    const cfg = tierConfig[tierIdx];
    const rng = createRng(202600 + i * 7919);

    const startCol = Math.floor(rng() * 6);
    const startRow = Math.floor(rng() * 6);
    const startDir = Math.floor(rng() * 4);
    const start = toCoord(startCol, startRow);

    const path = [start];
    const visited = new Set([start]);
    let curCol = startCol;
    let curRow = startRow;
    const dirs = [{ dc: 0, dr: 1 }, { dc: 1, dr: 0 }, { dc: 0, dr: -1 }, { dc: -1, dr: 0 }];

    let attempts = 0;
    while (path.length < cfg.steps && attempts < 90) {
      attempts++;
      const d = dirs[Math.floor(rng() * 4)];
      const nc = curCol + d.dc;
      const nr = curRow + d.dr;
      if (nc < 0 || nc > 5 || nr < 0 || nr > 5) continue;
      const cStr = toCoord(nc, nr);
      if (visited.has(cStr) && rng() < 0.78) continue;
      curCol = nc;
      curRow = nr;
      path.push(cStr);
      visited.add(cStr);
    }

    const finish = path[path.length - 1] !== start ? path[path.length - 1] : toCoord((startCol + 1) % 6, startRow);
    const innerUnique = [...new Set(path.slice(1, -1))].filter(c => c !== start && c !== finish);

    const starPos = [];
    for (let s = 0; s < cfg.starCount && innerUnique.length > 0; s++) {
      starPos.push(innerUnique.splice(Math.floor(rng() * innerUnique.length), 1)[0]);
    }
    if (starPos.length === 0) {
      const fallback = toCoord((startCol + 2) % 6, startRow);
      if (fallback !== start && fallback !== finish) starPos.push(fallback);
    }

    const checkpoints = [];
    if (cfg.hasCheck && innerUnique.length > 0) {
      checkpoints.push(innerUnique.splice(Math.floor(rng() * innerUnique.length), 1)[0]);
    }

    const portals = [];
    if (cfg.hasPortal && innerUnique.length >= 2) {
      portals.push(
        innerUnique.splice(Math.floor(rng() * innerUnique.length), 1)[0],
        innerUnique.splice(Math.floor(rng() * innerUnique.length), 1)[0]
      );
    }

    const walls = [];
    const safeSet = new Set([...path, start, finish, ...starPos, ...checkpoints, ...portals]);
    if (cfg.wallCount > 0) {
      const adjacentSet = new Set();
      path.forEach(coord => {
        const { col, row } = parseCoord(coord);
        dirs.forEach(d => {
          const nc = col + d.dc;
          const nr = row + d.dr;
          if (nc >= 0 && nc <= 5 && nr >= 0 && nr <= 5) {
            const adj = toCoord(nc, nr);
            if (!safeSet.has(adj)) adjacentSet.add(adj);
          }
        });
      });
      const wallCandidates = [...adjacentSet];
      for (let w = 0; w < cfg.wallCount && wallCandidates.length > 0; w++) {
        walls.push(wallCandidates.splice(Math.floor(rng() * wallCandidates.length), 1)[0]);
      }
    }

    list.push({
      id: i,
      num: `MISI ${String(i).padStart(2, '0')}`,
      tier: cfg.tier,
      tierName: cfg.tierName,
      stars: cfg.stars,
      start,
      dir: startDir,
      finish,
      starPos,
      walls,
      portals,
      checkpoints
    });
  }
  return list;
}

const MISSIONS = generate100Missions();

// state aplikasi
let activeFilterTier = 'all';
let currentMission = MISSIONS[0];
let activeTab = 'main';
let mainProgram = [];
let ruteProgram = [];
let isRunning = false;
let dragData = null;
let completedLevels = new Set(JSON.parse(localStorage.getItem('ogik_done_100') || '[]'));

let robotPos = { col: 0, row: 0, dir: 0 };
let collectedStars = new Set();
let visitedCheckpoints = new Set();

// elemen dom
const appHeader = document.getElementById('app-header');
const titleScreen = document.getElementById('title-screen');
const titleMascot = document.getElementById('title-mascot');
const btnStartPlay = document.getElementById('btn-start-play');
const btnOpenLevels = document.getElementById('btn-open-levels');
const btnMenu = document.getElementById('btn-menu');

const levelScreen = document.getElementById('level-screen');
const gameScreen = document.getElementById('game-screen');
const levelGrid = document.getElementById('level-grid');
const filterBar = document.getElementById('filter-bar');
const missionTitleEl = document.getElementById('mission-title');
const missionTierLabelEl = document.getElementById('mission-tier-label');
const starCountEl = document.getElementById('star-count');
const checkProgressEl = document.getElementById('check-progress');
const checkCountEl = document.getElementById('check-count');
const boardGrid = document.getElementById('board-grid');
const statusBanner = document.getElementById('status-banner');
const mainSlotsEl = document.getElementById('main-slots');
const ruteSlotsEl = document.getElementById('rute-slots');
const cardPaletteEl = document.getElementById('card-palette');
const tabMainBtn = document.getElementById('tab-main');
const tabRuteBtn = document.getElementById('tab-rute');
const mainSlotsWrap = document.getElementById('main-slots-wrap');
const ruteSlotsWrap = document.getElementById('rute-slots-wrap');
const btnRun = document.getElementById('btn-run');
const btnReset = document.getElementById('btn-reset');
const btnClear = document.getElementById('btn-clear');
const winModal = document.getElementById('win-modal');
const btnReplay = document.getElementById('btn-replay');
const btnNext = document.getElementById('btn-next');

// cek apakah level sudah terbuka
function isLevelUnlocked(id) {
  return id === 1 || completedLevels.has(id - 1);
}

// cari level pertama yang belum selesai untuk tombol mulai
function getNextUnfinishedMission() {
  return MISSIONS.find(m => !completedLevels.has(m.id)) || MISSIONS[0];
}

// navigasi layar
function showTitleScreen() {
  if (isRunning) return;
  ogikSkin = { ...DEFAULT_SKIN, ...JSON.parse(localStorage.getItem('ogik_skin') || '{}') };
  if (titleMascot) titleMascot.innerHTML = getRobotSvg(ogikSkin);

  appHeader.classList.add('hidden');
  levelScreen.classList.add('hidden');
  gameScreen.classList.add('hidden');
  winModal.classList.add('hidden');
  titleScreen.classList.remove('hidden');
}

function showLevelScreen() {
  if (isRunning) return;
  titleScreen.classList.add('hidden');
  gameScreen.classList.add('hidden');
  winModal.classList.add('hidden');
  appHeader.classList.remove('hidden');
  levelScreen.classList.remove('hidden');
  renderLevelGrid();
}

function openLevel(missionObj) {
  if (!isLevelUnlocked(missionObj.id)) return;
  currentMission = missionObj;
  ogikSkin = { ...DEFAULT_SKIN, ...JSON.parse(localStorage.getItem('ogik_skin') || '{}') };
  mainProgram = [];
  ruteProgram = [];
  titleScreen.classList.add('hidden');
  levelScreen.classList.add('hidden');
  appHeader.classList.remove('hidden');
  gameScreen.classList.remove('hidden');
  resetRobot();
}

// render daftar level dengan sistem kunci
function renderLevelGrid() {
  const filtered = activeFilterTier === 'all'
    ? MISSIONS
    : MISSIONS.filter(m => m.tier === parseInt(activeFilterTier, 10));

  levelGrid.innerHTML = filtered.map(m => {
    const done = completedLevels.has(m.id);
    const unlocked = isLevelUnlocked(m.id);
    const cardCls = done ? 'completed' : (!unlocked ? 'locked' : '');
    let badge = '';
    if (done) badge = '<span class="level-status">✓ SELESAI</span>';
    else if (!unlocked) badge = '<span class="level-status lock">🔒 KUNCI</span>';

    return `
      <button class="level-card ${cardCls}" data-id="${m.id}" ${unlocked ? '' : 'disabled'}>
        <div class="level-top">
          <span class="level-num">${m.num}</span>
          <span class="level-stars">${m.stars}</span>
        </div>
        <div class="level-footer">
          <span class="level-tier">${m.tierName}</span>
          ${badge}
        </div>
      </button>
    `;
  }).join('');

  levelGrid.querySelectorAll('.level-card:not(:disabled)').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id, 10);
      const found = MISSIONS.find(m => m.id === id);
      if (found) openLevel(found);
    });
  });
}

function addCard(cardId) {
  if (isRunning) return;
  if (activeTab === 'main') {
    if (mainProgram.length >= 8) {
      setStatus('Program Utama penuh (8 slot)!', 'error');
      return;
    }
    mainProgram.push(cardId);
  } else {
    if (ruteProgram.length >= 3) {
      setStatus('Kotak RUTE penuh (3 slot)!', 'error');
      return;
    }
    ruteProgram.push(cardId);
  }
  renderSlots();
}

function initPalette() {
  cardPaletteEl.innerHTML = CARD_TYPES.map(card => `
    <button class="palette-card ${card.color}" data-id="${card.id}" draggable="true">
      ${card.icon}
      <span>${card.label}</span>
    </button>
  `).join('');

  cardPaletteEl.querySelectorAll('.palette-card').forEach(btn => {
    btn.addEventListener('click', () => addCard(btn.dataset.id));
    btn.addEventListener('dragstart', (e) => {
      if (isRunning) return e.preventDefault();
      dragData = { source: 'palette', cardId: btn.dataset.id };
      btn.classList.add('dragging');
      e.dataTransfer.setData('text/plain', btn.dataset.id);
    });
    btn.addEventListener('dragend', () => {
      btn.classList.remove('dragging');
      dragData = null;
    });
  });
}

function bindSlotDropEvents(el, targetType, targetIdx) {
  el.addEventListener('dragover', (e) => {
    if (isRunning || !dragData) return;
    e.preventDefault();
    el.classList.add('drag-over');
  });
  el.addEventListener('dragleave', () => el.classList.remove('drag-over'));
  el.addEventListener('drop', (e) => {
    e.preventDefault();
    el.classList.remove('drag-over');
    if (isRunning || !dragData) return;

    const targetArr = targetType === 'main' ? mainProgram : ruteProgram;
    const maxLen = targetType === 'main' ? 8 : 3;

    if (dragData.source === 'palette') {
      if (targetIdx < targetArr.length) targetArr[targetIdx] = dragData.cardId;
      else if (targetArr.length < maxLen) targetArr.push(dragData.cardId);
    } else if (dragData.source === 'slot' && dragData.type === targetType) {
      const srcIdx = dragData.idx;
      if (targetIdx < targetArr.length) {
        const temp = targetArr[srcIdx];
        targetArr[srcIdx] = targetArr[targetIdx];
        targetArr[targetIdx] = temp;
      } else {
        const [moved] = targetArr.splice(srcIdx, 1);
        targetArr.push(moved);
      }
    }
    dragData = null;
    renderSlots();
  });
}

function renderSlots(highlightIdx = -1, highlightType = 'main') {
  mainSlotsEl.innerHTML = Array.from({ length: 8 }, (_, i) => {
    const id = mainProgram[i];
    if (!id) return `<div class="code-slot" data-type="main" data-idx="${i}"><span class="slot-num">${i + 1}</span><span>KOSONG</span></div>`;
    const card = CARD_TYPES.find(c => c.id === id);
    const activeCls = (highlightType === 'main' && highlightIdx === i) ? 'running' : '';
    return `<div class="code-slot filled ${card.color} ${activeCls}" data-type="main" data-idx="${i}" draggable="true">
      <span class="slot-num">${i + 1}</span><span class="slot-remove">✕</span>${card.icon}<span>${card.label}</span>
    </div>`;
  }).join('');

  ruteSlotsEl.innerHTML = Array.from({ length: 3 }, (_, i) => {
    const id = ruteProgram[i];
    if (!id) return `<div class="code-slot" data-type="rute" data-idx="${i}"><span class="slot-num">${i + 1}</span><span>RUTE ${i + 1}</span></div>`;
    const card = CARD_TYPES.find(c => c.id === id);
    const activeCls = (highlightType === 'rute' && highlightIdx === i) ? 'running' : '';
    return `<div class="code-slot filled ${card.color} ${activeCls}" data-type="rute" data-idx="${i}" draggable="true">
      <span class="slot-num">${i + 1}</span><span class="slot-remove">✕</span>${card.icon}<span>${card.label}</span>
    </div>`;
  }).join('');

  document.querySelectorAll('.code-slot').forEach(el => {
    const type = el.dataset.type;
    const idx = parseInt(el.dataset.idx, 10);
    bindSlotDropEvents(el, type, idx);

    if (el.classList.contains('filled')) {
      el.addEventListener('dragstart', (e) => {
        if (isRunning) return e.preventDefault();
        dragData = { source: 'slot', type, idx };
        el.classList.add('dragging');
        e.dataTransfer.setData('text/plain', `${type}:${idx}`);
      });
      el.addEventListener('dragend', () => {
        el.classList.remove('dragging');
        dragData = null;
      });
      el.addEventListener('click', () => {
        if (isRunning) return;
        if (type === 'main') mainProgram.splice(idx, 1);
        else ruteProgram.splice(idx, 1);
        renderSlots();
      });
    }
  });
}

function renderBoard() {
  const m = currentMission;
  const portals = m.portals || [];
  const checkpoints = m.checkpoints || [];
  let html = '';

  for (let r = 5; r >= 0; r--) {
    html += `<div class="coord">${r + 1}</div>`;
    for (let c = 0; c < 6; c++) {
      const coord = toCoord(c, r);
      const isAlt = (r + c) % 2 === 1;
      let inner = '';

      if (m.walls.includes(coord)) inner += ICONS.wall;
      else if (coord === m.finish) inner += ICONS.finish;
      else if (portals.includes(coord)) inner += ICONS.portal;
      else if (checkpoints.includes(coord)) inner += visitedCheckpoints.has(coord) ? ICONS.checkpointOn : ICONS.checkpointOff;
      else if (m.starPos.includes(coord) && !collectedStars.has(coord)) inner += ICONS.star;

      if (robotPos.col === c && robotPos.row === r) {
        inner += `<div class="robot-sprite" style="transform: rotate(${robotPos.dir * 90}deg);">${getRobotSvg(ogikSkin)}</div>`;
      }
      html += `<div class="tile ${isAlt ? 'alt' : ''}">${inner}</div>`;
    }
  }

  html += `<div></div>` + COLS.map(c => `<div class="coord">${c}</div>`).join('');
  boardGrid.innerHTML = html;
  starCountEl.textContent = `${collectedStars.size}/${m.starPos.length}`;

  if (checkpoints.length > 0) {
    checkProgressEl.classList.remove('hidden');
    checkCountEl.textContent = `${visitedCheckpoints.size}/${checkpoints.length}`;
  } else {
    checkProgressEl.classList.add('hidden');
  }
}

function setStatus(msg, type = '') {
  statusBanner.innerHTML = msg;
  statusBanner.className = 'status-banner' + (type ? ` ${type}` : '');
}

function resetRobot() {
  const m = currentMission;
  const start = parseCoord(m.start);
  robotPos = { col: start.col, row: start.row, dir: m.dir };
  collectedStars.clear();
  visitedCheckpoints.clear();
  isRunning = false;
  btnRun.disabled = false;
  missionTitleEl.textContent = m.num;
  missionTierLabelEl.textContent = m.tierName;
  renderBoard();
  renderSlots();
  setStatus('Susun kartu kode lalu tekan <strong>JALANKAN!</strong>');
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function executeSequence(program, slotType) {
  const loopCounts = { LOOP2: 2, LOOP3: 3, LOOP4: 4 };
  const loopStack = [];
  let i = 0;

  while (i < program.length) {
    const cmd = program[i];
    if (loopCounts[cmd]) {
      let depth = 1;
      let endIdx = -1;
      for (let j = i + 1; j < program.length; j++) {
        if (loopCounts[program[j]]) depth++;
        else if (program[j] === 'END_LOOP') {
          depth--;
          if (depth === 0) { endIdx = j; break; }
        }
      }
      if (endIdx === -1) {
        setStatus(`Kartu <strong>${cmd.replace('LOOP', 'ULANGI ')}x</strong> belum ditutup dengan <strong>AKHIR ULANGI</strong>!`, 'error');
        return false;
      }
      renderSlots(i, slotType);
      await delay(320);
      loopStack.push({ startIdx: i, endIdx, remaining: loopCounts[cmd] });
      i++;
      continue;
    }

    if (cmd === 'END_LOOP') {
      if (loopStack.length === 0) {
        setStatus('Ada kartu <strong>AKHIR ULANGI</strong> tanpa pasangan <strong>ULANGI</strong>!', 'error');
        return false;
      }
      const currentLoop = loopStack[loopStack.length - 1];
      currentLoop.remaining--;
      if (currentLoop.remaining > 0) {
        i = currentLoop.startIdx + 1;
      } else {
        renderSlots(-1, slotType);
        await delay(90);
        renderSlots(i, slotType);
        await delay(320);
        loopStack.pop();
        i++;
      }
      continue;
    }

    renderSlots(-1, slotType);
    await delay(100);
    const ok = await executeCommand(cmd, i, slotType);
    if (!ok) return false;
    i++;
  }
  return true;
}

async function executeCommand(cmd, slotIdx, slotType) {
  const m = currentMission;
  const portals = m.portals || [];
  const checkpoints = m.checkpoints || [];
  renderSlots(slotIdx, slotType);

  const deltas = [{ dc: 0, dr: 1 }, { dc: 1, dr: 0 }, { dc: 0, dr: -1 }, { dc: -1, dr: 0 }];

  if (cmd === 'LEFT') {
    robotPos.dir = (robotPos.dir + 3) % 4;
    renderBoard();
    await delay(420);
    return true;
  }
  if (cmd === 'RIGHT') {
    robotPos.dir = (robotPos.dir + 1) % 4;
    renderBoard();
    await delay(420);
    return true;
  }
  if (cmd === 'FWD') {
    const nextCol = robotPos.col + deltas[robotPos.dir].dc;
    const nextRow = robotPos.row + deltas[robotPos.dir].dr;

    if (nextCol < 0 || nextCol > 5 || nextRow < 0 || nextRow > 5) {
      setStatus('Oops! OGIK keluar dari papan. Coba <strong>Debug</strong> kartumu!', 'error');
      return false;
    }
    const nextCoord = toCoord(nextCol, nextRow);
    if (m.walls.includes(nextCoord)) {
      setStatus('Oops! OGIK menabrak tembok. Coba <strong>Debug</strong> kartumu!', 'error');
      return false;
    }

    robotPos.col = nextCol;
    robotPos.row = nextRow;
    if (m.starPos.includes(nextCoord)) collectedStars.add(nextCoord);
    if (checkpoints.includes(nextCoord)) visitedCheckpoints.add(nextCoord);

    renderBoard();
    await delay(400);

    if (portals.length === 2 && portals.includes(nextCoord)) {
      const targetCoord = portals[0] === nextCoord ? portals[1] : portals[0];
      const targetPos = parseCoord(targetCoord);
      robotPos.col = targetPos.col;
      robotPos.row = targetPos.row;
      renderBoard();
      await delay(280);
    }
    return true;
  }
  if (cmd === 'RUTE') {
    if (ruteProgram.length === 0) {
      setStatus('Kotak <strong>RUTE</strong> masih kosong!', 'error');
      return false;
    }
    return await executeSequence(ruteProgram, 'rute');
  }
  return true;
}

async function runProgram() {
  if (isRunning) return;
  if (mainProgram.length === 0) {
    setStatus('Tambahkan minimal 1 kartu kode dulu!', 'error');
    return;
  }

  resetRobot();
  isRunning = true;
  btnRun.disabled = true;
  setStatus('Menjalankan program...');

  const ok = await executeSequence(mainProgram, 'main');
  if (!ok) {
    isRunning = false;
    btnRun.disabled = false;
    return;
  }

  renderSlots();
  const m = currentMission;
  const checkpoints = m.checkpoints || [];
  const currentCoord = toCoord(robotPos.col, robotPos.row);
  const allStars = collectedStars.size === m.starPos.length;
  const allChecks = visitedCheckpoints.size === checkpoints.length;

  if (currentCoord === m.finish && allStars && allChecks) {
    completedLevels.add(m.id);
    localStorage.setItem('ogik_done_100', JSON.stringify([...completedLevels]));
    setStatus('Misi Berhasil! Level berikutnya telah terbuka!', 'success');
    winModal.classList.remove('hidden');
    btnNext.style.display = (m.id < MISSIONS.length) ? 'inline-block' : 'none';
  } else if (currentCoord !== m.finish) {
    setStatus(`OGIK berhenti di ${currentCoord}, belum sampai di Finish (${m.finish}).`, 'error');
  } else if (!allStars) {
    setStatus('Sudah di Finish, tapi masih ada Bintang yang belum diambil!', 'error');
  } else {
    setStatus('Sudah di Finish, tapi masih ada Checkpoint wajib yang belum diinjak!', 'error');
  }

  isRunning = false;
  btnRun.disabled = false;
}

// event listener
btnStartPlay.addEventListener('click', () => openLevel(getNextUnfinishedMission()));
btnOpenLevels.addEventListener('click', showLevelScreen);
btnMenu.addEventListener('click', showTitleScreen);

filterBar.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilterTier = btn.dataset.tier;
    renderLevelGrid();
  });
});

tabMainBtn.addEventListener('click', () => {
  activeTab = 'main';
  tabMainBtn.classList.add('active');
  tabRuteBtn.classList.remove('active');
  mainSlotsWrap.classList.remove('hidden');
  ruteSlotsWrap.classList.add('hidden');
});

tabRuteBtn.addEventListener('click', () => {
  activeTab = 'rute';
  tabRuteBtn.classList.add('active');
  tabMainBtn.classList.remove('active');
  ruteSlotsWrap.classList.remove('hidden');
  mainSlotsWrap.classList.add('hidden');
});

btnRun.addEventListener('click', runProgram);
btnReset.addEventListener('click', resetRobot);
btnClear.addEventListener('click', () => {
  if (isRunning) return;
  mainProgram = [];
  ruteProgram = [];
  resetRobot();
});

btnReplay.addEventListener('click', () => {
  winModal.classList.add('hidden');
  resetRobot();
});

btnNext.addEventListener('click', () => {
  winModal.classList.add('hidden');
  if (currentMission.id < MISSIONS.length && isLevelUnlocked(currentMission.id + 1)) {
    const next = MISSIONS.find(m => m.id === currentMission.id + 1);
    if (next) openLevel(next);
  } else {
    showLevelScreen();
  }
});

// inisialisasi aplikasi dari layar menu utama
initPalette();
showTitleScreen();