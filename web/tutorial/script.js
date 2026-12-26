// baca skin custom ogik agar animasi pakai robot buatan pemain
const DEFAULT_SKIN = {
  bodyColor: '#4C97FF',
  eyeColor: '#38BDF8',
  arrowColor: '#EF4444',
  hat: 'antenna',
  face: 'smile'
};
const ogikSkin = { ...DEFAULT_SKIN, ...JSON.parse(localStorage.getItem('ogik_skin') || '{}') };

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

  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <polygon points="50,2 62,16 54,16 54,22 46,22 46,16 38,16" fill="${skin.arrowColor}" stroke="#1A202C" stroke-width="3" stroke-linejoin="round"/>
    ${hatSvg}
    <rect x="10" y="45" width="12" height="24" rx="6" fill="#E2E8F0" stroke="#1A202C" stroke-width="4"/>
    <rect x="78" y="45" width="12" height="24" rx="6" fill="#E2E8F0" stroke="#1A202C" stroke-width="4"/>
    <rect x="19" y="29" width="62" height="56" rx="20" fill="${skin.bodyColor}" stroke="#1A202C" stroke-width="4.5"/>
    <rect x="27" y="41" width="46" height="29" rx="11" fill="#1A202C"/>
    <circle cx="40" cy="54" r="6" fill="${skin.eyeColor}"/>
    <circle cx="60" cy="54" r="6" fill="${skin.eyeColor}"/>
    <path d="M 45 61 Q 50 65 55 61" fill="none" stroke="${skin.eyeColor}" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
}

const ICONS = {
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
  checkOff: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="34" fill="#F6DFD2" stroke="#CF6834" stroke-width="7" stroke-dasharray="12 6"/>
    <circle cx="50" cy="50" r="16" fill="#CF6834"/>
  </svg>`,
  checkOn: `<svg viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="34" fill="#D1EAE4" stroke="#26564E" stroke-width="7"/>
    <polyline points="32,51 45,64 70,38" fill="none" stroke="#26564E" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
};

// daftar 8 simulasi animasi
const DEMOS = [
  {
    id: 'start-finish',
    title: '1. Start → Finish',
    tag: 'DASAR',
    tagClass: 'pine',
    cols: 4,
    rows: 1,
    finish: [3, 0],
    cards: [
      { label: 'START', color: 'pine' },
      { label: 'MAJU 1', color: 'blue' },
      { label: 'MAJU 1', color: 'blue' },
      { label: 'MAJU 1', color: 'blue' }
    ],
    desc: 'OGIK selalu mulai dari petak Start dan harus berhenti tepat di bendera Finish.',
    frames: [
      { x: 0, y: 0, dir: 1, card: 0 },
      { x: 1, y: 0, dir: 1, card: 1 },
      { x: 2, y: 0, dir: 1, card: 2 },
      { x: 3, y: 0, dir: 1, card: 3 }
    ]
  },
  {
    id: 'maju',
    title: '2. Gerak Maju',
    tag: 'KARTU',
    tagClass: '',
    cols: 4,
    rows: 1,
    cards: [
      { label: 'MAJU 1', color: 'blue' },
      { label: 'MAJU 1', color: 'blue' }
    ],
    desc: 'Setiap 1 kartu MAJU 1 menggerakkan OGIK tepat 1 kotak sesuai arah panah merah.',
    frames: [
      { x: 0, y: 0, dir: 1, card: -1 },
      { x: 1, y: 0, dir: 1, card: 0 },
      { x: 2, y: 0, dir: 1, card: 1 }
    ]
  },
  {
    id: 'belok',
    title: '3. Belok Kiri & Kanan',
    tag: 'KARTU',
    tagClass: '',
    cols: 3,
    rows: 1,
    cards: [
      { label: 'BELOK KIRI', color: 'blue' },
      { label: 'BELOK KANAN', color: 'blue' }
    ],
    desc: 'Belok hanya memutar arah hadap OGIK 90° di tempat, tidak berpindah kotak.',
    frames: [
      { x: 1, y: 0, dir: 0, card: -1 },
      { x: 1, y: 0, dir: 3, card: 0 },
      { x: 1, y: 0, dir: 0, card: 1 },
      { x: 1, y: 0, dir: 1, card: 1 }
    ]
  },
  {
    id: 'bintang',
    title: '4. Ambil Bintang',
    tag: 'TARGET',
    tagClass: 'amber',
    cols: 4,
    rows: 1,
    stars: [[1, 0], [2, 0]],
    finish: [3, 0],
    cards: [
      { label: 'MAJU 1', color: 'blue' },
      { label: 'MAJU 1', color: 'blue' },
      { label: 'MAJU 1', color: 'blue' }
    ],
    desc: 'Semua Bintang wajib dilewati sebelum OGIK berhenti di bendera Finish.',
    frames: [
      { x: 0, y: 0, dir: 1, card: -1, taken: [] },
      { x: 1, y: 0, dir: 1, card: 0, taken: ['1,0'] },
      { x: 2, y: 0, dir: 1, card: 1, taken: ['1,0', '2,0'] },
      { x: 3, y: 0, dir: 1, card: 2, taken: ['1,0', '2,0'] }
    ]
  },
  {
    id: 'tembok',
    title: '5. Tembok Penghalang',
    tag: 'MISI 26+',
    tagClass: 'brick',
    cols: 4,
    rows: 1,
    walls: [[2, 0]],
    cards: [
      { label: 'MAJU 1', color: 'blue' },
      { label: 'TABRAK!', color: 'purple' }
    ],
    desc: 'OGIK tidak bisa menembus tembok. Cari jalur memutar agar tidak gagal.',
    frames: [
      { x: 0, y: 0, dir: 1, card: -1 },
      { x: 1, y: 0, dir: 1, card: 0 },
      { x: 1, y: 0, dir: 1, card: 1, bump: true }
    ]
  },
  {
    id: 'portal',
    title: '6. Portal Teleportasi',
    tag: 'MISI 51+',
    tagClass: '',
    cols: 4,
    rows: 1,
    portals: [[1, 0], [3, 0]],
    cards: [
      { label: 'MAJU 1', color: 'blue' },
      { label: 'TELEPORT!', color: 'purple' }
    ],
    desc: 'Masuk ke satu portal otomatis keluar di portal pasangannya dengan arah tetap.',
    frames: [
      { x: 0, y: 0, dir: 1, card: -1 },
      { x: 1, y: 0, dir: 1, card: 0 },
      { x: 3, y: 0, dir: 1, card: 1, pop: true }
    ]
  },
  {
    id: 'checkpoint',
    title: '7. Checkpoint Wajib',
    tag: 'MISI 76+',
    tagClass: 'terra',
    cols: 4,
    rows: 1,
    checks: [[1, 0]],
    finish: [3, 0],
    cards: [
      { label: 'MAJU 1', color: 'blue' },
      { label: 'MAJU 1', color: 'blue' },
      { label: 'MAJU 1', color: 'blue' }
    ],
    desc: 'Injak tombol oranye sampai berubah centang hijau sebelum menuju Finish.',
    frames: [
      { x: 0, y: 0, dir: 1, card: -1, checked: [] },
      { x: 1, y: 0, dir: 1, card: 0, checked: ['1,0'] },
      { x: 2, y: 0, dir: 1, card: 1, checked: ['1,0'] },
      { x: 3, y: 0, dir: 1, card: 2, checked: ['1,0'] }
    ]
  },
  {
    id: 'loop',
    title: '8. Perulangan (Loop)',
    tag: 'EFISIEN',
    tagClass: 'amber',
    cols: 4,
    rows: 1,
    cards: [
      { label: 'ULANGI 3x', color: 'orange' },
      { label: 'MAJU 1', color: 'blue' },
      { label: 'AKHIR ULANGI', color: 'orange' }
    ],
    desc: 'Gunakan ULANGI 2x/3x/4x agar kartu lebih hemat. Wajib ditutup AKHIR ULANGI.',
    frames: [
      { x: 0, y: 0, dir: 1, card: 0 },
      { x: 1, y: 0, dir: 1, card: 1 },
      { x: 2, y: 0, dir: 1, card: 1 },
      { x: 3, y: 0, dir: 1, card: 2 }
    ]
  }
];

const demoGrid = document.getElementById('demo-grid');

function renderDemoFrame(demo, frame, isPlaying = false) {
  const board = document.getElementById(`board-${demo.id}`);
  const cardsEl = document.getElementById(`cards-${demo.id}`);
  if (!board || !cardsEl) return;

  const taken = new Set(frame.taken || []);
  const checked = new Set(frame.checked || []);
  let html = '';

  for (let y = 0; y < demo.rows; y++) {
    for (let x = 0; x < demo.cols; x++) {
      const key = `${x},${y}`;
      const isAlt = (x + y) % 2 === 1;
      let inner = '';

      if ((demo.walls || []).some(w => w[0] === x && w[1] === y)) inner += ICONS.wall;
      else if (demo.finish && demo.finish[0] === x && demo.finish[1] === y) inner += ICONS.finish;
      else if ((demo.portals || []).some(p => p[0] === x && p[1] === y)) inner += ICONS.portal;
      else if ((demo.checks || []).some(c => c[0] === x && c[1] === y)) {
        inner += checked.has(key) ? ICONS.checkOn : ICONS.checkOff;
      } else if ((demo.stars || []).some(s => s[0] === x && s[1] === y) && !taken.has(key)) {
        inner += ICONS.star;
      }

      if (frame.x === x && frame.y === y) {
        const cls = frame.bump ? 'bump' : (frame.pop ? 'pop' : '');
        inner += `<div class="mini-robot ${cls}" style="transform: rotate(${frame.dir * 90}deg);">${getRobotSvg(ogikSkin)}</div>`;
      }

      html += `<div class="mini-tile ${isAlt ? 'alt' : ''}">${inner}</div>`;
    }
  }

  board.innerHTML = html;
  cardsEl.querySelectorAll('.tut-badge').forEach((badge, idx) => {
    badge.classList.toggle('active', isPlaying && idx === frame.card);
  });
}

// bangun semua kartu demo dengan overlay blur & tombol play
demoGrid.innerHTML = DEMOS.map(demo => `
  <article class="demo-card">
    <div class="demo-header">
      <h2 class="demo-title">${demo.title}</h2>
      <span class="demo-tag ${demo.tagClass}">${demo.tag}</span>
    </div>
    <div id="wrap-${demo.id}" class="mini-board-wrap paused" data-id="${demo.id}">
      <div id="board-${demo.id}" class="mini-board" style="grid-template-columns: repeat(${demo.cols}, 1fr);"></div>
      <div class="demo-play-overlay" data-play="${demo.id}">
        <button type="button" class="demo-play-btn">▶ PLAY</button>
      </div>
    </div>
    <div id="cards-${demo.id}" class="demo-cards">
      ${demo.cards.map(c => `<span class="tut-badge ${c.color}">${c.label}</span>`).join('')}
    </div>
    <p class="demo-desc">${demo.desc}</p>
  </article>
`).join('');

// kelola hanya 1 animasi yang berjalan dalam satu waktu
let activeDemoId = null;
let activeInterval = null;

function stopActiveDemo() {
  if (activeInterval) {
    clearInterval(activeInterval);
    activeInterval = null;
  }
  if (activeDemoId) {
    const prevDemo = DEMOS.find(d => d.id === activeDemoId);
    const prevWrap = document.getElementById(`wrap-${activeDemoId}`);
    if (prevWrap) prevWrap.classList.add('paused');
    if (prevDemo) renderDemoFrame(prevDemo, prevDemo.frames[0], false);
    activeDemoId = null;
  }
}

function playDemo(demo) {
  if (activeDemoId === demo.id) {
    stopActiveDemo();
    return;
  }

  stopActiveDemo();
  activeDemoId = demo.id;
  const wrap = document.getElementById(`wrap-${demo.id}`);
  if (wrap) wrap.classList.remove('paused');

  let step = 0;
  renderDemoFrame(demo, demo.frames[0], true);
  activeInterval = setInterval(() => {
    step = (step + 1) % demo.frames.length;
    renderDemoFrame(demo, demo.frames[step], true);
  }, 950);
}

// render semua demo di frame awal (posisi diam + blur)
DEMOS.forEach(demo => {
  renderDemoFrame(demo, demo.frames[0], false);

  const overlay = document.querySelector(`[data-play="${demo.id}"]`);
  const board = document.getElementById(`board-${demo.id}`);

  overlay.addEventListener('click', () => playDemo(demo));
  board.addEventListener('click', () => {
    if (activeDemoId === demo.id) stopActiveDemo();
  });
});