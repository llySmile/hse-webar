/**
 * ============================================================================
 * HSE Smart Board — Minimalist WebAR (app.js)
 * แสดงเฉพาะ 3 หัวข้อหลักที่สวยงามชัดเจน + ลูกโลก 3D หมุนได้ + เสียงเพลงประกอบ
 * ============================================================================
 */

const ASSETS_CONFIG = {
  // หากต้องการใช้ไฟล์เพลง MP3 ของคุณเอง ให้นำไปวางใน ./assets/bgm.mp3 แล้วเปลี่ยนเป็น './assets/bgm.mp3'
  customMusicMp3: null,
  // หากต้องการเปลี่ยนลายพื้นผิวลูกโลกเอง ให้ใส่พาธไฟล์รูปภาพที่นี่
  customEarthTexture: null
};

/* ============================================================================
   1. ข้อมูล 3 หัวข้อหลัก (ตรงกับบอร์ดจริง)
   ============================================================================ */
const TOPICS = {
  health: {
    tag: 'HEALTH • สุขภาพ',
    title: 'สุขภาพดีเริ่มได้ที่เรา',
    themeClass: 'theme-health',
    items: [
      '🌸 ดูแลสุขภาพกายและใจ',
      '🥗 กินอาหารที่มีประโยชน์',
      '🏃 ออกกำลังกายสม่ำเสมอ',
      '🛡️ หลีกเลี่ยงปัจจัยเสี่ยง'
    ]
  },
  safety: {
    tag: 'SAFETY • ความปลอดภัย',
    title: 'ทำงานปลอดภัย ลดความเสี่ยง',
    themeClass: 'theme-safety',
    items: [
      '⛑️ สวมอุปกรณ์ป้องกัน (PPE) ให้ถูกต้อง',
      '📋 ปฏิบัติตามกฎระเบียบ',
      '🔍 ตรวจสอบอุปกรณ์ก่อนใช้งาน',
      '📢 รายงานความเสี่ยงทันที'
    ]
  },
  environment: {
    tag: 'ENVIRONMENT • สิ่งแวดล้อม',
    title: 'รักษาสิ่งแวดล้อม เพื่อโลกของเรา',
    themeClass: 'theme-environment',
    items: [
      '⚡ ลดการใช้พลังงานและทรัพยากร',
      '♻️ ลด คัดแยก และรีไซเคิลขยะ',
      '💧 ลดการปล่อยของเสียและมลพิษ',
      '🌿 ร่วมกันดูแลธรรมชาติ'
    ]
  }
};

/* ============================================================================
   2. ระบบเสียงเพลงประกอบ (Web Audio API Melodic Ambient + รองรับไฟล์ MP3)
   ============================================================================ */
class BackgroundMusic {
  constructor() {
    this.isPlaying = false;
    this.userMuted = false;
    this.ctx = null;
    this.masterGain = null;
    this.timerId = null;
    this.step = 0;
    this.audioEl = null;
  }

  ensureAudio() {
    if (ASSETS_CONFIG.customMusicMp3) {
      if (!this.audioEl) {
        this.audioEl = new Audio(ASSETS_CONFIG.customMusicMp3);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.45;
      }
      return;
    }

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.32;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playSoftNote(freq, duration, volume, type = 'sine', delay = 0) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  scheduleNextBar() {
    if (!this.isPlaying) return;

    // คอร์ดโทนอบอุ่น สดใส (Cmaj7 -> Am7 -> Fmaj7 -> G6)
    const progression = [
      { chord: [261.63, 329.63, 392.0, 493.88], melody: [523.25, 659.25, 783.99, 659.25] },
      { chord: [220.0, 261.63, 329.63, 392.0], melody: [440.0, 523.25, 659.25, 523.25] },
      { chord: [174.61, 220.0, 261.63, 329.63], melody: [523.25, 587.33, 659.25, 440.0] },
      { chord: [196.0, 246.94, 293.66, 329.63], melody: [392.0, 493.88, 587.33, 659.25] }
    ];

    const bar = progression[this.step % progression.length];
    this.step++;

    // เล่นคอร์ดแพดนุ่มๆ
    bar.chord.forEach((f) => this.playSoftNote(f, 2.5, 0.065, 'sine', 0));
    // เล่นโน้ตทำนองไพเราะคลอเบาๆ
    bar.melody.forEach((f, idx) => this.playSoftNote(f, 0.75, 0.085, 'triangle', idx * 0.58));

    this.timerId = setTimeout(() => this.scheduleNextBar(), 2400);
  }

  start() {
    if (this.isPlaying) return;
    this.ensureAudio();
    this.userMuted = false;

    if (this.audioEl) {
      this.audioEl.play().then(() => {
        this.isPlaying = true;
        updateMusicButtonUI();
      }).catch(() => {});
      return;
    }

    if (!this.ctx) return;
    this.isPlaying = true;
    updateMusicButtonUI();
    this.scheduleNextBar();
  }

  stop(byUser = false) {
    this.isPlaying = false;
    if (byUser) this.userMuted = true;
    clearTimeout(this.timerId);
    if (this.audioEl) {
      this.audioEl.pause();
    }
    updateMusicButtonUI();
  }

  toggle() {
    if (this.isPlaying) this.stop(true);
    else this.start();
  }
}

const bgm = new BackgroundMusic();

function updateMusicButtonUI() {
  const btn = document.getElementById('btn-toggle-music');
  const icon = document.getElementById('music-icon');
  const label = document.getElementById('music-label');
  if (!btn) return;

  btn.classList.toggle('playing', bgm.isPlaying);
  btn.setAttribute('aria-pressed', String(bgm.isPlaying));
  if (icon) icon.textContent = bgm.isPlaying ? '🎶' : '🎵';
  if (label) label.textContent = bgm.isPlaying ? 'กำลังเล่นเพลง (กดเพื่อปิด)' : 'เปิดเพลงประกอบ';
}

/* ============================================================================
   3. วาดกราฟิกหัวข้อ 3D และพื้นผิวลูกโลกความละเอียดสูง
   ============================================================================ */
function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function applyCanvasTexture(entityEl, canvas, transparent = true) {
  if (!entityEl) return;
  const setTex = () => {
    const mesh = entityEl.getObject3D('mesh');
    if (!mesh) return;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    mesh.material.map = tex;
    mesh.material.transparent = transparent;
    mesh.material.needsUpdate = true;
  };
  if (entityEl.hasLoaded && entityEl.getObject3D('mesh')) setTex();
  else entityEl.addEventListener('loaded', setTex, { once: true });
}

/* ป้ายหัวข้อใหญ่ด้านบน */
function buildMainHeaderTexture(entityEl) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 168;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, c.width, 0);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.5, '#1e293b');
  grad.addColorStop(1, '#064e3b');

  drawRoundedRect(ctx, 10, 10, c.width - 20, c.height - 20, 40);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 5;
  ctx.strokeStyle = '#fbbf24';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 50px Prompt, sans-serif';
  ctx.fillText('HSE : Health • Safety • Environment', c.width / 2, 66);

  ctx.fillStyle = '#fde68a';
  ctx.font = '600 24px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText('สุขภาพดี • ทำงานปลอดภัย • ใส่ใจสิ่งแวดล้อม', c.width / 2, 118);

  applyCanvasTexture(entityEl, c, true);
}

/* ป้ายหัวข้อ 3 ข้อ (สวยงาม ชัดเจน อ่านง่าย) */
function buildTopicCardTexture(entityEl, { number, icon, title, subtitle, c1, c2, border }) {
  const c = document.createElement('canvas');
  c.width = 720;
  c.height = 340;
  const ctx = c.getContext('2d');

  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 8;

  const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);

  drawRoundedRect(ctx, 18, 18, c.width - 36, c.height - 36, 48);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.lineWidth = 7;
  ctx.strokeStyle = border;
  ctx.stroke();

  // แถบหมายเลขหัวข้อด้านบนซ้าย
  drawRoundedRect(ctx, 48, 44, 154, 48, 24);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 24px "Noto Sans Thai", Prompt, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`หัวข้อที่ ${number}`, 125, 69);

  // ไอคอนขวาบน
  ctx.font = '56px sans-serif';
  ctx.fillText(icon, c.width - 96, 76);

  // ชื่อหัวข้อหลักภาษาอังกฤษตัวใหญ่ชัดเจน
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.font = '800 72px Prompt, sans-serif';
  ctx.fillText(title, 50, 168);

  // ชื่อหัวข้อภาษาไทย (ปรับขนาดอัตโนมัติไม่ให้ล้นขอบการ์ด)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  let subSize = 36;
  ctx.font = `700 ${subSize}px "Noto Sans Thai", Prompt, sans-serif`;
  while (ctx.measureText(subtitle).width > 610 && subSize > 24) {
    subSize -= 2;
    ctx.font = `700 ${subSize}px "Noto Sans Thai", Prompt, sans-serif`;
  }
  ctx.fillText(subtitle, 50, 240);

  // แถบบอกให้แตะ
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = '500 22px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText('แตะเพื่อดูรายละเอียดหัวข้อ 👆', 50, 286);

  applyCanvasTexture(entityEl, c, true);
}

/* วาดพื้นผิวลูกโลกความละเอียดสูง (1024x512) สำหรับโมเดลโลก 3D หมุนได้ */
function buildEarthGlobeTexture(entityEl) {
  if (ASSETS_CONFIG.customEarthTexture) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      c.getContext('2d').drawImage(img, 0, 0);
      applyCanvasTexture(entityEl, c, false);
    };
    img.src = ASSETS_CONFIG.customEarthTexture;
    return;
  }

  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');

  // มหาสมุทรสีฟ้าไล่เฉดสวยงาม
  const ocean = ctx.createLinearGradient(0, 0, 0, c.height);
  ocean.addColorStop(0, '#7dd3fc');
  ocean.addColorStop(0.14, '#0ea5e9');
  ocean.addColorStop(0.5, '#0284c7');
  ocean.addColorStop(0.86, '#0369a1');
  ocean.addColorStop(1, '#7dd3fc');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, c.width, c.height);

  // ขั้วโลกเหนือ-ใต้สีขาวนวล
  ctx.fillStyle = 'rgba(248, 250, 252, 0.88)';
  ctx.fillRect(0, 0, c.width, 34);
  ctx.fillRect(0, c.height - 34, c.width, 34);

  // วาดทวีปสีเขียวสดใสและมีแสงเงาชายฝั่ง
  const drawContinent = (points, fillCol) => {
    ctx.save();
    ctx.beginPath();
    points.forEach(([px, py], i) => {
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.shadowColor = 'rgba(186, 230, 253, 0.65)';
    ctx.shadowBlur = 14;
    ctx.fillStyle = fillCol;
    ctx.fill();
    ctx.restore();
  };

  // ทวีปอเมริกาเหนือ-ใต้
  drawContinent([[130, 95], [250, 82], [290, 155], [225, 225], [160, 200]], '#22c55e');
  drawContinent([[230, 255], [305, 285], [275, 425], [225, 405], [205, 315]], '#16a34a');

  // ทวีปยุโรป-แอฟริกา
  drawContinent([[470, 90], [585, 85], [600, 170], [480, 175]], '#4ade80');
  drawContinent([[475, 195], [600, 195], [635, 285], [565, 405], [505, 365], [460, 260]], '#22c55e');

  // ทวีปเอเชีย-ออสเตรเลีย
  drawContinent([[600, 88], [865, 95], [910, 195], [815, 265], [670, 250], [595, 175]], '#22c55e');
  drawContinent([[805, 315], [915, 325], [900, 410], [800, 395]], '#4ade80');

  // เกาะเล็กและหมู่เกาะเอเชียตะวันออกเฉียงใต้
  ctx.fillStyle = '#4ade80';
  [[760, 278, 24, 12], [820, 285, 28, 11], [355, 145, 22, 16]].forEach(([x, y, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // หมู่เมฆสีขาวบางๆ ให้โลกดูมีชีวิตชีวา
  ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
  for (let i = 0; i < 14; i++) {
    const cx = (i * 89 + 45) % 1024;
    const cy = 65 + (i % 5) * 82;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 52 + (i % 3) * 18, 12, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  applyCanvasTexture(entityEl, c, false);
}

/* ============================================================================
   4. สถานะของแอป & การเปิด Modal หัวข้อทั้ง 3 ข้อ
   ============================================================================ */
const appState = {
  demoMode: false,
  activeModal: false,
  lastTapTime: 0
};

function openTopicModal(topicKey) {
  const data = TOPICS[topicKey];
  if (!data) return;

  const header = document.getElementById('topic-modal-header');
  const tag = document.getElementById('topic-modal-tag');
  const title = document.getElementById('topic-modal-title');
  const list = document.getElementById('topic-modal-list');

  header.className = `modal-header ${data.themeClass}`;
  tag.textContent = data.tag;
  title.textContent = data.title;
  list.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');

  document.getElementById('modal-backdrop')?.classList.remove('hidden');
  document.getElementById('modal-topic')?.classList.remove('hidden');
  appState.activeModal = true;
}

function closeTopicModal() {
  document.getElementById('modal-backdrop')?.classList.add('hidden');
  document.getElementById('modal-topic')?.classList.add('hidden');
  appState.activeModal = false;
}

/* ============================================================================
   5. โหมดรูปบอร์ดจริง (Board Preview Mode)
   ============================================================================ */
function fitBoardToViewport() {
  if (!appState.demoMode) return;
  const targetEl = document.getElementById('ar-target');
  if (!targetEl) return;
  const aspect = window.innerWidth / window.innerHeight;
  const distZ = aspect < 0.85 ? -1.42 : aspect < 1.25 ? -1.12 : -0.92;
  targetEl.setAttribute('position', `0 -0.02 ${distZ}`);
}

function enableBoardPreviewMode() {
  appState.demoMode = true;
  document.body.classList.add('board-preview-active');
  document.getElementById('error-overlay')?.classList.add('hidden');
  document.getElementById('loading-overlay')?.classList.add('hidden');
  document.getElementById('scanning-overlay')?.classList.add('hidden');

  const statusPill = document.getElementById('tracking-pill');
  const statusText = document.getElementById('status-text');
  const toggleBtn = document.getElementById('btn-toggle-board-mode');
  statusPill?.classList.add('found');
  if (statusText) statusText.textContent = 'โหมดบอร์ดจริง 3D';
  if (toggleBtn) {
    toggleBtn.classList.add('active');
    toggleBtn.textContent = '📷 กลับไปใช้กล้อง AR';
  }

  const targetEl = document.getElementById('ar-target');
  document.getElementById('board-backdrop-plane')?.setAttribute('visible', 'true');

  if (targetEl) {
    targetEl.removeAttribute('mindar-image-target');
    fitBoardToViewport();
    targetEl.setAttribute('scale', '1 1 1');
    targetEl.object3D.visible = true;
  }
}

function setupParallaxTilt() {
  const targetEl = document.getElementById('ar-target');
  if (!targetEl) return;
  let dragging = false;
  let startX = 0, startY = 0;

  window.addEventListener('pointerdown', (e) => {
    if (!appState.demoMode || appState.activeModal) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging || !appState.demoMode || appState.activeModal) return;
    const rotY = Math.max(-14, Math.min(14, (e.clientX - startX) * 0.04));
    const rotX = Math.max(-10, Math.min(10, (e.clientY - startY) * 0.04));
    targetEl.setAttribute('rotation', `${rotX} ${rotY} 0`);
  });

  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    if (appState.demoMode) targetEl.setAttribute('rotation', '0 0 0');
  });
}

/* ============================================================================
   6. เริ่มต้นการทำงานทั้งหมด
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // สร้าง Texture หัวข้อ 3 ข้อ + หัวข้อหลัก + ลูกโลก 3D หมุนได้
  buildMainHeaderTexture(document.getElementById('main-header-plane'));

  buildTopicCardTexture(document.getElementById('card-health-plane'), {
    number: 1,
    icon: '❤️',
    title: 'Health',
    subtitle: 'สุขภาพดีเริ่มได้ที่เรา',
    c1: '#e11d48',
    c2: '#fb7185',
    border: '#fecdd3'
  });

  buildTopicCardTexture(document.getElementById('card-safety-plane'), {
    number: 2,
    icon: '⛑️',
    title: 'Safety',
    subtitle: 'ทำงานปลอดภัย ลดความเสี่ยง',
    c1: '#d97706',
    c2: '#f59e0b',
    border: '#fef08a'
  });

  buildTopicCardTexture(document.getElementById('card-env-plane'), {
    number: 3,
    icon: '🌿',
    title: 'Environment',
    subtitle: 'รักษาสิ่งแวดล้อม เพื่อโลกของเรา',
    c1: '#059669',
    c2: '#10b981',
    border: '#a7f3d0'
  });

  buildEarthGlobeTexture(document.getElementById('earth-globe-sphere'));

  setupParallaxTilt();
  window.addEventListener('resize', fitBoardToViewport);

  // เล่นเพลงอัตโนมัติเมื่อผู้ใช้แตะหน้าจอครั้งแรก (ยกเว้นปุ่มเปิด/ปิดเพลงเอง)
  const autoStartMusicOnce = (e) => {
    if (e.target && e.target.closest && e.target.closest('#btn-toggle-music')) {
      window.removeEventListener('pointerdown', autoStartMusicOnce);
      return;
    }
    if (!bgm.userMuted && !bgm.isPlaying) bgm.start();
    window.removeEventListener('pointerdown', autoStartMusicOnce);
  };
  window.addEventListener('pointerdown', autoStartMusicOnce, { passive: true });

  // MindAR Events
  const sceneEl = document.getElementById('ar-scene');
  const targetEl = document.getElementById('ar-target');
  const loadingOverlay = document.getElementById('loading-overlay');
  const scanningOverlay = document.getElementById('scanning-overlay');
  const errorOverlay = document.getElementById('error-overlay');
  const statusPill = document.getElementById('tracking-pill');
  const statusText = document.getElementById('status-text');

  if (sceneEl) {
    sceneEl.addEventListener('arReady', () => {
      if (appState.demoMode) return;
      loadingOverlay?.classList.add('hidden');
      scanningOverlay?.classList.remove('hidden');
    });

    sceneEl.addEventListener('arError', () => {
      if (appState.demoMode) return;
      loadingOverlay?.classList.add('hidden');
      scanningOverlay?.classList.add('hidden');
      errorOverlay?.classList.remove('hidden');
    });
  }

  setTimeout(() => {
    if (!appState.demoMode && loadingOverlay && !loadingOverlay.classList.contains('hidden')) {
      loadingOverlay.classList.add('hidden');
      scanningOverlay?.classList.remove('hidden');
    }
  }, 8500);

  if (targetEl) {
    targetEl.addEventListener('targetFound', () => {
      if (appState.demoMode) return;
      document.getElementById('board-backdrop-plane')?.setAttribute('visible', 'false');
      scanningOverlay?.classList.add('hidden');
      statusPill?.classList.add('found');
      if (statusText) statusText.textContent = 'เชื่อมต่อบอร์ด HSE แล้ว ✓';
    });

    targetEl.addEventListener('targetLost', () => {
      if (appState.demoMode) return;
      scanningOverlay?.classList.remove('hidden');
      statusPill?.classList.remove('found');
      if (statusText) statusText.textContent = 'กำลังค้นหาบอร์ด...';
    });
  }

  // แตะ 1 ใน 3 หัวข้อผ่าน Raycaster
  document.querySelectorAll('.clickable[data-topic]').forEach((el) => {
    el.addEventListener('click', () => {
      const now = Date.now();
      if (now - appState.lastTapTime < 300 || appState.activeModal) return;
      appState.lastTapTime = now;
      openTopicModal(el.getAttribute('data-topic'));
    });
  });

  // ปุ่มควบคุมต่างๆ
  document.getElementById('btn-toggle-music')?.addEventListener('click', (e) => {
    e.stopPropagation();
    bgm.toggle();
  });

  document.getElementById('btn-toggle-board-mode')?.addEventListener('click', () => {
    if (appState.demoMode) window.location.reload();
    else enableBoardPreviewMode();
  });

  document.getElementById('btn-loading-preview')?.addEventListener('click', enableBoardPreviewMode);
  document.getElementById('btn-demo-mode')?.addEventListener('click', enableBoardPreviewMode);
  document.getElementById('btn-retry-ar')?.addEventListener('click', () => window.location.reload());

  document.getElementById('btn-close-modal')?.addEventListener('click', closeTopicModal);
  document.getElementById('btn-ok-modal')?.addEventListener('click', closeTopicModal);
  document.getElementById('modal-backdrop')?.addEventListener('click', closeTopicModal);
});
