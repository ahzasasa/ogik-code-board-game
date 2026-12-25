// ikon
const ICONS = {
  forward: `<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
    <line x1="50" y1="82" x2="50" y2="22"/>
    <polyline points="26,44 50,20 74,44"/>
  </svg>`,

  turnLeft: `<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="68" cy="76" r="8" fill="#FFD166" stroke="none"/>
    <path d="M 68 68 L 68 46 Q 68 30 52 30 L 26 30"/>
    <polyline points="42,16 24,30 42,44"/>
  </svg>`,

  turnRight: `<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="32" cy="76" r="8" fill="#FFD166" stroke="none"/>
    <path d="M 32 68 L 32 46 Q 32 30 48 30 L 74 30"/>
    <polyline points="58,16 76,30 58,44"/>
  </svg>`,

  ifWall: `<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
    <rect x="18" y="16" width="64" height="26" rx="4" fill="rgba(255,255,255,0.25)"/>
    <line x1="50" y1="16" x2="50" y2="42"/>
    <path d="M 32 82 L 32 66 Q 32 56 44 56 L 72 56"/>
    <polyline points="60,46 74,56 60,66"/>
  </svg>`,

  funcRute: `<svg viewBox="0 0 100 100">
    <rect x="10" y="18" width="80" height="64" rx="14" fill="rgba(255,255,255,0.22)" stroke="white" stroke-width="7"/>
    <text x="50" y="59" text-anchor="middle" fill="white" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="24">RUTE</text>
  </svg>`,

  repeat: `<svg viewBox="0 0 100 100" fill="none" stroke="#1A202C" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 76 42 A 28 28 0 1 0 70 68"/>
    <polyline points="76,20 76,42 54,42"/>
  </svg>`,

  robot: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <polygon points="50,3 63,18 55,18 55,23 45,23 45,18 37,18" fill="#EF4444" stroke="#1A202C" stroke-width="3" stroke-linejoin="round"/>
    <line x1="50" y1="23" x2="50" y2="30" stroke="#1A202C" stroke-width="4" stroke-linecap="round"/>
    <rect x="10" y="45" width="12" height="24" rx="6" fill="#E2E8F0" stroke="#1A202C" stroke-width="4"/>
    <rect x="78" y="45" width="12" height="24" rx="6" fill="#E2E8F0" stroke="#1A202C" stroke-width="4"/>
    <rect x="19" y="29" width="62" height="56" rx="20" fill="#4C97FF" stroke="#1A202C" stroke-width="4.5"/>
    <path d="M 32 33 H 68" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
    <rect x="27" y="41" width="46" height="29" rx="11" fill="#1A202C"/>
    <rect x="30" y="44" width="40" height="23" rx="8" fill="#0F172A"/>
    <circle cx="40" cy="54" r="6" fill="#38BDF8"/>
    <circle cx="38" cy="52" r="2.2" fill="#FFFFFF"/>
    <circle cx="60" cy="54" r="6" fill="#38BDF8"/>
    <circle cx="58" cy="52" r="2.2" fill="#FFFFFF"/>
    <ellipse cx="33" cy="61" rx="3" ry="1.8" fill="#FB7185" opacity="0.75"/>
    <ellipse cx="67" cy="61" rx="3" ry="1.8" fill="#FB7185" opacity="0.75"/>
    <path d="M 45 61 Q 50 65 55 61" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  wall: `<svg viewBox="0 0 100 100">
    <rect x="8" y="8" width="84" height="84" rx="8" fill="#A0AEC0" stroke="#1A202C" stroke-width="5"/>
    <line x1="8" y1="36" x2="92" y2="36" stroke="#1A202C" stroke-width="4"/>
    <line x1="8" y1="64" x2="92" y2="64" stroke="#1A202C" stroke-width="4"/>
    <line x1="50" y1="8" x2="50" y2="36" stroke="#1A202C" stroke-width="4"/>
    <line x1="30" y1="36" x2="30" y2="64" stroke="#1A202C" stroke-width="4"/>
    <line x1="70" y1="36" x2="70" y2="64" stroke="#1A202C" stroke-width="4"/>
  </svg>`,

  star: `<svg viewBox="0 0 100 100">
    <polygon points="50,8 62,35 92,38 69,58 76,88 50,72 24,88 31,58 8,38 38,35" fill="#FFD166" stroke="#B7791F" stroke-width="5" stroke-linejoin="round"/>
  </svg>`,

  finish: `<svg viewBox="0 0 100 100">
    <line x1="26" y1="15" x2="26" y2="88" stroke="#1A202C" stroke-width="7" stroke-linecap="round"/>
    <path d="M 26 18 L 80 32 L 26 48 Z" fill="#38A169" stroke="#1A202C" stroke-width="4" stroke-linejoin="round"/>
  </svg>`
};

// kartu instruksi
const CARD_TYPES = [
  { id: 'FWD', color: 'blue', label: 'MAJU 1', icon: ICONS.forward },
  { id: 'LEFT', color: 'blue', label: 'BELOK KIRI', icon: ICONS.turnLeft },
  { id: 'RIGHT', color: 'blue', label: 'BELOK KANAN', icon: ICONS.turnRight },
  { id: 'IF_WALL', color: 'green', label: 'JIKA TEMBOK', icon: ICONS.ifWall },
  { id: 'RUTE', color: 'purple', label: 'JALANKAN RUTE', icon: ICONS.funcRute },
  { id: 'LOOP2', color: 'orange', label: 'ULANGI 2x', icon: ICONS.repeat },
  { id: 'LOOP3', color: 'orange', label: 'ULANGI 3x', icon: ICONS.repeat },
  { id: 'LOOP4', color: 'orange', label: 'ULANGI 4x', icon: ICONS.repeat },
  { id: 'END_LOOP', color: 'orange', label: 'AKHIR ULANGI', icon: ICONS.repeat }
];

// 20 misi
const MISSIONS = [
  { num: 'MISI 01', stars: '★☆☆', title: 'Langkah Pertama', max: 'MAKS: 5 KARTU', start: 'A1', dir: 0, finish: 'C3', starPos: ['A3'], walls: ['B2', 'B4'] },
  { num: 'MISI 02', stars: '★☆☆', title: 'Belokan Tajam', max: 'MAKS: 6 KARTU', start: 'B1', dir: 0, finish: 'E3', starPos: ['B3'], walls: ['C2', 'C4', 'D4'] },
  { num: 'MISI 03', stars: '★☆☆', title: 'Dua Bintang', max: 'MAKS: 8 KARTU', start: 'B1', dir: 0, finish: 'D5', starPos: ['B3', 'D4'], walls: ['C2', 'B4', 'E3'] },
  { num: 'MISI 04', stars: '★☆☆', title: 'Memutar Tembok', max: 'MAKS: 9 KARTU', start: 'A2', dir: 1, finish: 'E2', starPos: ['C4'], walls: ['B2', 'C2', 'D2', 'C3'] },
  { num: 'MISI 05', stars: '★☆☆', title: 'Arah Terbalik', max: 'MAKS: 7 KARTU', start: 'E6', dir: 2, finish: 'B3', starPos: ['E4', 'C4'], walls: ['D5', 'D4', 'C3'] },
  { num: 'MISI 06', stars: '★★☆', title: 'Lorong Lurus', max: 'MAKS: 3 KARTU', start: 'A1', dir: 0, finish: 'A6', starPos: ['A3', 'A5'], walls: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'] },
  { num: 'MISI 07', stars: '★★☆', title: 'Tangga Efisiensi', max: 'MAKS: 5 KARTU', start: 'A1', dir: 0, finish: 'E5', starPos: ['B2', 'C3', 'D4'], walls: ['A3', 'B4', 'C5', 'C1', 'D2'] },
  { num: 'MISI 08', stars: '★★☆', title: 'Kotak Persegi', max: 'MAKS: 4 KARTU', start: 'B2', dir: 0, finish: 'B2', starPos: ['B5', 'E5', 'E2'], walls: ['C3', 'C4', 'D3', 'D4'] },
  { num: 'MISI 09', stars: '★★☆', title: 'Zig-Zag Cepat', max: 'MAKS: 6 KARTU', start: 'A3', dir: 1, finish: 'E3', starPos: ['B4', 'C3', 'D4'], walls: ['B2', 'C5', 'D2'] },
  { num: 'MISI 10', stars: '★★☆', title: 'Spiral Luar', max: 'MAKS: 5 KARTU', start: 'A1', dir: 0, finish: 'F1', starPos: ['A6', 'F6'], walls: ['B2', 'C2', 'D2', 'E2', 'B5', 'C5', 'D5', 'E5'] },
  { num: 'MISI 11', stars: '★★☆', title: 'Lompatan Berulang', max: 'MAKS: 5 KARTU', start: 'F1', dir: 3, finish: 'B5', starPos: ['E2', 'D3', 'C4'], walls: ['D1', 'C2', 'B3', 'E4', 'D5'] },
  { num: 'MISI 12', stars: '★★☆', title: 'Menara Kembar', max: 'MAKS: 6 KARTU', start: 'A1', dir: 0, finish: 'E1', starPos: ['A5', 'C5', 'E5'], walls: ['B1', 'B2', 'B3', 'B4', 'D1', 'D2', 'D3', 'D4'] },
  { num: 'MISI 13', stars: '★★★', title: 'Sensor Lorong', max: 'MAKS: 4 KARTU', start: 'A1', dir: 0, finish: 'F5', starPos: ['A5', 'E5'], walls: ['A6', 'B6', 'C6', 'D6', 'E6', 'F6', 'F4', 'D2', 'D3', 'D4'] },
  { num: 'MISI 14', stars: '★★★', title: 'Pemburu Bintang', max: 'MAKS: 4 KARTU', start: 'A4', dir: 1, finish: 'F4', starPos: ['B4', 'D4', 'E4'], walls: ['A3', 'B3', 'C3', 'D3', 'E3', 'F3', 'A5', 'B5', 'C5', 'D5', 'E5', 'F5'] },
  { num: 'MISI 15', stars: '★★★', title: 'Labirin Pantul', max: 'MAKS: 5 KARTU', start: 'B1', dir: 0, finish: 'E2', starPos: ['B5', 'E5'], walls: ['B6', 'F5', 'E1', 'C3', 'D3'] },
  { num: 'MISI 16', stars: '★★★', title: 'Pola L Berulang', max: '2 UTAMA + 3 RUTE', start: 'A1', dir: 1, finish: 'C3', starPos: ['B1', 'B2', 'C2'], walls: ['A3', 'B4', 'D1', 'E3'] },
  { num: 'MISI 17', stars: '★★★', title: 'Langkah Kembar', max: '3 UTAMA + 2 RUTE', start: 'A1', dir: 0, finish: 'A6', starPos: ['A3', 'A5'], walls: ['B2', 'B4', 'C3', 'D5'] },
  { num: 'MISI 18', stars: '★★★', title: 'Tangga Rute', max: '3 UTAMA + 3 RUTE', start: 'A1', dir: 0, finish: 'D4', starPos: ['A2', 'B2', 'B3', 'C3'], walls: ['A4', 'B5', 'C1', 'D2'] },
  { num: 'MISI 19', stars: '★★★', title: 'Sudut Lurus', max: '3 UTAMA + 3 RUTE', start: 'A1', dir: 1, finish: 'E5', starPos: ['C1', 'E1', 'E3'], walls: ['B2', 'D2', 'D4'] },
  { num: 'MISI 20', stars: '★★★', title: 'Master OGIK', max: '4 UTAMA + 3 RUTE', start: 'A1', dir: 0, finish: 'E5', starPos: ['A3', 'C3', 'C5'], walls: ['B2', 'B4', 'D2', 'D4'] }
];

// state game
let currentMissionIdx = 0;
let activeTab = 'main'; // 'main', 'rute'
let mainProgram = []; // maks 8
let ruteProgram = []; // maks 3
let isRunning = false;
let dragData = null; // {source: 'palette'|'slot', cardId, type, idx}
let completedLevels = new Set(JSON.parse(localStorage.getItem('ogik_done') || '[]'));

let robotPos = { col: 0, row: 0, dir: 0 };
let collectedStars = new Set();

const COLS = ['A', 'B', 'C', 'D', 'E', 'F'];

// konversi koordinat
function parseCoord(str) {
  return {
    col: COLS.indexOf(str[0]),
    row: parseInt(str[1], 10) - 1
  };
}

function toCoord(col, row) {
  return `${COLS[col]}${row + 1}`;
}

// elemen DOM
const homeScreen = document.getElementById('home-screen');
const gameScreen = document.getElementById('game-screen');
const levelGrid = document.getElementById('level-grid');
const btnHome = document.getElementById('btn-home');
const missionTitleEl = document.getElementById('mission-title');
const missionStarsEl = document.getElementById('mission-stars');
const missionLimitEl = document.getElementById('mission-limit');
const starCountEl = document.getElementById('star-count');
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

// render halaman awal
function renderLevelGrid() {
  levelGrid.innerHTML = MISSIONS.map((m, i) => {
    const done = completedLevels.has(i);
    return `
      <button class="level-card ${done ? 'completed' : ''}" data-idx="${i}">
        <div class="level-top">
          <span class="level-num">${m.num}</span>
          <span class="level-stars">${m.stars}</span>
        </div>
        <div class="level-name">${m.title}</div>
        <div class="level-limit">${m.max}</div>
        ${done ? '<span class="level-status">✓ SELESAI</span>' : ''}
      </button>
    `;
  }).join('');

  levelGrid.querySelectorAll('.level-card').forEach(btn => {
    btn.addEventListener('click', () => openLevel(parseInt(btn.dataset.idx, 10)));
  });
}

function openLevel(idx) {
  currentMissionIdx = idx;
  mainProgram = [];
  ruteProgram = [];
  homeScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  btnHome.classList.remove('hidden');
  missionStarsEl.classList.remove('hidden');
  resetRobot();
}

function showHomeScreen() {
  if (isRunning) return;
  gameScreen.classList.add('hidden');
  btnHome.classList.add('hidden');
  missionStarsEl.classList.add('hidden');
  winModal.classList.add('hidden');
  homeScreen.classList.remove('hidden');
  renderLevelGrid();
}

// tambah kartu ke slot aktif
function addCard(cardId) {
  if (isRunning) return;
  if (activeTab === 'main') {
    if (mainProgram.length >= 8) {
      setStatus('Program Utama penuh (maks 8 kartu)!', 'error');
      return;
    }
    mainProgram.push(cardId);
  } else {
    if (ruteProgram.length >= 3) {
      setStatus('Kotak RUTE penuh (maks 3 kartu)!', 'error');
      return;
    }
    ruteProgram.push(cardId);
  }
  renderSlots();
}

// render palet kartu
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

// drop down
function bindSlotDropEvents(el, targetType, targetIdx) {
  el.addEventListener('dragover', (e) => {
    if (isRunning || !dragData) return;
    e.preventDefault();
    el.classList.add('drag-over');
  });

  el.addEventListener('dragleave', () => {
    el.classList.remove('drag-over');
  });

  el.addEventListener('drop', (e) => {
    e.preventDefault();
    el.classList.remove('drag-over');
    if (isRunning || !dragData) return;

    const targetArr = targetType === 'main' ? mainProgram : ruteProgram;
    const maxLen = targetType === 'main' ? 8 : 3;

    if (dragData.source === 'palette') {
      if (targetIdx < targetArr.length) {
        targetArr[targetIdx] = dragData.cardId;
      } else if (targetArr.length < maxLen) {
        targetArr.push(dragData.cardId);
      }
    } else if (dragData.source === 'slot') {
      const srcIdx = dragData.idx;
      if (dragData.type === targetType) {
        if (targetIdx < targetArr.length) {
          const temp = targetArr[srcIdx];
          targetArr[srcIdx] = targetArr[targetIdx];
          targetArr[targetIdx] = temp;
        } else {
          const [moved] = targetArr.splice(srcIdx, 1);
          targetArr.push(moved);
        }
      }
    }

    dragData = null;
    renderSlots();
  });
}

// slor program utama dan rute
function renderSlots(highlightIdx = -1, highlightType = 'main') {
  mainSlotsEl.innerHTML = Array.from({ length: 8 }, (_, i) => {
    const id = mainProgram[i];
    if (!id) {
      return `<div class="code-slot" data-type="main" data-idx="${i}"><span class="slot-num">${i + 1}</span><span>KOSONG</span></div>`;
    }
    const card = CARD_TYPES.find(c => c.id === id);
    const activeCls = (highlightType === 'main' && highlightIdx === i) ? 'running' : '';
    return `
      <div class="code-slot filled ${card.color} ${activeCls}" data-type="main" data-idx="${i}" draggable="true">
        <span class="slot-num">${i + 1}</span>
        <span class="slot-remove">✕</span>
        ${card.icon}
        <span>${card.label}</span>
      </div>
    `;
  }).join('');

  ruteSlotsEl.innerHTML = Array.from({ length: 3 }, (_, i) => {
    const id = ruteProgram[i];
    if (!id) {
      return `<div class="code-slot" data-type="rute" data-idx="${i}"><span class="slot-num">${i + 1}</span><span>RUTE ${i + 1}</span></div>`;
    }
    const card = CARD_TYPES.find(c => c.id === id);
    const activeCls = (highlightType === 'rute' && highlightIdx === i) ? 'running' : '';
    return `
      <div class="code-slot filled ${card.color} ${activeCls}" data-type="rute" data-idx="${i}" draggable="true">
        <span class="slot-num">${i + 1}</span>
        <span class="slot-remove">✕</span>
        ${card.icon}
        <span>${card.label}</span>
      </div>
    `;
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

// papan arena
function renderBoard() {
  const m = MISSIONS[currentMissionIdx];
  let html = '';

  for (let r = 5; r >= 0; r--) {
    html += `<div class="coord">${r + 1}</div>`;
    for (let c = 0; c < 6; c++) {
      const coord = toCoord(c, r);
      const isAlt = (r + c) % 2 === 1;
      let inner = '';

      if (m.walls.includes(coord)) inner += ICONS.wall;
      else if (coord === m.finish) inner += ICONS.finish;
      else if (m.starPos.includes(coord) && !collectedStars.has(coord)) inner += ICONS.star;

      if (robotPos.col === c && robotPos.row === r) {
        const deg = robotPos.dir * 90;
        inner += `<div class="robot-sprite" style="transform: rotate(${deg}deg);">${ICONS.robot}</div>`;
      }

      html += `<div class="tile ${isAlt ? 'alt' : ''}">${inner}</div>`;
    }
  }

  html += `<div></div>` + COLS.map(c => `<div class="coord">${c}</div>`).join('');
  boardGrid.innerHTML = html;
  starCountEl.textContent = `${collectedStars.size}/${m.starPos.length}`;
}

function setStatus(msg, type = '') {
  statusBanner.innerHTML = msg;
  statusBanner.className = 'status-banner' + (type ? ` ${type}` : '');
}

function resetRobot() {
  const m = MISSIONS[currentMissionIdx];
  const start = parseCoord(m.start);
  robotPos = { col: start.col, row: start.row, dir: m.dir };
  collectedStars.clear();
  isRunning = false;
  btnRun.disabled = false;
  missionTitleEl.textContent = `${m.num} — ${m.title}`;
  missionStarsEl.textContent = m.stars;
  missionLimitEl.textContent = m.max;
  renderBoard();
  renderSlots();
  setStatus('Susun kartu kode lalu tekan <strong>JALANKAN!</strong>');
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// jalankan array program
async function executeSequence(program, slotType) {
  const loopCounts = { LOOP2: 2, LOOP3: 3, LOOP4: 4 };
  const loopStack = [];
  let i = 0;

  while (i < program.length) {
    const cmd = program[i];

    // 1. mulai blok ULANGI
    if (loopCounts[cmd]) {
      let depth = 1;
      let endIdx = -1;
      for (let j = i + 1; j < program.length; j++) {
        if (loopCounts[program[j]]) depth++;
        else if (program[j] === 'END_LOOP') {
          depth--;
          if (depth === 0) {
            endIdx = j;
            break;
          }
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

    // 2. akhir blok ULANGI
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

    // 3. eksekusi perintah biasa
    renderSlots(-1, slotType);
    await delay(100);
    const ok = await executeCommand(cmd, i, slotType);
    if (!ok) return false;
    i++;
  }

  return true;
}

// eksekusi satu instruksi
async function executeCommand(cmd, slotIdx, slotType) {
  const m = MISSIONS[currentMissionIdx];
  renderSlots(slotIdx, slotType);

  const deltas = [
    { dc: 0, dr: 1 },  // 0: atas
    { dc: 1, dr: 0 },  // 1: kanan
    { dc: 0, dr: -1 }, // 2: bawah
    { dc: -1, dr: 0 }  // 3: kiri
  ];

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

    if (m.starPos.includes(nextCoord)) {
      collectedStars.add(nextCoord);
    }

    renderBoard();
    await delay(420);
    return true;
  }

  if (cmd === 'IF_WALL') {
    const nextCol = robotPos.col + deltas[robotPos.dir].dc;
    const nextRow = robotPos.row + deltas[robotPos.dir].dr;
    const outOfBounds = nextCol < 0 || nextCol > 5 || nextRow < 0 || nextRow > 5;
    const isWall = !outOfBounds && m.walls.includes(toCoord(nextCol, nextRow));
    if (outOfBounds || isWall) {
      robotPos.dir = (robotPos.dir + 1) % 4;
      renderBoard();
    }
    await delay(420);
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

// jalankan program utama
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
  const m = MISSIONS[currentMissionIdx];
  const currentCoord = toCoord(robotPos.col, robotPos.row);

  if (currentCoord === m.finish && collectedStars.size === m.starPos.length) {
    completedLevels.add(currentMissionIdx);
    localStorage.setItem('ogik_done', JSON.stringify([...completedLevels]));
    setStatus('Misi Berhasil! Semua bintang terkumpul!', 'success');
    winModal.classList.remove('hidden');
    btnNext.style.display = (currentMissionIdx < MISSIONS.length - 1) ? 'inline-block' : 'none';
  } else if (currentCoord !== m.finish) {
    setStatus(`OGIK berhenti di ${currentCoord}, belum sampai di Finish (${m.finish}).`, 'error');
  } else {
    setStatus('Sudah di Finish, tapi masih ada Bintang yang belum diambil!', 'error');
  }

  isRunning = false;
  btnRun.disabled = false;
}

// event listener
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

btnHome.addEventListener('click', showHomeScreen);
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
  if (currentMissionIdx < MISSIONS.length - 1) {
    openLevel(currentMissionIdx + 1);
  } else {
    showHomeScreen();
  }
});

// start app
initPalette();
renderLevelGrid();