// opsi kustomisasi karakter ogik
const SKIN_OPTIONS = {
  bodyColors: ['#4C97FF', '#EF4444', '#22C55E', '#9966FF', '#F59E0B', '#EC4899', '#64748B', '#1E293B'],
  eyeColors: ['#38BDF8', '#4ADE80', '#FACC15', '#FB7185', '#FFFFFF'],
  arrowColors: ['#EF4444', '#FACC15', '#06B6D4', '#22C55E'],
  hats: [
    { id: 'antenna', label: 'ANTENA' },
    { id: 'crown', label: 'MAHKOTA' },
    { id: 'horns', label: 'TANDUK' },
    { id: 'cat', label: 'KUCING' }
  ],
  faces: [
    { id: 'smile', label: 'SENYUM' },
    { id: 'wink', label: 'KEDIP' },
    { id: 'focus', label: 'FOKUS' },
    { id: 'cool', label: 'KEREN' }
  ]
};

const DEFAULT_SKIN = {
  bodyColor: '#4C97FF',
  eyeColor: '#38BDF8',
  arrowColor: '#EF4444',
  hat: 'antenna',
  face: 'smile'
};

let ogikSkin = { ...DEFAULT_SKIN, ...JSON.parse(localStorage.getItem('ogik_skin') || '{}') };

// generator svg robot ogik sesuai warna & aksesori
function getRobotSvg(skin) {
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

// elemen dom
const robotPreviewEl = document.getElementById('robot-preview');
const optBodyColorEl = document.getElementById('opt-body-color');
const optEyeColorEl = document.getElementById('opt-eye-color');
const optArrowColorEl = document.getElementById('opt-arrow-color');
const optHatEl = document.getElementById('opt-hat');
const optFaceEl = document.getElementById('opt-face');
const btnRandomSkin = document.getElementById('btn-random-skin');
const btnResetSkin = document.getElementById('btn-reset-skin');

// simpan & render ulang preview
function saveSkin() {
  localStorage.setItem('ogik_skin', JSON.stringify(ogikSkin));
  renderSkinControls();
}

function renderSkinControls() {
  robotPreviewEl.innerHTML = getRobotSvg(ogikSkin);

  optBodyColorEl.innerHTML = SKIN_OPTIONS.bodyColors.map(color => `
    <button class="swatch-btn ${ogikSkin.bodyColor === color ? 'active' : ''}" style="background:${color}" data-val="${color}" aria-label="${color}"></button>
  `).join('');

  optEyeColorEl.innerHTML = SKIN_OPTIONS.eyeColors.map(color => `
    <button class="swatch-btn ${ogikSkin.eyeColor === color ? 'active' : ''}" style="background:${color}" data-val="${color}" aria-label="${color}"></button>
  `).join('');

  optArrowColorEl.innerHTML = SKIN_OPTIONS.arrowColors.map(color => `
    <button class="swatch-btn ${ogikSkin.arrowColor === color ? 'active' : ''}" style="background:${color}" data-val="${color}" aria-label="${color}"></button>
  `).join('');

  optHatEl.innerHTML = SKIN_OPTIONS.hats.map(h => `
    <button class="chip-btn ${ogikSkin.hat === h.id ? 'active' : ''}" data-val="${h.id}">${h.label}</button>
  `).join('');

  optFaceEl.innerHTML = SKIN_OPTIONS.faces.map(f => `
    <button class="chip-btn ${ogikSkin.face === f.id ? 'active' : ''}" data-val="${f.id}">${f.label}</button>
  `).join('');

  optBodyColorEl.querySelectorAll('.swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => { ogikSkin.bodyColor = btn.dataset.val; saveSkin(); });
  });
  optEyeColorEl.querySelectorAll('.swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => { ogikSkin.eyeColor = btn.dataset.val; saveSkin(); });
  });
  optArrowColorEl.querySelectorAll('.swatch-btn').forEach(btn => {
    btn.addEventListener('click', () => { ogikSkin.arrowColor = btn.dataset.val; saveSkin(); });
  });
  optHatEl.querySelectorAll('.chip-btn').forEach(btn => {
    btn.addEventListener('click', () => { ogikSkin.hat = btn.dataset.val; saveSkin(); });
  });
  optFaceEl.querySelectorAll('.chip-btn').forEach(btn => {
    btn.addEventListener('click', () => { ogikSkin.face = btn.dataset.val; saveSkin(); });
  });
}

btnRandomSkin.addEventListener('click', () => {
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  ogikSkin = {
    bodyColor: pick(SKIN_OPTIONS.bodyColors),
    eyeColor: pick(SKIN_OPTIONS.eyeColors),
    arrowColor: pick(SKIN_OPTIONS.arrowColors),
    hat: pick(SKIN_OPTIONS.hats).id,
    face: pick(SKIN_OPTIONS.faces).id
  };
  saveSkin();
});

btnResetSkin.addEventListener('click', () => {
  ogikSkin = { ...DEFAULT_SKIN };
  saveSkin();
});

// jalankan halaman custom
renderSkinControls();