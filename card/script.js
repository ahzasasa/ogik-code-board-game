const container = document.getElementById('print-container');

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

  ifStar: `<svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="7" stroke-linejoin="round">
    <polygon points="50,14 59,34 80,36 64,50 69,71 50,60 31,71 36,50 20,36 41,34" fill="#FFD166" stroke="white"/>
    <line x1="50" y1="76" x2="50" y2="92" stroke-width="8" stroke-linecap="round"/>
    <polyline points="38,84 50,94 62,84" stroke-width="8" stroke-linecap="round"/>
  </svg>`,

  funcRute: `<svg viewBox="0 0 100 100">
    <rect x="10" y="18" width="80" height="64" rx="14" fill="rgba(255,255,255,0.22)" stroke="white" stroke-width="7"/>
    <text x="50" y="59" text-anchor="middle" fill="white" font-family="'Chakra Petch', sans-serif" font-weight="700" font-size="24">RUTE</text>
  </svg>`,

  robotToken: (color) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <!-- Panah Merah Penunjuk Arah Depan -->
    <polygon points="50,3 63,18 55,18 55,23 45,23 45,18 37,18" fill="#EF4444" stroke="#1A202C" stroke-width="3" stroke-linejoin="round"/>
    <!-- Antena Atas -->
    <line x1="50" y1="23" x2="50" y2="30" stroke="#1A202C" stroke-width="4" stroke-linecap="round"/>
    <!-- Telinga / Headset Samping -->
    <rect x="10" y="45" width="12" height="24" rx="6" fill="#E2E8F0" stroke="#1A202C" stroke-width="4"/>
    <rect x="78" y="45" width="12" height="24" rx="6" fill="#E2E8F0" stroke="#1A202C" stroke-width="4"/>
    <rect x="13" y="49" width="4" height="14" rx="2" fill="#FFFFFF" opacity="0.7"/>
    <rect x="81" y="49" width="4" height="14" rx="2" fill="#FFFFFF" opacity="0.7"/>
    <!-- Badan / Kepala Utama OGIK -->
    <rect x="19" y="29" width="62" height="56" rx="20" fill="${color}" stroke="#1A202C" stroke-width="4.5"/>
    <!-- Highlight Atas & Shading Bawah -->
    <path d="M 32 33 H 68" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
    <path d="M 28 77 Q 50 83 72 77" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round" opacity="0.16"/>
    <!-- Visor Layar Wajah -->
    <rect x="27" y="41" width="46" height="29" rx="11" fill="#1A202C"/>
    <rect x="30" y="44" width="40" height="23" rx="8" fill="#0F172A"/>
    <!-- Mata Kiri & Kanan Berkilau -->
    <circle cx="40" cy="54" r="6" fill="#38BDF8"/>
    <circle cx="38" cy="52" r="2.2" fill="#FFFFFF"/>
    <circle cx="60" cy="54" r="6" fill="#38BDF8"/>
    <circle cx="58" cy="52" r="2.2" fill="#FFFFFF"/>
    <!-- Pipi Blush Kecil -->
    <ellipse cx="33" cy="61" rx="3" ry="1.8" fill="#FB7185" opacity="0.75"/>
    <ellipse cx="67" cy="61" rx="3" ry="1.8" fill="#FB7185" opacity="0.75"/>
    <!-- Senyum Digital -->
    <path d="M 45 61 Q 50 65 55 61" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Tombol Dada / Indikator Daya -->
    <rect x="42" y="74" width="16" height="5" rx="2.5" fill="#1A202C"/>
    <circle cx="46" cy="76.5" r="1.3" fill="#4ADE80"/>
    <circle cx="50" cy="76.5" r="1.3" fill="#FACC15"/>
    <circle cx="54" cy="76.5" r="1.3" fill="#F87171"/>
  </svg>`,

  wallToken: `<svg viewBox="0 0 100 100">
    <rect x="10" y="10" width="80" height="80" rx="10" fill="#A0AEC0" stroke="#1A202C" stroke-width="5"/>
    <line x1="10" y1="36" x2="90" y2="36" stroke="#1A202C" stroke-width="4"/>
    <line x1="10" y1="64" x2="90" y2="64" stroke="#1A202C" stroke-width="4"/>
    <line x1="50" y1="10" x2="50" y2="36" stroke="#1A202C" stroke-width="4"/>
    <line x1="30" y1="36" x2="30" y2="64" stroke="#1A202C" stroke-width="4"/>
    <line x1="70" y1="36" x2="70" y2="64" stroke="#1A202C" stroke-width="4"/>
  </svg>`,

  starToken: `<svg viewBox="0 0 100 100">
    <polygon points="50,8 62,35 92,38 69,58 76,88 50,72 24,88 31,58 8,38 38,35" fill="#FFD166" stroke="#B7791F" stroke-width="5" stroke-linejoin="round"/>
  </svg>`,

  finishToken: `<svg viewBox="0 0 100 100">
    <line x1="26" y1="15" x2="26" y2="88" stroke="#1A202C" stroke-width="7" stroke-linecap="round"/>
    <path d="M 26 18 L 80 32 L 26 48 Z" fill="#38A169" stroke="#1A202C" stroke-width="4" stroke-linejoin="round"/>
  </svg>`,

  portalToken: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="36" fill="none" stroke="#805AD5" stroke-width="8" stroke-dasharray="14 8"/>
    <circle cx="50" cy="50" r="20" fill="#553C9A"/>
  </svg>`
};

// buat halaman a4
function createA4Page(sheetTitle, sheetNumber) {
  const page = document.createElement('section');
  page.className = 'a4-page';
  page.innerHTML = `<div class="page-label"><span>OGIK — PRINT &amp; PLAY KIT</span><span>${sheetTitle} (Hal. ${sheetNumber})</span></div>`;
  container.appendChild(page);
  return page;
}

// 1. data kartu instruksi: 44 kartu
const actionCardSpecs = [
  { count: 16, color: 'blue', cat: 'GERAK', icon: ICONS.forward, title: 'MAJU 1', sub: 'Langkah ke depan' },
  { count: 8,  color: 'blue', cat: 'GERAK', icon: ICONS.turnLeft, title: 'BELOK KIRI', sub: 'Putar di tempat' },
  { count: 8,  color: 'blue', cat: 'GERAK', icon: ICONS.turnRight, title: 'BELOK KANAN', sub: 'Putar di tempat' },
  { count: 4,  color: 'green', cat: 'KONDISI', icon: ICONS.ifWall, title: 'JIKA TEMBOK', sub: 'Maka: Belok Kanan' },
  { count: 4,  color: 'green', cat: 'KONDISI', icon: ICONS.ifStar, title: 'JIKA BINTANG', sub: 'Maka: Ambil Bintang' },
  { count: 4,  color: 'purple', cat: 'RUTE', icon: ICONS.funcRute, title: 'JALANKAN RUTE', sub: 'Ulangi resep rute' }
];

// 2. data kartu misi: 20 kartu
const missions = [
  { num: 'MISI 01', stars: '★☆☆', title: 'Langkah Pertama', max: 'MAKS: 5 KARTU', start: 'A1', finish: 'C3', starPos: ['A3'], walls: ['B2', 'B4'] },
  { num: 'MISI 02', stars: '★☆☆', title: 'Belokan Tajam', max: 'MAKS: 6 KARTU', start: 'B1', finish: 'E3', starPos: ['B3'], walls: ['C2', 'C4', 'D4'] },
  { num: 'MISI 03', stars: '★☆☆', title: 'Dua Bintang', max: 'MAKS: 8 KARTU', start: 'B1', finish: 'D5', starPos: ['B3', 'D4'], walls: ['C2', 'B4', 'E3'] },
  { num: 'MISI 04', stars: '★☆☆', title: 'Memutar Tembok', max: 'MAKS: 9 KARTU', start: 'A2', finish: 'E2', starPos: ['C4'], walls: ['B2', 'C2', 'D2', 'C3'] },
  { num: 'MISI 05', stars: '★☆☆', title: 'Arah Terbalik', max: 'MAKS: 7 KARTU', start: 'E6', finish: 'B3', starPos: ['E4', 'C4'], walls: ['D5', 'D4', 'C3'] },
  { num: 'MISI 06', stars: '★★☆', title: 'Lorong Lurus', max: 'MAKS: 3 KARTU', start: 'A1', finish: 'A6', starPos: ['A3', 'A5'], walls: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'] },
  { num: 'MISI 07', stars: '★★☆', title: 'Tangga Efisiensi', max: 'MAKS: 5 KARTU', start: 'A1', finish: 'E5', starPos: ['B2', 'C3', 'D4'], walls: ['A3', 'B4', 'C5', 'C1', 'D2'] },
  { num: 'MISI 08', stars: '★★☆', title: 'Kotak Persegi', max: 'MAKS: 4 KARTU', start: 'B2', finish: 'B2', starPos: ['B5', 'E5', 'E2'], walls: ['C3', 'C4', 'D3', 'D4'] },
  { num: 'MISI 09', stars: '★★☆', title: 'Zig-Zag Cepat', max: 'MAKS: 6 KARTU', start: 'A3', finish: 'E3', starPos: ['B4', 'C3', 'D4'], walls: ['B2', 'C5', 'D2'] },
  { num: 'MISI 10', stars: '★★☆', title: 'Spiral Luar', max: 'MAKS: 5 KARTU', start: 'A1', finish: 'F1', starPos: ['A6', 'F6'], walls: ['B2', 'C2', 'D2', 'E2', 'B5', 'C5', 'D5', 'E5'] },
  { num: 'MISI 11', stars: '★★☆', title: 'Lompatan Berulang', max: 'MAKS: 5 KARTU', start: 'F1', finish: 'B5', starPos: ['E2', 'D3', 'C4'], walls: ['D1', 'C2', 'B3', 'E4', 'D5'] },
  { num: 'MISI 12', stars: '★★☆', title: 'Menara Kembar', max: 'MAKS: 6 KARTU', start: 'A1', finish: 'E1', starPos: ['A5', 'C5', 'E5'], walls: ['B1', 'B2', 'B3', 'B4', 'D1', 'D2', 'D3', 'D4'] },
  { num: 'MISI 13', stars: '★★★', title: 'Sensor Lorong', max: 'MAKS: 4 KARTU', start: 'A1', finish: 'F5', starPos: ['A5', 'E5'], walls: ['A6', 'B6', 'C6', 'D6', 'E6', 'F6', 'F4', 'D2', 'D3', 'D4'] },
  { num: 'MISI 14', stars: '★★★', title: 'Pemburu Bintang', max: 'MAKS: 4 KARTU', start: 'A4', finish: 'F4', starPos: ['B4', 'D4', 'E4'], walls: ['A3', 'B3', 'C3', 'D3', 'E3', 'F3', 'A5', 'B5', 'C5', 'D5', 'E5', 'F5'] },
  { num: 'MISI 15', stars: '★★★', title: 'Labirin Pantul', max: 'MAKS: 5 KARTU', start: 'B1', finish: 'E2', starPos: ['B5', 'E5'], walls: ['B6', 'F5', 'E1', 'C3', 'D3'] },
  { num: 'MISI 16', stars: '★★★', title: 'Pola L Berulang', max: '3 UTAMA + 3 RUTE', start: 'A1', finish: 'D4', starPos: ['B1', 'B2', 'C2', 'C3'], walls: ['A3', 'B4', 'D1', 'E3'] },
  { num: 'MISI 17', stars: '★★★', title: 'Jembatan Ganda', max: '4 UTAMA + 3 RUTE', start: 'A2', finish: 'F4', starPos: ['A4', 'C4', 'C6', 'E6'], walls: ['B2', 'B3', 'D4', 'D5', 'E3'] },
  { num: 'MISI 18', stars: '★★★', title: 'Kompresi Maksimal', max: '3 UTAMA + 4 RUTE', start: 'A1', finish: 'D4', starPos: ['A2', 'B2', 'B3', 'C3', 'C4'], walls: ['A4', 'B5', 'C1', 'D2'] },
  { num: 'MISI 19', stars: '★★★', title: 'Misi Gabungan', max: '2 UTAMA + 3 RUTE', start: 'A1', finish: 'E5', starPos: ['C1', 'C3', 'E3'], walls: ['B2', 'D2', 'D4'] },
  { num: 'MISI 20', stars: '★★★', title: 'Master OGIK', max: '4 UTAMA + 3 RUTE', start: 'A1', finish: 'F6', starPos: ['A4', 'C4', 'C6', 'F4'], walls: ['B2', 'B3', 'D5', 'E5', 'E2', 'E3'] }
];

// mini grid 6x6 untuk kartu misi
function renderMiniGrid(m) {
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  let html = '<div class="mini-grid">';
  for (let r = 6; r >= 1; r--) {
    for (let c = 0; c < 6; c++) {
      const coord = `${cols[c]}${r}`;
      let cls = 'mini-cell';
      let label = '';
      if (m.walls.includes(coord)) { cls += ' wall'; label = '■'; }
      else if (coord === m.start) { cls += ' start'; label = 'S'; }
      else if (coord === m.finish) { cls += ' finish'; label = 'F'; }
      else if (m.starPos.includes(coord)) { cls += ' star'; label = '★'; }
      html += `<div class="${cls}">${label}</div>`;
    }
  }
  html += '</div>';
  return html;
}

// gabung semua kartu 60x90mm: 44 kartu instruksi + 20 kartu misi = 64 kartu
const allStandardCards = [];
actionCardSpecs.forEach(spec => {
  for (let i = 0; i < spec.count; i++) {
    allStandardCards.push(`
      <div class="std-card ${spec.color}">
        <div class="notch-top"></div>
        <div class="card-cat">${spec.cat}</div>
        <div class="card-icon">${spec.icon}</div>
        <div class="card-label-box">
          <div class="title">${spec.title}</div>
          <div class="sub">${spec.sub}</div>
        </div>
      </div>
    `);
  }
});

missions.forEach(m => {
  allStandardCards.push(`
    <div class="mission-card">
      <div>
        <div class="mission-header">
          <span class="mission-num">${m.num}</span>
          <span class="mission-stars">${m.stars}</span>
        </div>
        <div class="mission-title">${m.title}</div>
      </div>
      ${renderMiniGrid(m)}
      <div class="mission-footer">
        <div class="mission-limit">${m.max}</div>
        <div>Start: <b>${m.start}</b> &bull; Finish: <b>${m.finish}</b></div>
        <div>Bintang: ${m.starPos.join(', ')}</div>
      </div>
    </div>
  `);
});

let pageCounter = 1;

// cetak halaman kartu 3x3
for (let i = 0; i < allStandardCards.length; i += 9) {
  const page = createA4Page('Kartu Instruksi & Kartu Misi (Art Carton 260gsm)', pageCounter++);
  const grid = document.createElement('div');
  grid.className = 'card-grid-3x3';
  grid.innerHTML = allStandardCards.slice(i, i + 9).join('');
  page.appendChild(grid);
}

// 3. kartu bingkai loop: 12 kartu
const loopList = [
  'ULANGI 2x', 'ULANGI 2x', 'ULANGI 2x', 'ULANGI 2x',
  'ULANGI 3x', 'ULANGI 3x', 'ULANGI 3x', 'ULANGI 3x',
  'ULANGI 4x', 'ULANGI 4x', 'ULANGI 4x', 'ULANGI 4x'
];

for (let i = 0; i < loopList.length; i += 2) {
  const page = createA4Page('Kartu Bingkai Loop C-Block (Art Carton 260gsm)', pageCounter++);
  const grid = document.createElement('div');
  grid.className = 'loop-grid';
  grid.innerHTML = loopList.slice(i, i + 2).map(label => `
    <div class="loop-card">
      <div class="loop-top">
        <span>${label}</span>
        <span>↻</span>
      </div>
      <div class="loop-middle">
        <div class="loop-spine"></div>
        <div class="loop-slot">Selipkan 1–3 Kartu Gerak di sini</div>
      </div>
      <div class="loop-bottom">ULANGI LAGI ↑</div>
    </div>
  `).join('');
  page.appendChild(grid);
}

// 4. papan arena 6x6
function renderFullBoard() {
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  const page = createA4Page('Papan Arena 6x6 Utuh — Cetak di A3 (Art Carton 310gsm)', pageCounter++);
  let gridHtml = '';

  // header kolom (A-F)
  gridHtml += '<div></div>' + cols.map(c => `<div class="coord-label">${c}</div>`).join('') + '<div></div>';

  // baris 6 ke 1
  for (let r = 6; r >= 1; r--) {
    gridHtml += `<div class="coord-label">${r}</div>`;
    cols.forEach((c, idx) => {
      const isAlt = (r + idx) % 2 === 1;
      gridHtml += `<div class="arena-tile ${isAlt ? 'alt' : ''}"></div>`;
    });
    gridHtml += `<div class="coord-label">${r}</div>`;
  }

  // footer kolom bawah (A-F)
  gridHtml += '<div></div>' + cols.map(c => `<div class="coord-label">${c}</div>`).join('') + '<div></div>';

  const board = document.createElement('div');
  board.className = 'board-full';
  board.innerHTML = `
    <div class="board-banner">ARENA OGIK 6x6</div>
    <div class="board-grid-full">${gridHtml}</div>
    <div class="board-footer-note">Petualangan Susun Kode &amp; Logika &bull; Cetak halaman ini di kertas A3 (Fit to Page)</div>
  `;
  page.appendChild(board);
}

renderFullBoard();

// 5. player workspace mat + rute full
for (let p = 1; p <= 4; p++) {
  const page = createA4Page(`Papan Susun Kode Pemain ${p} (Art Carton 310gsm)`, pageCounter++);
  const slotsHtml = Array.from({ length: 8 }, (_, idx) => `<div class="code-slot">STEP ${idx + 1}</div>`).join('');
  const mat = document.createElement('div');
  mat.className = 'workspace-mat';
  mat.innerHTML = `
    <div class="ws-header">
      <h2>PAPAN SUSUN KODE OGIK</h2>
      <span class="ws-player-tag">P${p}</span>
    </div>
    <div class="ws-body">
      <div class="ws-main-col">
        <div class="start-flag">▶ MULAI PROGRAM (START)</div>
        <div class="slots-2col">${slotsHtml}</div>
      </div>
      <div class="ws-side-col">
        <div class="rute-box">
          <div class="rute-title">RUTE</div>
          <div class="rute-slot">1. KARTU RUTE</div>
          <div class="rute-slot">2. KARTU RUTE</div>
          <div class="rute-slot">3. KARTU RUTE</div>
        </div>
      </div>
    </div>
  `;
  page.appendChild(mat);
}

// 6. token komponen papan
const tokenItems = [
  { cls: 'robot', svg: ICONS.robotToken('#4C97FF'), name: 'OGIK BIRU' },
  { cls: 'robot', svg: ICONS.robotToken('#FFAB19'), name: 'OGIK ORANYE' },
  { cls: 'robot', svg: ICONS.robotToken('#40BF4A'), name: 'OGIK HIJAU' },
  { cls: 'robot', svg: ICONS.robotToken('#9966FF'), name: 'OGIK UNGU' },
  ...Array(8).fill({ cls: 'wall', svg: ICONS.wallToken, name: 'TEMBOK' }),
  ...Array(6).fill({ cls: 'star', svg: ICONS.starToken, name: 'BINTANG' }),
  ...Array(4).fill({ cls: 'portal', svg: ICONS.portalToken, name: 'PORTAL' }),
  { cls: 'finish', svg: ICONS.finishToken, name: 'FINISH' },
  { cls: 'finish', svg: ICONS.finishToken, name: 'CADANGAN' }
];

const tokenPage = createA4Page('Token Komponen Papan 3x3cm (Cetak Scale 100% di A4)', pageCounter++);
const tokenGrid = document.createElement('div');
tokenGrid.className = 'token-grid';
tokenGrid.innerHTML = tokenItems.map(t => `
  <div class="token-cell ${t.cls}">
    ${t.svg}
    <div class="token-name">${t.name}</div>
  </div>
`).join('');
tokenPage.appendChild(tokenGrid);