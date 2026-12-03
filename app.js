/**
 * ============================================================================
 * HSE Smart Board — Interactive WebAR Application (app.js)
 * เทคโนโลยี: HTML5 + CSS3 + Vanilla JS + A-Frame v1.5.0 + MindAR.js
 * ============================================================================
 *
 * [คู่มือการเปลี่ยนไฟล์ Assets ภายนอก]
 * โดยค่าเริ่มต้น โปรเจกต์นี้สร้างภาพพื้นผิว (Procedural Canvas Textures) และเสียงสังเคราะห์
 * ผ่านโค้ด 100% เพื่อให้เปิดใช้งานได้ทันทีโดยไม่ต้องรอโหลดไฟล์รูปหรือเสียงภายนอก
 *
 * หากคุณต้องการเปลี่ยนเป็นไฟล์รูปภาพ / โมเดล 3D (.glb) ขององค์กรคุณเอง:
 * 1. นำไฟล์ไปวางในโฟลเดอร์ ./assets/ (เช่น ./assets/mascot-sprite.png, ./assets/eco-tree.glb)
 * 2. ระบุพาธไฟล์ในออบเจกต์ ASSETS_CONFIG ด้านล่างนี้
 * 3. สำหรับโมเดล .glb ในโซน Environment ให้เพิ่ม <a-asset-item> ใน index.html
 *    และเปลี่ยนในกลุ่ม #eco-globe-group เป็น gltf-model="#custom-tree-glb"
 * ============================================================================
 */

const ASSETS_CONFIG = {
  // เปลี่ยนเป็น './assets/header-banner.png' หากมีรูปป้ายหัวข้อที่ออกแบบเอง (แนะนำขนาด 1024x180 px)
  customHeaderPng: null,

  // เปลี่ยนเป็น './assets/mascot-sprite.png' หากมีภาพมาสคอต PNG พื้นหลังโปร่งใส (แนะนำ 512x560 px)
  customMascotPng: null,

  // เปลี่ยนเป็น './assets/earth-texture.jpg' หากมี Texture ลูกโลกที่ต้องการใช้เอง
  customGlobeTexture: null,

  // เปลี่ยนเป็น './assets/autumn-leaf.png' หากมีรูปใบไม้ PNG พื้นหลังโปร่งใส
  customLeafPng: null,
};

/* ============================================================================
   1. ข้อมูลคอนเทนต์ภาษาไทย (Health, Quiz, Voice Scripts)
   ============================================================================ */
const HEALTH_TIPS = {
  food: {
    title: '🥗 โภชนาการสมดุลด้วยสูตร 2 : 1 : 1',
    items: [
      'แบ่งจานอาหารเป็น 4 ส่วน: ผักหลากสี 2 ส่วน + ข้าว/แป้งไม่ขัดสี 1 ส่วน + โปรตีนคุณภาพดี 1 ส่วน',
      'ดื่มน้ำสะอาดให้ได้วันละ 1.5 - 2 ลิตร (ประมาณ 8 แก้ว) เพื่อช่วยระบบเผาผลาญและลดอาการอ่อนล้า',
      'ลดหวาน มัน เค็ม เลี่ยงเครื่องดื่มน้ำตาลสูงในช่วงบ่ายเพื่อป้องกันภาวะน้ำตาลตกและง่วงซึม'
    ],
    tip: '💡 เคล็ดลับ: พกขวดน้ำประจำโต๊ะทำงานและตั้งเป้าดื่มให้หมดก่อนเลิกงาน!'
  },
  exercise: {
    title: '🏃 ขยับร่างกาย & ถนอมสายตาต้านออฟฟิศซินโดรม',
    items: [
      'ลุกขึ้นยืดเหยียดกล้ามเนื้อคอ บ่า ไหล่ และหลัง ทุกๆ 50-60 นาทีที่นั่งทำงานหน้าคอมพิวเตอร์',
      'ใช้กฎ 20-20-20: ทุก 20 นาที ให้พักสายตามองวัตถุที่อยู่ไกล 20 ฟุต (6 เมตร) นาน 20 วินาที',
      'สะสมการออกกำลังกายระดับปานกลาง เช่น เดินเร็ว ปั่นจักรยาน อย่างน้อย 150 นาทีต่อสัปดาห์'
    ],
    tip: '💡 เคล็ดลับ: ลองเดินขึ้น-ลงบันได 1-2 ชั้นแทนการใช้ลิฟต์ในแต่ละวัน'
  },
  mental: {
    title: '🧘 ดูแลใจให้แข็งแรง (Mental Wellness)',
    items: [
      'ฝึกหายใจคลายเครียดแบบ 4-7-8 (สูดลมหายใจ 4 วิ • กลั้น 7 วิ • ผ่อนออกช้าๆ 8 วิ) เมื่อรู้สึกกดดัน',
      'นอนหลับพักผ่อนให้มีคุณภาพ 7-8 ชั่วโมงต่อคืน งดจอมือถือก่อนนอนอย่างน้อย 30 นาที',
      'สื่อสารเปิดใจกับเพื่อนร่วมงานหรือผู้เชี่ยวชาญเมื่อรู้สึกเหนื่อยล้า ไม่เก็บความเครียดไว้คนเดียว'
    ],
    tip: '💡 เคล็ดลับ: ชื่นชมความสำเร็จเล็กๆ ของตัวเองในทุกเย็นก่อนเลิกงาน'
  }
};

const QUIZ_QUESTIONS = [
  {
    zone: 'HEALTH',
    question: 'กฎ "20-20-20" ในการทำงานหน้าคอมพิวเตอร์ช่วยดูแลสุขภาพด้านใดมากที่สุด?',
    options: [
      'A. ลดอาการตาล้าและถนอมสายตา',
      'B. เพิ่มความเร็วในการพิมพ์งาน',
      'C. ช่วยให้กระดูกข้อมือแข็งแรงขึ้น',
      'D. ลดปริมาณแคลอรี่หลังมื้อเที่ยง'
    ],
    correctIndex: 0,
    explain: 'ถูกต้อง! ทุกๆ 20 นาที ควรมองออกไปไกล 20 ฟุต นาน 20 วินาที เพื่อให้กล้ามเนื้อตาได้ผ่อนคลาย'
  },
  {
    zone: 'SAFETY',
    question: 'ก่อนเข้าปฏิบัติงานในพื้นที่เสี่ยงอันตราย สิ่งสำคัญลำดับแรกที่ต้องทำตามหลัก PPE Ready Check คือข้อใด?',
    options: [
      'A. รีบเข้าพื้นที่ให้เร็วที่สุดเพื่อประหยัดเวลา',
      'B. ตรวจสอบและสวมใส่อุปกรณ์ PPE ให้ครบถ้วนและสมบูรณ์',
      'C. ถอดถุงมือออกเพื่อให้หยิบจับอุปกรณ์สะดวกขึ้น',
      'D. ใช้เสื้อผ้าธรรมดาแทนเสื้อสะท้อนแสงในที่มืด'
    ],
    correctIndex: 1,
    explain: 'เยี่ยมมาก! การตรวจเช็กหมวกนิรภัย แว่นตา เสื้อสะท้อนแสง และถุงมือให้พร้อมใช้งาน ช่วยลดอุบัติเหตุได้เป็นศูนย์'
  },
  {
    zone: 'ENVIRONMENT',
    question: 'การปรับอุณหภูมิเครื่องปรับอากาศในสำนักงานที่ช่วยประหยัดไฟและเหมาะสมต่อสุขภาพที่สุดคือเท่าใด?',
    options: [
      'A. 18 °C ตลอดทั้งวัน',
      'B. 20 °C พร้อมเปิดหน้าต่างระบายอากาศ',
      'C. 25 - 26 °C ร่วมกับการใช้พัดลมช่วยหมุนเวียนอากาศ',
      'D. 30 °C แล้วเปิดเครื่องทำความชื้น'
    ],
    correctIndex: 2,
    explain: 'ถูกต้อง! อุณหภูมิ 25-26 °C ช่วยลดการใช้พลังงานไฟฟ้าได้มากกว่า 10-15% ต่อปีและประหยัดค่าไฟได้อย่างยั่งยืน'
  }
];

const VOICE_SCRIPTS = {
  overview: 'ยินดีต้อนรับสู่บอร์ดนิทรรศการอัจฉริยะ เอช เอส อี สมาร์ตบอร์ด สามารถแตะสำรวจทั้ง 3 โซน ได้แก่ สุขภาพ ความปลอดภัย สิ่งแวดล้อม และมินิเกมควิซ เพื่อรับเกียรติบัตร เอช เอส อี แชมเปียน ได้เลยครับ',
  health: 'โซนสุขภาพที่ดี เริ่มต้นง่ายๆ ด้วยการทานอาหารสูตร 2 ต่อ 1 ต่อ 1 ดื่มน้ำให้เพียงพอ พักสายตาตามกฎ 20 20 20 และดูแลสุขภาพจิตให้ผ่อนคลายทุกวันครับ',
  safety: 'โซนความปลอดภัย Zero Accident อย่าลืมเช็กความพร้อมอุปกรณ์ พีพีอี ทั้งหมวกนิรภัย แว่นตา เสื้อสะท้อนแสง และถุงมือก่อนเริ่มปฏิบัติงานทุกครั้งนะครับ',
  environment: 'โซนสิ่งแวดล้อมยั่งยืน เพียงพกแก้วส่วนตัว ปิดน้ำให้สนิท และปรับแอร์ 25 องศาเซลเซียส คุณก็ช่วยโลกเราลดก๊าซคาร์บอนไดออกไซด์ได้มหาศาลแล้วครับ',
  quiz: 'มาทดสอบความรู้ เอช เอส อี ควิซ ชาเลนจ์ 3 ข้อสั้นๆ เพื่อชิงเกียรติบัตร เอช เอส อี แชมเปียน กันครับ',
  certificate: 'ขอแสดงความยินดีด้วยครับ คุณคือ เอช เอส อี แชมเปียน ตัวจริง ที่ใส่ใจทั้งสุขภาพ ความปลอดภัย และสิ่งแวดล้อม'
};

/* ============================================================================
   2. ระบบเสียงเอฟเฟกต์ (Web Audio API) & เสียงพากย์ไทย (Web Speech API)
   ============================================================================ */
class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  tone(freq, duration = 0.12, type = 'sine', volume = 0.14, delay = 0) {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTap() {
    this.tone(620, 0.09, 'triangle', 0.12);
    this.tone(880, 0.09, 'sine', 0.08, 0.04);
  }

  playFound() {
    this.tone(523.25, 0.14, 'sine', 0.12, 0);
    this.tone(659.25, 0.14, 'sine', 0.12, 0.08);
    this.tone(783.99, 0.22, 'sine', 0.14, 0.16);
  }

  playCheck(isChecked = true) {
    if (isChecked) {
      this.tone(587.33, 0.09, 'triangle', 0.12, 0);
      this.tone(880, 0.14, 'sine', 0.13, 0.06);
    } else {
      this.tone(440, 0.08, 'sine', 0.08, 0);
    }
  }

  playCorrect() {
    this.tone(523.25, 0.12, 'triangle', 0.13, 0);
    this.tone(659.25, 0.12, 'triangle', 0.13, 0.09);
    this.tone(1046.5, 0.26, 'sine', 0.15, 0.18);
  }

  playWrong() {
    this.tone(310, 0.15, 'sawtooth', 0.08, 0);
    this.tone(240, 0.22, 'sawtooth', 0.08, 0.12);
  }

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.tone(n, 0.28, 'triangle', 0.13, idx * 0.085);
    });
  }

  playShutter() {
    this.tone(1200, 0.04, 'square', 0.08, 0);
    this.tone(700, 0.06, 'triangle', 0.09, 0.045);
  }
}

const sfx = new SoundEngine();

const voiceState = {
  speaking: false
};

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  voiceState.speaking = false;
  const btn = document.getElementById('btn-voice-narration');
  const label = document.getElementById('voice-label');
  if (btn) {
    btn.classList.remove('is-speaking');
    btn.setAttribute('aria-pressed', 'false');
  }
  if (label) label.textContent = 'ฟังเสียงพากย์';
}

function speakThai(text) {
  if (!('speechSynthesis' in window)) {
    showToast('อุปกรณ์นี้ไม่รองรับระบบเสียงพากย์อัตโนมัติ');
    return;
  }

  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'th-TH';
  utter.rate = 1.02;
  utter.pitch = 1.03;

  const voices = window.speechSynthesis.getVoices();
  const thaiVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('th'));
  if (thaiVoice) utter.voice = thaiVoice;

  const btn = document.getElementById('btn-voice-narration');
  const label = document.getElementById('voice-label');

  utter.onstart = () => {
    voiceState.speaking = true;
    if (btn) {
      btn.classList.add('is-speaking');
      btn.setAttribute('aria-pressed', 'true');
    }
    if (label) label.textContent = 'กำลังพากย์...';
  };

  utter.onend = utter.onerror = () => {
    stopSpeaking();
  };

  window.speechSynthesis.speak(utter);
}

/* ============================================================================
   3. ฟังก์ชันช่วยวาด Canvas Texture ความละเอียดสูงสำหรับวัตถุ 3D ใน A-Frame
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

function applyCanvasTextureToEntity(entityEl, canvas, options = {}) {
  if (!entityEl) return;
  const setTex = () => {
    const mesh = entityEl.getObject3D('mesh');
    if (!mesh) return;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;

    mesh.material.map = tex;
    mesh.material.transparent = options.transparent !== undefined ? options.transparent : true;
    mesh.material.needsUpdate = true;
  };

  if (entityEl.hasLoaded && entityEl.getObject3D('mesh')) {
    setTex();
  } else {
    entityEl.addEventListener('loaded', setTex, { once: true });
  }
}

function applyImageTextureOrFallback(entityEl, imagePath, fallbackDrawFn) {
  if (imagePath) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      c.getContext('2d').drawImage(img, 0, 0);
      applyCanvasTextureToEntity(entityEl, c);
    };
    img.onerror = () => fallbackDrawFn();
    img.src = imagePath;
  } else {
    fallbackDrawFn();
  }
}

/* สร้างป้าย 3D Header "HSE Smart Board" */
function createHeaderBannerTexture(entityEl) {
  applyImageTextureOrFallback(entityEl, ASSETS_CONFIG.customHeaderPng, () => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 180;
    const ctx = c.getContext('2d');

    // พื้นหลังไล่เฉดสีน้ำเงินเข้ม-มรกต
    const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(0.5, '#1e293b');
    grad.addColorStop(1, '#064e3b');

    drawRoundedRect(ctx, 8, 8, c.width - 16, c.height - 16, 36);
    ctx.fillStyle = grad;
    ctx.fill();

    // เส้นขอบเรืองแสงสีทอง
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();

    // จุดสัญลักษณ์ H S E ด้านซ้าย
    const dots = [
      { x: 76, color: '#fb7185', label: 'H' },
      { x: 132, color: '#fbbf24', label: 'S' },
      { x: 188, color: '#34d399', label: 'E' }
    ];
    dots.forEach((d) => {
      ctx.beginPath();
      ctx.arc(d.x, 90, 22, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 24px Prompt, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(d.label, d.x, 92);
    });

    // ข้อความหลัก HSE Smart Board
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 54px Prompt, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('HSE Smart Board', 240, 72);

    // ข้อความรองภาษาไทย
    ctx.fillStyle = '#fde68a';
    ctx.font = '600 25px "Noto Sans Thai", Prompt, sans-serif';
    ctx.fillText('นิทรรศการอัจฉริยะ • สุขภาพ ความปลอดภัย สิ่งแวดล้อม', 242, 128);

    applyCanvasTextureToEntity(entityEl, c);
  });
}

/* สร้างปุ่ม 3D CTA เรืองแสงนำสายตาสำหรับทั้ง 3 โซน */
function createZoneButtonTexture(entityEl, title, subtitle, bg1, bg2, borderColor) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 140;
  const ctx = c.getContext('2d');

  // เงาเรืองแสงรอบปุ่ม
  ctx.shadowColor = borderColor;
  ctx.shadowBlur = 18;

  const grad = ctx.createLinearGradient(0, 0, c.width, 0);
  grad.addColorStop(0, bg1);
  grad.addColorStop(1, bg2);

  drawRoundedRect(ctx, 14, 14, c.width - 28, c.height - 28, 48);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.lineWidth = 4;
  ctx.strokeStyle = borderColor;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 34px Prompt, sans-serif';
  ctx.fillText(title, c.width / 2, 54);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 24px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText(subtitle, c.width / 2, 95);

  applyCanvasTextureToEntity(entityEl, c);
}

/* สร้างปุ่มมุมขวาบน DID YOU KNOW? */
function createQuizBadgeTexture(entityEl) {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 240;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
  grad.addColorStop(0, '#0284c7');
  grad.addColorStop(1, '#2563eb');

  drawRoundedRect(ctx, 14, 14, c.width - 28, c.height - 28, 44);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 6;
  ctx.strokeStyle = '#fde047';
  ctx.stroke();

  // ป้ายบนสีเหลือง
  drawRoundedRect(ctx, 68, 32, 344, 52, 26);
  ctx.fillStyle = '#fde047';
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 28px Prompt, sans-serif';
  ctx.fillText('💡 DID YOU KNOW?', c.width / 2, 59);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 36px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText('HSE Quiz Challenge', c.width / 2, 132);

  ctx.fillStyle = '#bae6fd';
  ctx.font = '600 24px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText('แตะเพื่อเล่นเกม 3 ข้อ 👆', c.width / 2, 180);

  applyCanvasTextureToEntity(entityEl, c);
}

/* สร้าง Texture ลูกโลกสีเขียว-ฟ้า สำหรับโมเดลโซน Environment */
function createEcoGlobeTexture(entityEl) {
  applyImageTextureOrFallback(entityEl, ASSETS_CONFIG.customGlobeTexture, () => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');

    // พื้นมหาสมุทรสีฟ้าใส
    const ocean = ctx.createLinearGradient(0, 0, 0, c.height);
    ocean.addColorStop(0, '#0ea5e9');
    ocean.addColorStop(0.5, '#0284c7');
    ocean.addColorStop(1, '#0369a1');
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, c.width, c.height);

    // วาดทวีปสีเขียวมรกตแบบ Stylized
    const continents = [
      { x: 95, y: 85, rx: 52, ry: 34, rot: 0.2 },
      { x: 135, y: 155, rx: 32, ry: 48, rot: -0.3 },
      { x: 265, y: 78, rx: 68, ry: 38, rot: 0.1 },
      { x: 280, y: 148, rx: 42, ry: 44, rot: 0.25 },
      { x: 385, y: 92, rx: 58, ry: 36, rot: -0.15 },
      { x: 410, y: 175, rx: 34, ry: 22, rot: 0.1 }
    ];
    ctx.fillStyle = '#22c55e';
    continents.forEach((ct) => {
      ctx.save();
      ctx.translate(ct.x, ct.y);
      ctx.rotate(ct.rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, ct.rx, ct.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // เมฆจางๆ
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.ellipse((i * 71 + 40) % 512, 36 + (i % 4) * 50, 38, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    applyCanvasTextureToEntity(entityEl, c, { transparent: false });
  });
}

/* ============================================================================
   4. A-Frame Custom Components (ต้องลงทะเบียนก่อน <a-scene> เริ่มทำงาน)
   ============================================================================ */

/* [Component 1] เอฟเฟกต์ใบไม้ฤดูใบไม้ร่วงสีส้ม-ทองร่วงเบาๆ ด้านบน */
AFRAME.registerComponent('autumn-leaves', {
  schema: {
    count: { type: 'int', default: 24 },
    width: { type: 'number', default: 1.2 },
    height: { type: 'number', default: 0.9 },
    depth: { type: 'number', default: 0.25 }
  },

  init: function () {
    this.leaves = [];

    const createLeafMaterial = (hexColor) => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');

      // วาดใบเมเปิล/ใบไม้ฤดูใบไม้ร่วงแบบเวกเตอร์
      ctx.translate(32, 32);
      ctx.fillStyle = hexColor;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.quadraticCurveTo(22, -8, 16, 12);
      ctx.quadraticCurveTo(6, 22, 0, 22);
      ctx.quadraticCurveTo(-6, 22, -16, 12);
      ctx.quadraticCurveTo(-22, -8, 0, -24);
      ctx.fill();

      // เส้นกลางใบ
      ctx.strokeStyle = 'rgba(255, 251, 235, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(0, 26);
      ctx.stroke();

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false
      });
    };

    const palette = ['#f97316', '#f59e0b', '#fbbf24', '#ea580c', '#fb923c'];
    const materials = palette.map((col) => createLeafMaterial(col));
    const geo = new THREE.PlaneGeometry(0.042, 0.042);

    const buildLeaves = () => {
      for (let i = 0; i < this.data.count; i++) {
        const mesh = new THREE.Mesh(geo, materials[i % materials.length]);
        const startX = (Math.random() - 0.5) * this.data.width;
        const startY = Math.random() * this.data.height - this.data.height * 0.2;
        const startZ = (Math.random() - 0.5) * this.data.depth;

        mesh.position.set(startX, startY, startZ);
        const s = 0.7 + Math.random() * 0.65;
        mesh.scale.set(s, s, s);

        this.el.object3D.add(mesh);
        this.leaves.push({
          mesh,
          baseX: startX,
          speedY: 0.055 + Math.random() * 0.065,
          swayAmp: 0.03 + Math.random() * 0.04,
          swayFreq: 1.2 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          rotSpeedX: (Math.random() - 0.5) * 1.8,
          rotSpeedY: (Math.random() - 0.5) * 2.2,
          rotSpeedZ: (Math.random() - 0.5) * 1.5
        });
      }
    };

    if (ASSETS_CONFIG.customLeafPng) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const tex = new THREE.Texture(img);
        tex.needsUpdate = true;
        tex.colorSpace = THREE.SRGBColorSpace;
        const customMat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false
        });
        materials.splice(0, materials.length, customMat);
        buildLeaves();
      };
      img.onerror = buildLeaves;
      img.src = ASSETS_CONFIG.customLeafPng;
    } else {
      buildLeaves();
    }
  },

  tick: function (time, delta) {
    if (!this.leaves.length) return;
    const dt = Math.min(delta / 1000, 0.05);
    const t = time / 1000;
    const topY = this.data.height * 0.55;
    const bottomY = -this.data.height * 0.45;

    for (let i = 0; i < this.leaves.length; i++) {
      const lf = this.leaves[i];
      lf.mesh.position.y -= lf.speedY * dt;
      lf.mesh.position.x = lf.baseX + Math.sin(t * lf.swayFreq + lf.phase) * lf.swayAmp;
      lf.mesh.rotation.x += lf.rotSpeedX * dt;
      lf.mesh.rotation.y += lf.rotSpeedY * dt;
      lf.mesh.rotation.z += lf.rotSpeedZ * dt;

      if (lf.mesh.position.y < bottomY) {
        lf.mesh.position.y = topY;
        lf.baseX = (Math.random() - 0.5) * this.data.width;
      }
    }
  }
});

/* [Component 2] คลื่นหัวใจ ECG Pulse กระพริบและลอยนูนสำหรับโซน Health */
AFRAME.registerComponent('ecg-pulse', {
  init: function () {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 512;
    this.canvas.height = 320;
    this.ctx = this.canvas.getContext('2d');
    this.lastDraw = 0;
    this.texture = null;

    const plane = this.el.querySelector('a-plane') || this.el;
    const attach = () => {
      const mesh = plane.getObject3D('mesh');
      if (!mesh) return;
      this.texture = new THREE.CanvasTexture(this.canvas);
      this.texture.colorSpace = THREE.SRGBColorSpace;
      mesh.material.map = this.texture;
      mesh.material.transparent = true;
      mesh.material.needsUpdate = true;
    };

    if (plane.hasLoaded && plane.getObject3D('mesh')) {
      attach();
    } else {
      plane.addEventListener('loaded', attach, { once: true });
    }
  },

  // รูปคลื่นหัวใจ P-Q-R-S-T
  ecgWave: function (phase) {
    const p = phase % 1;
    if (p > 0.12 && p < 0.2) return -0.14 * Math.sin(((p - 0.12) / 0.08) * Math.PI);
    if (p >= 0.28 && p < 0.32) return 0.16;
    if (p >= 0.32 && p < 0.37) return -0.88;
    if (p >= 0.37 && p < 0.42) return 0.32;
    if (p >= 0.52 && p < 0.66) return -0.22 * Math.sin(((p - 0.52) / 0.14) * Math.PI);
    return 0;
  },

  tick: function (time) {
    if (!this.texture) return;
    if (time - this.lastDraw < 33) return; // ~30fps เพื่อประหยัดพลังงานมือถือ
    this.lastDraw = time;

    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const t = time / 1000;

    ctx.clearRect(0, 0, w, h);

    // พื้นหลังจอมอนิเตอร์หัวใจแบบโปร่งแสง
    drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 30);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#fb7185';
    ctx.stroke();

    // ตารางกริด ECG จางๆ
    ctx.strokeStyle = 'rgba(251, 113, 133, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 32; x < w - 20; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 20);
      ctx.lineTo(x, h - 20);
      ctx.stroke();
    }
    for (let y = 32; y < h - 20; y += 32) {
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(w - 20, y);
      ctx.stroke();
    }

    // วาดหัวใจเต้นด้านซ้ายบน
    const beatScale = 1 + 0.14 * Math.max(0, Math.sin(t * 6.5));
    ctx.save();
    ctx.translate(64, 62);
    ctx.scale(beatScale, beatScale);
    ctx.fillStyle = '#f43f5e';
    ctx.shadowColor = '#fb7185';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.bezierCurveTo(-22, -6, -24, -26, 0, -12);
    ctx.bezierCurveTo(24, -26, 22, -6, 0, 12);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#fda4af';
    ctx.font = 'bold 26px Prompt, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('HEALTH PULSE • 72 BPM', 102, 68);

    // วาดเส้นคลื่นหัวใจ ECG วิ่งต่อเนื่อง
    const baseline = 205;
    const amp = 78;
    const scroll = (t * 0.65) % 1;

    ctx.save();
    ctx.beginPath();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#34d399';
    ctx.shadowColor = '#34d399';
    ctx.shadowBlur = 14;

    for (let px = 28; px <= w - 28; px += 4) {
      const normX = (px - 28) / (w - 56);
      const y = baseline + this.ecgWave(normX * 2.2 - scroll * 2.2) * amp;
      if (px === 28) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();
    ctx.restore();

    // จุดไฟวิ่งที่ปลายขวา
    const endY = baseline + this.ecgWave(2.2 - scroll * 2.2) * amp;
    ctx.beginPath();
    ctx.arc(w - 28, endY, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    this.texture.needsUpdate = true;
  }
});

/* [Component 3] มาสคอตพนักงานสวมหมวกนิรภัย (2.5D Sprite Animation โบกมือ) */
AFRAME.registerComponent('safety-mascot', {
  init: function () {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 512;
    this.canvas.height = 560;
    this.ctx = this.canvas.getContext('2d');
    this.lastDraw = 0;
    this.texture = null;
    this.useCustomSprite = false;

    const plane = this.el.querySelector('a-plane') || this.el;
    const attach = () => {
      const mesh = plane.getObject3D('mesh');
      if (!mesh) return;

      if (ASSETS_CONFIG.customMascotPng) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          this.useCustomSprite = true;
          const tex = new THREE.Texture(img);
          tex.needsUpdate = true;
          tex.colorSpace = THREE.SRGBColorSpace;
          mesh.material.map = tex;
          mesh.material.transparent = true;
          mesh.material.needsUpdate = true;
        };
        img.onerror = () => this.initProceduralTexture(mesh);
        img.src = ASSETS_CONFIG.customMascotPng;
      } else {
        this.initProceduralTexture(mesh);
      }
    };

    if (plane.hasLoaded && plane.getObject3D('mesh')) attach();
    else plane.addEventListener('loaded', attach, { once: true });
  },

  initProceduralTexture: function (mesh) {
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    mesh.material.map = this.texture;
    mesh.material.transparent = true;
    mesh.material.needsUpdate = true;
  },

  tick: function (time) {
    if (this.useCustomSprite || !this.texture) return;
    if (time - this.lastDraw < 33) return;
    this.lastDraw = time;

    const ctx = this.ctx;
    const t = time / 1000;
    ctx.clearRect(0, 0, 512, 560);

    // กล่องข้อความลอยเหนือหัวมาสคอต
    const bobBubble = Math.sin(t * 3.2) * 5;
    drawRoundedRect(ctx, 118, 22 + bobBubble, 276, 62, 26);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();

    ctx.fillStyle = '#fde047';
    ctx.font = '800 26px Prompt, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SAFETY FIRST! 🦺', 256, 54 + bobBubble);

    // เงาใต้เท้า
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath();
    ctx.ellipse(256, 516, 95, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // ลำตัว & เสื้อนิรภัยสะท้อนแสง (Hi-Vis Vest)
    ctx.save();
    ctx.translate(256, 360);

    // แขนซ้าย
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 34;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-64, -22);
    ctx.lineTo(-104, 48);
    ctx.stroke();
    // ถุงมือซ้าย
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(-106, 56, 20, 0, Math.PI * 2);
    ctx.fill();

    // แขนขวาโบกมือทักทาย!
    const waveAngle = -0.75 + Math.sin(t * 5.2) * 0.42;
    ctx.save();
    ctx.translate(64, -22);
    ctx.rotate(waveAngle);
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 34;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(66, -42);
    ctx.stroke();
    // ถุงมือขวา
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(72, -46, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // ขา
    ctx.fillStyle = '#1e293b';
    drawRoundedRect(ctx, -48, 72, 38, 76, 16);
    ctx.fill();
    drawRoundedRect(ctx, 10, 72, 38, 76, 16);
    ctx.fill();

    // รองเท้านิรภัย
    ctx.fillStyle = '#0f172a';
    drawRoundedRect(ctx, -56, 134, 50, 24, 10);
    ctx.fill();
    drawRoundedRect(ctx, 6, 134, 50, 24, 10);
    ctx.fill();

    // เสื้อยืดช่างด้านใน
    drawRoundedRect(ctx, -68, -46, 136, 128, 30);
    ctx.fillStyle = '#1d4ed8';
    ctx.fill();

    // เสื้อกั๊กสะท้อนแสงสีส้ม-เหลือง
    drawRoundedRect(ctx, -66, -44, 132, 122, 26);
    ctx.fillStyle = '#f97316';
    ctx.fill();
    // แถบสะท้อนแสง
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-64, 24, 128, 16);
    ctx.fillRect(-64, 50, 128, 14);
    ctx.fillRect(-44, -44, 18, 122);
    ctx.fillRect(26, -44, 18, 122);

    // ศีรษะ
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(0, -108, 66, 0, Math.PI * 2);
    ctx.fill();

    // แว่นตานิรภัยใส
    ctx.fillStyle = 'rgba(186, 230, 253, 0.55)';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, -46, -124, 40, 26, 9);
    ctx.fill();
    ctx.stroke();
    drawRoundedRect(ctx, 6, -124, 40, 26, 9);
    ctx.fill();
    ctx.stroke();

    // ดวงตากระพริบเป็นจังหวะ
    const isBlinking = Math.sin(t * 2.1) > 0.96;
    ctx.fillStyle = '#0f172a';
    if (isBlinking) {
      ctx.fillRect(-34, -112, 16, 4);
      ctx.fillRect(18, -112, 16, 4);
    } else {
      ctx.beginPath();
      ctx.arc(-26, -111, 6.5, 0, Math.PI * 2);
      ctx.arc(26, -111, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // รอยยิ้มเป็นมิตร
    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -90, 22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // หมวกนิรภัยสีเหลือง (Hard Hat)
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(0, -128, 72, Math.PI, 0);
    ctx.fill();
    // ปีกหมวก
    drawRoundedRect(ctx, -84, -134, 168, 20, 10);
    ctx.fillStyle = '#eab308';
    ctx.fill();
    // สันหมวกด้านบน
    drawRoundedRect(ctx, -14, -204, 28, 68, 12);
    ctx.fillStyle = '#fde047';
    ctx.fill();
    // โลโก้ HSE หน้าหมวก
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 18px Prompt, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HSE', 0, -152);

    ctx.restore();
    this.texture.needsUpdate = true;
  }
});

/* ============================================================================
   5. สถานะของเกม & Gamification (H - S - E 0/3 + Quiz + Certificate)
   ============================================================================ */
const appState = {
  targetFound: false,
  demoMode: false,
  activeModal: null,
  lastTapTime: 0,
  explored: {
    health: false,
    safety: false,
    environment: false
  },
  quizCompleted: false,
  quizPassed: false,
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  certificateUnlocked: false,
  recipientName: 'ผู้พิชิตภารกิจ HSE'
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ============================================================================
   6. Confetti Celebration Engine
   ============================================================================ */
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#fbbf24', '#34d399', '#fb7185', '#38bdf8', '#fde047', '#ffffff'];
  const pieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.4,
    w: 7 + Math.random() * 8,
    h: 5 + Math.random() * 6,
    vx: (Math.random() - 0.5) * 5,
    vy: 3.5 + Math.random() * 5,
    rot: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 10,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function animate() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.rot += p.vRot;
      if (p.y < canvas.height + 30) alive = true;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (alive && frame < 240) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(animate);
}

/* ============================================================================
   7. อัปเดตความคืบหน้า Mission Progress Bar & เงื่อนไขรับเกียรติบัตร
   ============================================================================ */
function updateMissionProgress() {
  const doneCount = ['health', 'safety', 'environment'].filter((k) => appState.explored[k]).length;
  const countEl = document.getElementById('mission-count');
  const fillEl = document.getElementById('mission-fill');

  if (countEl) countEl.textContent = `${doneCount}/3`;
  if (fillEl) fillEl.style.width = `${(doneCount / 3) * 100}%`;

  if (appState.explored.health) document.getElementById('badge-health')?.classList.add('completed');
  if (appState.explored.safety) document.getElementById('badge-safety')?.classList.add('completed');
  if (appState.explored.environment) document.getElementById('badge-environment')?.classList.add('completed');
  if (appState.quizCompleted) document.getElementById('badge-quiz')?.classList.add('completed');

  const allThreeExplored = doneCount === 3;
  if ((allThreeExplored || appState.quizPassed) && !appState.certificateUnlocked) {
    appState.certificateUnlocked = true;
    document.getElementById('btn-open-cert-mini')?.classList.remove('hidden');

    // แสดง Confetti + ป๊อปอัปเกียรติบัตรทันทีที่ปิดหรือหลังดีเลย์เล็กน้อย
    setTimeout(() => {
      launchConfetti();
      sfx.playFanfare();
      openCertificateModal();
    }, 650);
  }
}

function markZoneExplored(zone) {
  if (!['health', 'safety', 'environment'].includes(zone)) return;
  if (!appState.explored[zone]) {
    appState.explored[zone] = true;
    const names = { health: 'Health (H)', safety: 'Safety (S)', environment: 'Environment (E)' };
    showToast(`✨ ปลดล็อกเหรียญตรา ${names[zone]} แล้ว!`);
    updateMissionProgress();
  }
}

/* ============================================================================
   8. จัดการ Modals (Health, Safety, Environment, Quiz, Certificate, Snapshot)
   ============================================================================ */
function closeAllModals() {
  document.querySelectorAll('.ar-modal').forEach((m) => m.classList.add('hidden'));
  document.getElementById('modal-backdrop')?.classList.add('hidden');
  appState.activeModal = null;
}

function openModal(modalId, zoneKey = null) {
  closeAllModals();
  const modal = document.getElementById(modalId);
  const backdrop = document.getElementById('modal-backdrop');
  if (!modal) return;

  backdrop?.classList.remove('hidden');
  modal.classList.remove('hidden');
  appState.activeModal = modalId;
  sfx.playTap();

  if (zoneKey) {
    markZoneExplored(zoneKey);
  }
}

/* โซน Health: สลับแท็บอาหาร / ออกกำลังกาย / สุขภาพจิต */
function renderHealthTab(tabKey) {
  const data = HEALTH_TIPS[tabKey];
  const box = document.getElementById('health-card-content');
  if (!data || !box) return;

  document.querySelectorAll('[data-health-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.healthTab === tabKey);
  });

  box.innerHTML = `
    <h4>${data.title}</h4>
    <ul class="info-card-list">
      ${data.items.map((item) => `<li>${item}</li>`).join('')}
    </ul>
    <div class="info-tip-badge">${data.tip}</div>
  `;
}

/* โซน Safety: PPE Ready Check */
function updatePPEProgress() {
  const boxes = Array.from(document.querySelectorAll('.ppe-checkbox'));
  const checked = boxes.filter((b) => b.checked).length;
  const pct = Math.round((checked / boxes.length) * 100);

  const pctEl = document.getElementById('ppe-percent');
  const fillEl = document.getElementById('ppe-meter-fill');
  const readyBanner = document.getElementById('ppe-ready-banner');

  if (pctEl) pctEl.textContent = `${pct}%`;
  if (fillEl) fillEl.style.width = `${pct}%`;

  if (pct === 100) {
    readyBanner?.classList.remove('hidden');
    sfx.playCorrect();
  } else {
    readyBanner?.classList.add('hidden');
  }
}

/* โซน Environment: Eco Impact Calculator */
function updateEcoImpact() {
  const habits = Array.from(document.querySelectorAll('.eco-habit'));
  let co2 = 0;
  let water = 0;
  let kwh = 0;

  habits.forEach((h) => {
    if (h.checked) {
      co2 += Number(h.dataset.co2 || 0);
      water += Number(h.dataset.water || 0);
      kwh += Number(h.dataset.kwh || 0);
    }
  });

  document.getElementById('eco-co2').textContent = co2.toLocaleString('th-TH');
  document.getElementById('eco-water').textContent = water.toLocaleString('th-TH');
  document.getElementById('eco-kwh').textContent = kwh.toLocaleString('th-TH');
}

/* โซนพิเศษ: HSE Quiz Challenge (3 คำถาม) */
function startQuiz() {
  appState.quizIndex = 0;
  appState.quizScore = 0;
  appState.quizAnswered = false;
  renderQuizQuestion();
  openModal('modal-quiz');
}

function renderQuizQuestion() {
  const body = document.getElementById('quiz-body');
  if (!body) return;

  if (appState.quizIndex >= QUIZ_QUESTIONS.length) {
    appState.quizCompleted = true;
    const passed = appState.quizScore >= 2;
    if (passed) appState.quizPassed = true;

    body.innerHTML = `
      <div class="quiz-summary">
        <div class="quiz-score-circle">${appState.quizScore}/${QUIZ_QUESTIONS.length}</div>
        <h4>${passed ? '🎉 ยอดเยี่ยม! คุณผ่าน HSE Quiz Challenge' : '👏 เก่งมาก! ลองท้าประลองอีกครั้งได้นะ'}</h4>
        <p class="env-subtitle">
          ${passed
            ? 'คุณตอบถูกตามเกณฑ์และปลดล็อกเกียรติบัตรดิจิทัล HSE Champion เรียบร้อยแล้ว!'
            : 'ตอบถูกอย่างน้อย 2 ข้อเพื่อรับเกียรติบัตร หรือสำรวจให้ครบทั้ง 3 โซน H-S-E'}
        </p>
        <div class="modal-footer-actions">
          <button id="btn-quiz-retry" class="btn-secondary">เล่นใหม่อีกครั้ง</button>
          <button id="btn-quiz-done" class="btn-primary">${passed ? '🏆 ดูเกียรติบัตร' : 'ปิดหน้าต่าง'}</button>
        </div>
      </div>
    `;

    document.getElementById('btn-quiz-retry')?.addEventListener('click', startQuiz);
    document.getElementById('btn-quiz-done')?.addEventListener('click', () => {
      if (appState.certificateUnlocked) openCertificateModal();
      else closeAllModals();
    });

    if (passed) {
      launchConfetti();
      sfx.playFanfare();
    }
    updateMissionProgress();
    return;
  }

  const q = QUIZ_QUESTIONS[appState.quizIndex];
  appState.quizAnswered = false;

  body.innerHTML = `
    <div class="quiz-progress">คำถามข้อที่ ${appState.quizIndex + 1} / ${QUIZ_QUESTIONS.length} • หมวด ${q.zone}</div>
    <p class="quiz-question">${q.question}</p>
    <div class="quiz-options">
      ${q.options
        .map((opt, idx) => `<button class="quiz-option" data-opt-idx="${idx}">${opt}</button>`)
        .join('')}
    </div>
    <div id="quiz-explain-area"></div>
  `;

  body.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => handleQuizAnswer(Number(btn.dataset.optIdx)));
  });
}

function handleQuizAnswer(selectedIdx) {
  if (appState.quizAnswered) return;
  appState.quizAnswered = true;

  const q = QUIZ_QUESTIONS[appState.quizIndex];
  const isCorrect = selectedIdx === q.correctIndex;
  if (isCorrect) {
    appState.quizScore++;
    sfx.playCorrect();
  } else {
    sfx.playWrong();
  }

  const optionBtns = document.querySelectorAll('#quiz-body .quiz-option');
  optionBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) btn.classList.add('correct');
    else if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
  });

  const explainArea = document.getElementById('quiz-explain-area');
  if (explainArea) {
    const isLast = appState.quizIndex === QUIZ_QUESTIONS.length - 1;
    explainArea.innerHTML = `
      <div class="quiz-explain">
        <strong>${isCorrect ? '✅ ถูกต้อง!' : '❌ ยังไม่ถูกนะ'}</strong> ${q.explain}
      </div>
      <div class="modal-footer-actions">
        <button id="btn-quiz-next" class="btn-primary">${isLast ? 'ดูผลคะแนน 🏆' : 'ข้อถัดไป ➜'}</button>
      </div>
    `;
    document.getElementById('btn-quiz-next')?.addEventListener('click', () => {
      appState.quizIndex++;
      renderQuizQuestion();
    });
  }
}

/* เกียรติบัตรดิจิทัล HSE Champion */
function openCertificateModal() {
  const dateEl = document.getElementById('cert-date-display');
  const today = new Date().toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  if (dateEl) dateEl.textContent = `ออกให้ ณ วันที่ ${today}`;

  const badgesEl = document.getElementById('cert-badges-earned');
  if (badgesEl) {
    const list = [];
    if (appState.explored.health) list.push('<span>❤️ Health</span>');
    if (appState.explored.safety) list.push('<span>🦺 Safety</span>');
    if (appState.explored.environment) list.push('<span>🌿 Environment</span>');
    if (appState.quizPassed) list.push('<span>🎯 Quiz Master</span>');
    badgesEl.innerHTML = list.length ? list.join('') : '<span>🏆 HSE Champion</span>';
  }

  openModal('modal-certificate');
}

function downloadCertificatePNG() {
  const c = document.createElement('canvas');
  c.width = 1200;
  c.height = 840;
  const ctx = c.getContext('2d');

  // พื้นหลังเกียรติบัตรหรูหรา
  const bg = ctx.createRadialGradient(600, 120, 60, 600, 420, 720);
  bg.addColorStop(0, '#1e293b');
  bg.addColorStop(1, '#091122');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);

  // กรอบทอง 2 ชั้น
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 10;
  ctx.strokeRect(32, 32, c.width - 64, c.height - 64);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(52, 52, c.width - 104, c.height - 104);

  // ริบบิ้นบน
  drawRoundedRect(ctx, 410, 96, 380, 56, 28);
  ctx.fillStyle = '#fbbf24';
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.font = '800 28px Prompt, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★ HSE CHAMPION ★', 600, 125);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 32px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText('เกียรติบัตรดิจิทัล • นิทรรศการ HSE Smart Board', 600, 210);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '400 26px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText('ขอมอบเกียรติบัตรฉบับนี้เพื่อแสดงว่า', 600, 275);

  // ชื่อผู้รับเกียรติบัตร
  ctx.fillStyle = '#fde047';
  ctx.font = '800 58px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText(appState.recipientName || 'ผู้พิชิตภารกิจ HSE', 600, 365);

  ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(280, 415);
  ctx.lineTo(920, 415);
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '400 26px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText('ได้ผ่านการเรียนรู้และร่วมกิจกรรมในบอร์ดนิทรรศการ Interactive WebAR', 600, 480);
  ctx.fillText('หัวข้อ Health (สุขภาพ) • Safety (ความปลอดภัย) • Environment (สิ่งแวดล้อม)', 600, 526);

  // ตรา H - S - E
  const seal = [
    { x: 430, color: '#fb7185', text: 'H • Health' },
    { x: 600, color: '#fbbf24', text: 'S • Safety' },
    { x: 770, color: '#34d399', text: 'E • Enviro' }
  ];
  seal.forEach((s) => {
    drawRoundedRect(ctx, s.x - 74, 590, 148, 48, 24);
    ctx.fillStyle = s.color;
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 21px Prompt, sans-serif';
    ctx.fillText(s.text, s.x, 615);
  });

  const today = new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
  ctx.fillStyle = '#94a3b8';
  ctx.font = '400 22px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText(`ออกให้ ณ วันที่ ${today} • WebAR Experience`, 600, 725);

  const link = document.createElement('a');
  link.download = 'HSE-Champion-Certificate.png';
  link.href = c.toDataURL('image/png');
  link.click();
  sfx.playCorrect();
  showToast('บันทึกเกียรติบัตรเรียบร้อยแล้ว 🏆');
}

/* ============================================================================
   9. ถ่ายภาพหน้าจอ AR (Capture Snapshot: Camera Video + WebGL 3D + Watermark)
   ============================================================================ */
let latestSnapshotBlob = null;

function captureARSnapshot() {
  const sceneEl = document.getElementById('ar-scene');
  const glCanvas = sceneEl && sceneEl.canvas;
  const videoEl = document.querySelector('video');

  if (!glCanvas) {
    showToast('ไม่พบแคนวาส AR สำหรับบันทึกภาพ');
    return;
  }

  // เอฟเฟกต์แฟลช & เสียงชัตเตอร์
  const flash = document.getElementById('flash-overlay');
  if (flash) {
    flash.classList.add('flash');
    setTimeout(() => flash.classList.remove('flash'), 120);
  }
  sfx.playShutter();

  // บังคับเรนเดอร์เฟรมล่าสุดก่อนจับภาพ
  if (sceneEl.renderer && sceneEl.object3D && sceneEl.camera) {
    sceneEl.renderer.render(sceneEl.object3D, sceneEl.camera);
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(window.innerWidth * dpr);
  const h = Math.round(window.innerHeight * dpr);

  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d');

  // 1) วาดภาพจากกล้อง (คำนวณแบบ object-fit: cover ให้ตรงหน้าจอจริง)
  if (videoEl && videoEl.readyState >= 2 && videoEl.videoWidth > 0) {
    const vw = videoEl.videoWidth;
    const vh = videoEl.videoHeight;
    const scale = Math.max(w / vw, h / vh);
    const drawW = vw * scale;
    const drawH = vh * scale;
    const offsetX = (w - drawW) / 2;
    const offsetY = (h - drawH) / 2;
    ctx.drawImage(videoEl, offsetX, offsetY, drawW, drawH);
  } else {
    // กรณี Demo Mode (ไม่มีกล้อง) ใช้พื้นหลังสตูดิโอ
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0f172a');
    bg.addColorStop(1, '#020617');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
  }

  // 2) วาดเลเยอร์ 3D AR จาก A-Frame ทับด้านบน
  ctx.drawImage(glCanvas, 0, 0, w, h);

  // 3) ใส่กรอบลายน้ำ HSE Smart Board ด้านล่าง
  const barH = Math.round(78 * dpr);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
  ctx.fillRect(0, h - barH, w, barH);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(0, h - barH, w, Math.round(3 * dpr));

  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${Math.round(18 * dpr)}px Prompt, sans-serif`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('HSE SMART BOARD • Interactive WebAR', Math.round(20 * dpr), h - barH * 0.58);

  ctx.fillStyle = '#6ee7b7';
  ctx.font = `500 ${Math.round(13 * dpr)}px "Noto Sans Thai", sans-serif`;
  const nowStr = new Date().toLocaleDateString('th-TH', { dateStyle: 'medium' });
  ctx.fillText(`Health • Safety • Environment | ${nowStr}`, Math.round(20 * dpr), h - barH * 0.28);

  const dataUrl = out.toDataURL('image/png');
  out.toBlob((blob) => {
    latestSnapshotBlob = blob;
  }, 'image/png');

  const previewImg = document.getElementById('snapshot-preview-img');
  const dlLink = document.getElementById('btn-download-snapshot');
  if (previewImg) previewImg.src = dataUrl;
  if (dlLink) dlLink.href = dataUrl;

  openModal('modal-snapshot');
}

/* ============================================================================
   10. โหมดจำลอง (Preview Mode) กรณีเปิดบนคอมพิวเตอร์ที่ไม่มีกล้อง
   ============================================================================ */
function enableDemoPreviewMode() {
  appState.demoMode = true;
  document.getElementById('error-overlay')?.classList.add('hidden');
  document.getElementById('loading-overlay')?.classList.add('hidden');
  document.getElementById('scanning-overlay')?.classList.add('hidden');

  const statusPill = document.getElementById('tracking-pill');
  const statusText = document.getElementById('status-text');
  statusPill?.classList.add('found');
  if (statusText) statusText.textContent = 'โหมดจำลอง 3D Preview';

  const sceneEl = document.getElementById('ar-scene');
  const targetEl = document.getElementById('ar-target');
  if (sceneEl) {
    sceneEl.style.background = 'radial-gradient(circle at 50% 35%, #1e293b 0%, #070d1a 100%)';
  }
  if (targetEl) {
    targetEl.removeAttribute('mindar-image-target');
    targetEl.setAttribute('position', '0 0.02 -1.18');
    targetEl.setAttribute('scale', '1 1 1');
    targetEl.object3D.visible = true;
  }

  sfx.playFound();
  showToast('เปิดโหมดจำลอง 3D แล้ว — แตะที่โซนต่างๆ ได้เลย!');
}

/* ============================================================================
   11. การเชื่อมต่ออีเวนต์ทั้งหมดเมื่อหน้าเว็บโหลดเสร็จ (DOMContentLoaded)
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // สร้าง Texture ความละเอียดสูงให้วัตถุ 3D ในฉาก
  createHeaderBannerTexture(document.getElementById('header-banner-plane'));
  createZoneButtonTexture(
    document.getElementById('btn-health-plane'),
    'HEALTH',
    'แตะดูเคล็ดลับสุขภาพ 👆',
    '#be123c',
    '#f43f5e',
    '#fda4af'
  );
  createZoneButtonTexture(
    document.getElementById('btn-safety-plane'),
    'SAFETY',
    'แตะเช็กชุด PPE 👆',
    '#b45309',
    '#f59e0b',
    '#fde68a'
  );
  createZoneButtonTexture(
    document.getElementById('btn-env-plane'),
    'ENVIRONMENT',
    'แตะคำนวณรักษ์โลก 👆',
    '#047857',
    '#10b981',
    '#a7f3d0'
  );
  createQuizBadgeTexture(document.getElementById('btn-quiz-plane'));
  createEcoGlobeTexture(document.getElementById('eco-globe-sphere'));

  // เตรียมเนื้อหาเริ่มต้นใน Modal
  renderHealthTab('food');
  updateEcoImpact();

  // อีเวนต์จาก A-Frame และ MindAR
  const sceneEl = document.getElementById('ar-scene');
  const targetEl = document.getElementById('ar-target');
  const loadingOverlay = document.getElementById('loading-overlay');
  const scanningOverlay = document.getElementById('scanning-overlay');
  const errorOverlay = document.getElementById('error-overlay');
  const statusPill = document.getElementById('tracking-pill');
  const statusText = document.getElementById('status-text');

  if (sceneEl) {
    sceneEl.addEventListener('arReady', () => {
      loadingOverlay?.classList.add('hidden');
      scanningOverlay?.classList.remove('hidden');
      showToast('กล้องพร้อมแล้ว ส่องไปที่บอร์ด HSE ได้เลย');
    });

    sceneEl.addEventListener('arError', (ev) => {
      console.warn('MindAR Error:', ev);
      loadingOverlay?.classList.add('hidden');
      scanningOverlay?.classList.add('hidden');
      errorOverlay?.classList.remove('hidden');
    });
  }

  // Fallback ป้องกันหน้าโหลดค้างเกิน 12 วินาที
  setTimeout(() => {
    if (loadingOverlay && !loadingOverlay.classList.contains('hidden')) {
      loadingOverlay.classList.add('hidden');
      scanningOverlay?.classList.remove('hidden');
    }
  }, 12000);

  if (targetEl) {
    targetEl.addEventListener('targetFound', () => {
      appState.targetFound = true;
      scanningOverlay?.classList.add('hidden');
      statusPill?.classList.add('found');
      if (statusText) statusText.textContent = 'เชื่อมต่อบอร์ด HSE แล้ว ✓';
      sfx.playFound();
    });

    targetEl.addEventListener('targetLost', () => {
      if (appState.demoMode) return;
      appState.targetFound = false;
      scanningOverlay?.classList.remove('hidden');
      statusPill?.classList.remove('found');
      if (statusText) statusText.textContent = 'กำลังค้นหาบอร์ด...';
    });
  }

  // ตรวจจับการแตะวัตถุ 3D ผ่าน Raycaster (.clickable)
  const handleZoneOpen = (zone) => {
    const now = Date.now();
    if (now - appState.lastTapTime < 320) return;
    if (appState.activeModal) return;
    appState.lastTapTime = now;

    if (zone === 'health') openModal('modal-health', 'health');
    else if (zone === 'safety') openModal('modal-safety', 'safety');
    else if (zone === 'environment') openModal('modal-environment', 'environment');
    else if (zone === 'quiz') startQuiz();
  };

  document.querySelectorAll('.clickable[data-zone]').forEach((el) => {
    el.addEventListener('click', () => {
      handleZoneOpen(el.getAttribute('data-zone'));
    });
  });

  // แตะเหรียญตรา H - S - E - ? ด้านบน เพื่อเปิดโซนได้เช่นกัน
  document.querySelectorAll('.hse-badge[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const z = btn.dataset.open;
      if (z === 'quiz') startQuiz();
      else openModal(`modal-${z}`, z);
    });
  });

  // ปิด Modal เมื่อกดปุ่ม X หรือ Backdrop
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.playTap();
      closeAllModals();
    });
  });
  document.getElementById('modal-backdrop')?.addEventListener('click', closeAllModals);

  // แท็บในโซน Health
  document.querySelectorAll('[data-health-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.playTap();
      renderHealthTab(btn.dataset.healthTab);
    });
  });

  // เช็กลิสต์ PPE ในโซน Safety
  document.querySelectorAll('.ppe-checkbox').forEach((box) => {
    box.closest('.ppe-item')?.classList.toggle('is-checked', box.checked);
    box.addEventListener('change', () => {
      box.closest('.ppe-item')?.classList.toggle('is-checked', box.checked);
      sfx.playCheck(box.checked);
      updatePPEProgress();
    });
  });

  // สวิตช์คำนวณรักษ์โลกในโซน Environment
  document.querySelectorAll('.eco-habit').forEach((toggle) => {
    toggle.closest('.eco-toggle-card')?.classList.toggle('is-checked', toggle.checked);
    toggle.addEventListener('change', () => {
      toggle.closest('.eco-toggle-card')?.classList.toggle('is-checked', toggle.checked);
      sfx.playCheck(toggle.checked);
      updateEcoImpact();
    });
  });

  // ปุ่มเปิด/ปิดเสียง FX
  const sfxBtn = document.getElementById('btn-toggle-sfx');
  sfxBtn?.addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    sfxBtn.setAttribute('aria-pressed', String(sfx.enabled));
    document.getElementById('sfx-icon').textContent = sfx.enabled ? '🔊' : '🔇';
    document.getElementById('sfx-label').textContent = sfx.enabled ? 'เสียง FX: เปิด' : 'เสียง FX: ปิด';
    if (sfx.enabled) sfx.playTap();
  });

  // ปุ่มเสียงพากย์สรุปภาษาไทย (Web Speech API)
  document.getElementById('btn-voice-narration')?.addEventListener('click', () => {
    if (voiceState.speaking) {
      stopSpeaking();
      return;
    }
    let script = VOICE_SCRIPTS.overview;
    if (appState.activeModal === 'modal-health') script = VOICE_SCRIPTS.health;
    else if (appState.activeModal === 'modal-safety') script = VOICE_SCRIPTS.safety;
    else if (appState.activeModal === 'modal-environment') script = VOICE_SCRIPTS.environment;
    else if (appState.activeModal === 'modal-quiz') script = VOICE_SCRIPTS.quiz;
    else if (appState.activeModal === 'modal-certificate') script = VOICE_SCRIPTS.certificate;
    speakThai(script);
  });

  // ปุ่มฟังเสียงเฉพาะโซนภายใน Modal
  document.querySelectorAll('[data-speak-zone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const z = btn.dataset.speakZone;
      if (VOICE_SCRIPTS[z]) speakThai(VOICE_SCRIPTS[z]);
    });
  });

  // ปุ่มถ่ายภาพหน้าจอ AR (Snapshot)
  document.getElementById('btn-snapshot')?.addEventListener('click', captureARSnapshot);

  // ปุ่มแชร์ภาพ Snapshot (Web Share API สำหรับมือถือ)
  document.getElementById('btn-share-snapshot')?.addEventListener('click', async () => {
    if (navigator.share && latestSnapshotBlob) {
      try {
        const file = new File([latestSnapshotBlob], 'HSE-SmartBoard-AR.png', { type: 'image/png' });
        await navigator.share({
          title: 'HSE Smart Board WebAR',
          text: 'มาร่วมสำรวจบอร์ดนิทรรศการ HSE Smart Board แบบ Interactive WebAR!',
          files: [file]
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    showToast('กรุณากดปุ่ม "บันทึกรูปภาพ" เพื่อเก็บไว้แชร์ได้เลย 📸');
  });

  // ปุ่มเกียรติบัตร & การแก้ชื่อบนเกียรติบัตร
  document.getElementById('btn-open-cert-mini')?.addEventListener('click', openCertificateModal);
  document.getElementById('cert-name-input')?.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    appState.recipientName = val || 'ผู้พิชิตภารกิจ HSE';
    document.getElementById('cert-name-display').textContent = appState.recipientName;
  });
  document.getElementById('btn-download-cert')?.addEventListener('click', downloadCertificatePNG);
  document.getElementById('btn-replay-confetti')?.addEventListener('click', () => {
    launchConfetti();
    sfx.playFanfare();
  });

  // ปุ่มลองเปิดกล้องใหม่ & โหมดจำลอง
  document.getElementById('btn-retry-ar')?.addEventListener('click', () => {
    window.location.reload();
  });
  document.getElementById('btn-demo-mode')?.addEventListener('click', enableDemoPreviewMode);
});
