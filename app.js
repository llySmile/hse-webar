/**
 * ============================================================================
 * HSE Smart Board — Interactive WebAR Application (app.js)
 * เทคโนโลยี: HTML5 + CSS3 + Vanilla JS + A-Frame v1.5.0 + MindAR.js
 * ============================================================================
 */

const ASSETS_CONFIG = {
  customHeaderPng: null,      // ตัวอย่าง: './assets/header-banner.png'
  customMascotPng: null,      // ตัวอย่าง: './assets/mascot-sprite.png'
  customGlobeTexture: null,   // ตัวอย่าง: './assets/earth-texture.jpg'
  customLeafPng: null         // ตัวอย่าง: './assets/autumn-leaf.png'
};

/* ============================================================================
   1. ข้อมูลคอนเทนต์ภาษาไทย (Health, DID YOU KNOW Facts, Quiz, Voice Scripts)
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

/* เกร็ดความรู้เมื่อคลิกรูปโลก DID YOU KNOW? มุมขวาบน */
const DID_YOU_KNOW_FACTS = [
  {
    category: 'health',
    badge: '❤️ HEALTH • สุขภาพ',
    stat: 'ลดเสี่ยง 35%',
    title: 'รู้หรือไม่? แค่ลุกเดินทุก 1 ชั่วโมง ช่วยลดความเสี่ยงโรคเรื้อรังได้!',
    detail: 'การนั่งติดเก้าอี้นานเกิน 6 ชม./วัน ทำให้ระบบเผาผลาญช้าลง การลุกยืดเส้นหรือเดิน 2-3 นาทีทุกชั่วโมงช่วยให้เลือดไหลเวียนดีขึ้นและลดอาการปวดหลัง-คอได้ชัดเจน'
  },
  {
    category: 'health',
    badge: '❤️ HEALTH • สายตาและสมอง',
    stat: 'กฎ 20-20-20',
    title: 'รู้หรือไม่? มนุษย์กระพริบตาน้อยลงถึง 60% เมื่อจ้องหน้าจอ',
    detail: 'ปกติเรากระพริบตา ~15-20 ครั้ง/นาที แต่ตอนจ้องคอมฯ จะเหลือเพียง 5-7 ครั้ง ทำให้ตาแห้งและล้า ลองพักมองไกล 20 ฟุต นาน 20 วินาที ทุกๆ 20 นาที'
  },
  {
    category: 'safety',
    badge: '🦺 SAFETY • ความปลอดภัย',
    stat: 'ลดเจ็บหนัก >80%',
    title: 'รู้หรือไม่? หมวกนิรภัยช่วยซับแรงกระแทกได้เทียบเท่าการตกจากตึกเล็ก',
    detail: 'โครงสร้างรองใน (Suspension) ของหมวกนิรภัยถูกออกแบบให้กระจายแรงกระแทกออกจากกะโหลกศีรษะ จึงต้องตรวจสอบสายรัดและเปลี่ยนใหม่เมื่อหมวกได้รับแรงกระแทกหรือแตกร้าว'
  },
  {
    category: 'safety',
    badge: '🦺 SAFETY • พฤติกรรมปลอดภัย',
    stat: 'ทฤษฎี Heinrich',
    title: 'รู้หรือไม่? ก่อนเกิดอุบัติเหตุรุนแรง 1 ครั้ง มักมีเหตุการณ์เกือบเกิด (Near Miss) มาก่อนถึง 300 ครั้ง!',
    detail: 'การรายงานจุดเสี่ยงหรือเหตุการณ์เกือบเกิด (Near Miss) ทันทีที่พบ จึงเป็นหัวใจสำคัญที่สุดของการป้องกันอุบัติเหตุให้เป็นศูนย์ (Zero Accident)'
  },
  {
    category: 'environment',
    badge: '🌿 ENVIRONMENT • สิ่งแวดล้อม',
    stat: 'ประหยัดไฟ ~10-15%',
    title: 'รู้หรือไม่? ปรับแอร์ขึ้นเพียง 1°C ช่วยประหยัดพลังงานได้เกือบ 10%',
    detail: 'การตั้งอุณหภูมิที่ 25-26°C แทน 22°C และปิดจอคอมฯ ช่วงพักเที่ยง 1 ชั่วโมงต่อวัน ใน 1 ปีช่วยลดการปล่อย CO₂ ได้มากกว่าปลูกต้นไม้ใหญ่ 5-8 ต้นเลยทีเดียว'
  },
  {
    category: 'environment',
    badge: '🌿 ENVIRONMENT • รักษ์โลก',
    stat: '450 ปี',
    title: 'รู้หรือไม่? ขวดพลาสติก 1 ใบใช้เวลาย่อยสลายนานถึง 450 ปี',
    detail: 'แต่ถ้าเรานำมารีไซเคิล พลาสติก PET เพียง 10-15 ขวด สามารถนำไปแปรรูปเป็นเส้นใยผลิตเสื้อยืดหรือเสื้อสะท้อนแสงรักษ์โลกได้ถึง 1 ตัว!'
  }
];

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
  overview: 'ยินดีต้อนรับสู่ เอช เอส อี สมาร์ตบอร์ด สามารถแตะสำรวจโซนสุขภาพ ความปลอดภัย สิ่งแวดล้อม หรือแตะรูปลูกโลก รู้หรือไม่ มุมขวาบน เพื่อดูเกร็ดความรู้และเล่นเกมควิซได้เลยครับ',
  health: 'โซนสุขภาพที่ดี เริ่มได้ที่ตัวเรา ทานอาหารสูตร 2 ต่อ 1 ต่อ 1 ดื่มน้ำให้เพียงพอ พักสายตาตามกฎ 20 20 20 และดูแลสุขภาพจิตให้ผ่อนคลายทุกวันครับ',
  safety: 'โซนความปลอดภัย ทำงานปลอดภัย ลดความเสี่ยง อย่าลืมเช็กอุปกรณ์ พีพีอี ทั้งหมวกนิรภัย แว่นตา เสื้อสะท้อนแสง และถุงมือให้พร้อมก่อนเริ่มงานทุกครั้งนะครับ',
  environment: 'โซนสิ่งแวดล้อม รักษาสิ่งแวดล้อมเพื่อโลกของเรา เพียงลดขยะ พกแก้วส่วนตัว ปิดน้ำให้สนิท และตั้งแอร์ 25 องศาเซลเซียส คุณก็ช่วยโลกได้ทุกวันครับ',
  didyouknow: 'เกร็ดความรู้ เอช เอส อี รู้หรือไม่ การลุกเดินทุก 1 ชั่วโมงช่วยลดความเสี่ยงโรคเรื้อรัง การแจ้งจุดเสี่ยงก่อนเกิดเหตุช่วยป้องกันอุบัติเหตุได้เป็นศูนย์ และการตั้งแอร์ 25 องศาช่วยประหยัดไฟได้ถึง 10 ถึง 15 เปอร์เซ็นต์ครับ',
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
      if (AudioCtx) this.ctx = new AudioCtx();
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
    notes.forEach((n, idx) => this.tone(n, 0.28, 'triangle', 0.13, idx * 0.085));
  }

  playShutter() {
    this.tone(1200, 0.04, 'square', 0.08, 0);
    this.tone(700, 0.06, 'triangle', 0.09, 0.045);
  }
}

const sfx = new SoundEngine();

const voiceState = { speaking: false };

function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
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
  utter.onend = utter.onerror = () => stopSpeaking();
  window.speechSynthesis.speak(utter);
}

/* ============================================================================
   3. ฟังก์ชันวาด Canvas Texture ความละเอียดสูงสำหรับวัตถุ 3D ใน A-Frame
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

  if (entityEl.hasLoaded && entityEl.getObject3D('mesh')) setTex();
  else entityEl.addEventListener('loaded', setTex, { once: true });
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

function createHeaderBannerTexture(entityEl) {
  applyImageTextureOrFallback(entityEl, ASSETS_CONFIG.customHeaderPng, () => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 176;
    const ctx = c.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(0.5, '#1e293b');
    grad.addColorStop(1, '#064e3b');

    drawRoundedRect(ctx, 8, 8, c.width - 16, c.height - 16, 36);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 5;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();

    const dots = [
      { x: 76, color: '#fb7185', label: 'H' },
      { x: 132, color: '#fbbf24', label: 'S' },
      { x: 188, color: '#34d399', label: 'E' }
    ];
    dots.forEach((d) => {
      ctx.beginPath();
      ctx.arc(d.x, 88, 22, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 24px Prompt, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(d.label, d.x, 90);
    });

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 52px Prompt, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('HSE Smart Board', 240, 68);

    ctx.fillStyle = '#fde68a';
    ctx.font = '600 24px "Noto Sans Thai", Prompt, sans-serif';
    ctx.fillText('แตะแต่ละโซนบนบอร์ดเพื่อสำรวจแบบ Interactive AR', 242, 124);

    applyCanvasTextureToEntity(entityEl, c);
  });
}

function createZoneButtonTexture(entityEl, title, subtitle, bg1, bg2, borderColor) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 132;
  const ctx = c.getContext('2d');

  ctx.shadowColor = borderColor;
  ctx.shadowBlur = 16;

  const grad = ctx.createLinearGradient(0, 0, c.width, 0);
  grad.addColorStop(0, bg1);
  grad.addColorStop(1, bg2);

  drawRoundedRect(ctx, 14, 14, c.width - 28, c.height - 28, 46);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.lineWidth = 4;
  ctx.strokeStyle = borderColor;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 32px Prompt, sans-serif';
  ctx.fillText(title, c.width / 2, 50);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 23px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText(subtitle, c.width / 2, 89);

  applyCanvasTextureToEntity(entityEl, c);
}

function createQuizBadgeTexture(entityEl) {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 156;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, c.width, 0);
  grad.addColorStop(0, '#0284c7');
  grad.addColorStop(1, '#2563eb');

  drawRoundedRect(ctx, 12, 12, c.width - 24, c.height - 24, 42);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 6;
  ctx.strokeStyle = '#fde047';
  ctx.stroke();

  ctx.fillStyle = '#fde047';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 31px Prompt, sans-serif';
  ctx.fillText('💡 DID YOU KNOW?', c.width / 2, 54);

  ctx.fillStyle = '#ffffff';
  ctx.font = '600 26px "Noto Sans Thai", Prompt, sans-serif';
  ctx.fillText('แตะดูเกร็ดความรู้ & Quiz 👆', c.width / 2, 102);

  applyCanvasTextureToEntity(entityEl, c);
}

function createEcoGlobeTexture(entityEl) {
  applyImageTextureOrFallback(entityEl, ASSETS_CONFIG.customGlobeTexture, () => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');

    const ocean = ctx.createLinearGradient(0, 0, 0, c.height);
    ocean.addColorStop(0, '#38bdf8');
    ocean.addColorStop(0.5, '#0284c7');
    ocean.addColorStop(1, '#0369a1');
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, c.width, c.height);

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

    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.ellipse((i * 71 + 40) % 512, 36 + (i % 4) * 50, 38, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    applyCanvasTextureToEntity(entityEl, c, { transparent: false });
  });
}

/* ============================================================================
   4. A-Frame Custom Components (แอนิเมชัน 2.5D & 3D แบบเรียลไทม์)
   ============================================================================ */

/* [Component 1] ใบไม้ฤดูใบไม้ร่วงสีส้ม-ทองร่วงเบาๆ จากต้นไม้ด้านบน */
AFRAME.registerComponent('autumn-leaves', {
  schema: {
    count: { type: 'int', default: 26 },
    width: { type: 'number', default: 1.05 },
    height: { type: 'number', default: 0.72 },
    depth: { type: 'number', default: 0.22 }
  },

  init: function () {
    this.leaves = [];
    const createLeafMaterial = (hexColor) => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      ctx.translate(32, 32);
      ctx.fillStyle = hexColor;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.quadraticCurveTo(22, -8, 16, 12);
      ctx.quadraticCurveTo(6, 22, 0, 22);
      ctx.quadraticCurveTo(-6, 22, -16, 12);
      ctx.quadraticCurveTo(-22, -8, 0, -24);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 251, 235, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(0, 26);
      ctx.stroke();

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false });
    };

    const palette = ['#f97316', '#f59e0b', '#fbbf24', '#ea580c', '#fb923c'];
    const materials = palette.map(createLeafMaterial);
    const geo = new THREE.PlaneGeometry(0.036, 0.036);

    for (let i = 0; i < this.data.count; i++) {
      const mesh = new THREE.Mesh(geo, materials[i % materials.length]);
      const startX = (Math.random() - 0.5) * this.data.width;
      const startY = Math.random() * this.data.height - this.data.height * 0.2;
      const startZ = (Math.random() - 0.5) * this.data.depth;

      mesh.position.set(startX, startY, startZ);
      const s = 0.7 + Math.random() * 0.6;
      mesh.scale.set(s, s, s);
      this.el.object3D.add(mesh);

      this.leaves.push({
        mesh,
        baseX: startX,
        speedY: 0.045 + Math.random() * 0.055,
        swayAmp: 0.025 + Math.random() * 0.035,
        swayFreq: 1.2 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        rotSpeedX: (Math.random() - 0.5) * 1.8,
        rotSpeedY: (Math.random() - 0.5) * 2.2,
        rotSpeedZ: (Math.random() - 0.5) * 1.5
      });
    }
  },

  tick: function (time, delta) {
    const dt = Math.min(delta / 1000, 0.05);
    const t = time / 1000;
    const topY = this.data.height * 0.45;
    const bottomY = -this.data.height * 0.55;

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

/* [Component 2] หัวใจเต้น 3D เหนือไอคอน Health */
AFRAME.registerComponent('pulsing-heart', {
  init: function () {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 256;
    this.canvas.height = 256;
    this.ctx = this.canvas.getContext('2d');
    this.lastDraw = 0;
    this.texture = null;

    const plane = this.el.querySelector('a-plane');
    const attach = () => {
      const mesh = plane.getObject3D('mesh');
      if (!mesh) return;
      this.texture = new THREE.CanvasTexture(this.canvas);
      this.texture.colorSpace = THREE.SRGBColorSpace;
      mesh.material.map = this.texture;
      mesh.material.transparent = true;
      mesh.material.needsUpdate = true;
    };
    if (plane.hasLoaded && plane.getObject3D('mesh')) attach();
    else plane.addEventListener('loaded', attach, { once: true });
  },

  tick: function (time) {
    if (!this.texture || time - this.lastDraw < 33) return;
    this.lastDraw = time;

    const ctx = this.ctx;
    const t = time / 1000;
    ctx.clearRect(0, 0, 256, 256);

    const pulse = 1 + 0.14 * Math.pow(Math.max(0, Math.sin(t * 4.2)), 2);

    // วงคลื่นแสงด้านหลัง
    ctx.beginPath();
    ctx.arc(128, 128, 86 * pulse, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(244, 63, 94, 0.24)';
    ctx.fill();

    ctx.save();
    ctx.translate(128, 134);
    ctx.scale(pulse, pulse);
    ctx.shadowColor = '#fb7185';
    ctx.shadowBlur = 20;
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(0, 48);
    ctx.bezierCurveTo(-86, -8, -88, -76, 0, -34);
    ctx.bezierCurveTo(88, -76, 86, -8, 0, 48);
    ctx.fill();

    // เส้นชีพจรสีขาวบนหัวใจ
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-44, -6);
    ctx.lineTo(-22, -6);
    ctx.lineTo(-10, -28);
    ctx.lineTo(6, 16);
    ctx.lineTo(18, -12);
    ctx.lineTo(28, -6);
    ctx.lineTo(44, -6);
    ctx.stroke();
    ctx.restore();

    this.texture.needsUpdate = true;
  }
});

/* [Component 3] จอคลื่นหัวใจ ECG Pulse แบบเรียลไทม์ */
AFRAME.registerComponent('ecg-pulse', {
  init: function () {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 480;
    this.canvas.height = 300;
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

    if (plane.hasLoaded && plane.getObject3D('mesh')) attach();
    else plane.addEventListener('loaded', attach, { once: true });
  },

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
    if (!this.texture || time - this.lastDraw < 33) return;
    this.lastDraw = time;

    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const t = time / 1000;
    ctx.clearRect(0, 0, w, h);

    drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 28);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#fb7185';
    ctx.stroke();

    ctx.fillStyle = '#fda4af';
    ctx.font = 'bold 26px Prompt, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('❤️ LIVE ECG • 72 BPM', 28, 52);

    const baseline = 185;
    const amp = 74;
    const scroll = (t * 0.68) % 1;

    ctx.save();
    ctx.beginPath();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#34d399';
    ctx.shadowColor = '#34d399';
    ctx.shadowBlur = 14;
    for (let px = 26; px <= w - 26; px += 4) {
      const normX = (px - 26) / (w - 52);
      const y = baseline + this.ecgWave(normX * 2.2 - scroll * 2.2) * amp;
      if (px === 26) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();
    ctx.restore();

    const endY = baseline + this.ecgWave(2.2 - scroll * 2.2) * amp;
    ctx.beginPath();
    ctx.arc(w - 26, endY, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    this.texture.needsUpdate = true;
  }
});

/* [Component 4] มาสคอตพนักงานหญิงสวมหมวกนิรภัย (2.5D Sprite โบกมือให้เข้ากับบอร์ดจริง) */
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
    if (this.useCustomSprite || !this.texture || time - this.lastDraw < 33) return;
    this.lastDraw = time;

    const ctx = this.ctx;
    const t = time / 1000;
    ctx.clearRect(0, 0, 512, 560);

    // กล่องข้อความลอยเหนือหมวก
    const bobBubble = Math.sin(t * 3.5) * 5;
    drawRoundedRect(ctx, 114, 18 + bobBubble, 284, 58, 24);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();

    ctx.fillStyle = '#fde047';
    ctx.font = '800 25px Prompt, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SAFETY FIRST! ⛑️', 256, 48 + bobBubble);

    ctx.save();
    ctx.translate(256, 365);

    // แขนขวา (ฝั่งซ้ายของภาพ) ยกโบกมือทักทาย
    const waveAngle = -0.5 + Math.sin(t * 5.8) * 0.42;
    ctx.save();
    ctx.translate(-68, -22);
    ctx.rotate(waveAngle);
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 34;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-68, -46);
    ctx.stroke();
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(-74, -52, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // แขนซ้าย (ฝั่งขวาของภาพ)
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 34;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(68, -22);
    ctx.lineTo(96, 56);
    ctx.stroke();
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(98, 64, 20, 0, Math.PI * 2);
    ctx.fill();

    // ผมบ๊อบสีน้ำตาลด้านหลังศีรษะ
    ctx.fillStyle = '#5c3317';
    ctx.beginPath();
    ctx.arc(0, -104, 76, 0, Math.PI * 2);
    ctx.fill();

    // ลำตัวเสื้อช่างสีน้ำเงินสด (ตรงตามคาแรกเตอร์บนบอร์ด)
    drawRoundedRect(ctx, -68, -46, 136, 152, 28);
    ctx.fillStyle = '#2563eb';
    ctx.fill();

    // ซิปและกระเป๋าเสื้อสีขาว
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, -40);
    ctx.lineTo(0, 100);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    drawRoundedRect(ctx, -50, 22, 34, 34, 8);
    ctx.fill();
    drawRoundedRect(ctx, 16, 22, 34, 34, 8);
    ctx.fill();

    // ตรากากบาทสีเขียวบนอกซ้าย
    ctx.beginPath();
    ctx.arc(33, -12, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(29, -21, 8, 18);
    ctx.fillRect(24, -16, 18, 8);

    // ใบหน้า
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(0, -106, 66, 0, Math.PI * 2);
    ctx.fill();

    // แก้มอมชมพู
    ctx.fillStyle = 'rgba(251, 113, 133, 0.45)';
    ctx.beginPath();
    ctx.ellipse(-38, -94, 12, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(38, -94, 12, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // ดวงตากระพริบเป็นจังหวะ
    const isBlinking = Math.sin(t * 2.2) > 0.96;
    ctx.fillStyle = '#1e293b';
    if (isBlinking) {
      ctx.fillRect(-34, -112, 16, 4);
      ctx.fillRect(18, -112, 16, 4);
    } else {
      ctx.beginPath();
      ctx.arc(-26, -112, 7.5, 0, Math.PI * 2);
      ctx.arc(26, -112, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-28, -115, 2.5, 0, Math.PI * 2);
      ctx.arc(24, -115, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // รอยยิ้มกว้างสดใส
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(0, -88, 18, 0, Math.PI);
    ctx.fill();

    // หน้าม้าผมน้ำตาล
    ctx.fillStyle = '#5c3317';
    ctx.beginPath();
    ctx.arc(-26, -138, 28, 0, Math.PI);
    ctx.arc(24, -138, 28, 0, Math.PI);
    ctx.fill();

    // หมวกนิรภัยสีเหลือง + ตรากากบาทสีเขียวตรงกลาง (เหมือนบนบอร์ด)
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(0, -132, 74, Math.PI, 0);
    ctx.fill();
    drawRoundedRect(ctx, -86, -138, 172, 20, 10);
    ctx.fillStyle = '#eab308';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, -166, 20, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(-4, -177, 8, 22);
    ctx.fillRect(-11, -170, 22, 8);

    ctx.restore();
    this.texture.needsUpdate = true;
  }
});

/* [Component 5] ไอคอนอุปกรณ์ PPE ลอยขยับเบาๆ เหนือถุงมือ แว่นตา เสื้อสะท้อนแสง */
AFRAME.registerComponent('ppe-floating-icons', {
  init: function () {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 440;
    this.canvas.height = 160;
    this.ctx = this.canvas.getContext('2d');
    this.lastDraw = 0;
    this.texture = null;

    const plane = this.el.querySelector('a-plane');
    const attach = () => {
      const mesh = plane.getObject3D('mesh');
      if (!mesh) return;
      this.texture = new THREE.CanvasTexture(this.canvas);
      this.texture.colorSpace = THREE.SRGBColorSpace;
      mesh.material.map = this.texture;
      mesh.material.transparent = true;
      mesh.material.needsUpdate = true;
    };
    if (plane.hasLoaded && plane.getObject3D('mesh')) attach();
    else plane.addEventListener('loaded', attach, { once: true });
  },

  tick: function (time) {
    if (!this.texture || time - this.lastDraw < 40) return;
    this.lastDraw = time;

    const ctx = this.ctx;
    const t = time / 1000;
    ctx.clearRect(0, 0, 440, 160);

    const items = [
      { x: 75, icon: '🧤', label: 'ถุงมือ', phase: 0 },
      { x: 220, icon: '🥽', label: 'แว่นตา', phase: 1.5 },
      { x: 365, icon: '🦺', label: 'เสื้อกั๊ก', phase: 3.0 }
    ];

    items.forEach((it) => {
      const dy = Math.sin(t * 3.2 + it.phase) * 9;
      ctx.beginPath();
      ctx.arc(it.x, 76 + dy, 46, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#fbbf24';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '38px sans-serif';
      ctx.fillText(it.icon, it.x, 66 + dy);

      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 17px "Noto Sans Thai", sans-serif';
      ctx.fillText(it.label, it.x, 102 + dy);
    });

    this.texture.needsUpdate = true;
  }
});

/* [Component 6] รถรักษ์โลกขับเคลื่อนเบาๆ บนถนนด้านล่างบอร์ด */
AFRAME.registerComponent('eco-car', {
  init: function () {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 256;
    this.canvas.height = 170;
    this.ctx = this.canvas.getContext('2d');
    this.lastDraw = 0;
    this.texture = null;

    const plane = this.el.querySelector('a-plane');
    const attach = () => {
      const mesh = plane.getObject3D('mesh');
      if (!mesh) return;
      this.texture = new THREE.CanvasTexture(this.canvas);
      this.texture.colorSpace = THREE.SRGBColorSpace;
      mesh.material.map = this.texture;
      mesh.material.transparent = true;
      mesh.material.needsUpdate = true;
    };
    if (plane.hasLoaded && plane.getObject3D('mesh')) attach();
    else plane.addEventListener('loaded', attach, { once: true });
  },

  tick: function (time) {
    if (!this.texture || time - this.lastDraw < 40) return;
    this.lastDraw = time;

    const ctx = this.ctx;
    const t = time / 1000;
    ctx.clearRect(0, 0, 256, 170);

    const bounce = Math.abs(Math.sin(t * 7)) * 4;
    // ไอเสียใบไม้ลอยด้านหลังรถ
    const leafDrift = (t * 32) % 45;
    ctx.globalAlpha = 1 - leafDrift / 45;
    ctx.font = '24px sans-serif';
    ctx.fillText('🌿', 185 + leafDrift * 0.7, 96 - leafDrift * 0.6);
    ctx.globalAlpha = 1;

    // ตัวรถสีเขียว Eco
    drawRoundedRect(ctx, 56, 62 - bounce, 130, 52, 20);
    ctx.fillStyle = '#22c55e';
    ctx.fill();
    drawRoundedRect(ctx, 76, 36 - bounce, 84, 38, 16);
    ctx.fillStyle = '#4ade80';
    ctx.fill();

    // หน้าต่าง
    drawRoundedRect(ctx, 88, 44 - bounce, 28, 22, 6);
    drawRoundedRect(ctx, 122, 44 - bounce, 28, 22, 6);
    ctx.fillStyle = '#bae6fd';
    ctx.fill();

    // ล้อรถ
    [88, 154].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, 118, 17, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wx, 118, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#cbd5e1';
      ctx.fill();
    });

    this.texture.needsUpdate = true;
  }
});

/* ============================================================================
   5. สถานะของเกม & Gamification (H - S - E 0/3 + DID YOU KNOW + Certificate)
   ============================================================================ */
const appState = {
  targetFound: false,
  demoMode: false,
  activeModal: null,
  lastTapTime: 0,
  explored: { health: false, safety: false, environment: false },
  dykFilter: 'all',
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
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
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
    if (alive && frame < 240) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(animate);
}

/* ============================================================================
   7. Mission Progress Bar & เงื่อนไขเกียรติบัตร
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

  if ((doneCount === 3 || appState.quizPassed) && !appState.certificateUnlocked) {
    appState.certificateUnlocked = true;
    document.getElementById('btn-open-cert-mini')?.classList.remove('hidden');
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
   8. จัดการ Modals (Health, Safety, Environment, DID YOU KNOW, Certificate)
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
  if (zoneKey) markZoneExplored(zoneKey);
}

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

function updateEcoImpact() {
  const habits = Array.from(document.querySelectorAll('.eco-habit'));
  let co2 = 0, water = 0, kwh = 0;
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

/* โซนลูกโลก DID YOU KNOW?: เกร็ดความรู้ + สลับไปเล่น Quiz */
function renderDidYouKnowFacts(filter = 'all') {
  appState.dykFilter = filter;
  document.querySelectorAll('[data-dyk-cat]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.dykCat === filter);
  });

  const listEl = document.getElementById('dyk-facts-list');
  if (!listEl) return;

  const items = filter === 'all'
    ? DID_YOU_KNOW_FACTS
    : DID_YOU_KNOW_FACTS.filter((f) => f.category === filter);

  listEl.innerHTML = items.map((f) => `
    <article class="dyk-fact-card cat-${f.category}">
      <div class="dyk-fact-head">
        <span class="dyk-fact-badge">${f.badge}</span>
        <span class="dyk-fact-stat">${f.stat}</span>
      </div>
      <h4>${f.title}</h4>
      <p>${f.detail}</p>
    </article>
  `).join('');
}

function switchDidYouKnowMode(mode) {
  document.querySelectorAll('[data-dyk-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.dykMode === mode);
  });
  const factsPanel = document.getElementById('dyk-facts-panel');
  const quizBody = document.getElementById('quiz-body');
  if (mode === 'facts') {
    factsPanel?.classList.remove('hidden');
    quizBody?.classList.add('hidden');
  } else {
    factsPanel?.classList.add('hidden');
    quizBody?.classList.remove('hidden');
    startQuizQuestions();
  }
}

function openDidYouKnowModal(defaultMode = 'facts') {
  renderDidYouKnowFacts(appState.dykFilter);
  openModal('modal-quiz');
  switchDidYouKnowMode(defaultMode);
}

function startQuizQuestions() {
  appState.quizIndex = 0;
  appState.quizScore = 0;
  appState.quizAnswered = false;
  renderQuizQuestion();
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
          <button id="btn-quiz-done" class="btn-primary">${passed ? '🏆 ดูเกียรติบัตร' : 'ดูเกร็ดความรู้ต่อ'}</button>
        </div>
      </div>
    `;

    document.getElementById('btn-quiz-retry')?.addEventListener('click', startQuizQuestions);
    document.getElementById('btn-quiz-done')?.addEventListener('click', () => {
      if (appState.certificateUnlocked) openCertificateModal();
      else switchDidYouKnowMode('facts');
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
      ${q.options.map((opt, idx) => `<button class="quiz-option" data-opt-idx="${idx}">${opt}</button>`).join('')}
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

  document.querySelectorAll('#quiz-body .quiz-option').forEach((btn, idx) => {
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
  const today = new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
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

  const bg = ctx.createRadialGradient(600, 120, 60, 600, 420, 720);
  bg.addColorStop(0, '#1e293b');
  bg.addColorStop(1, '#091122');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 10;
  ctx.strokeRect(32, 32, c.width - 64, c.height - 64);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(52, 52, c.width - 104, c.height - 104);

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
   9. ถ่ายภาพหน้าจอ AR (Capture Snapshot)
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

  const flash = document.getElementById('flash-overlay');
  if (flash) {
    flash.classList.add('flash');
    setTimeout(() => flash.classList.remove('flash'), 120);
  }
  sfx.playShutter();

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

  if (!appState.demoMode && videoEl && videoEl.readyState >= 2 && videoEl.videoWidth > 0) {
    const vw = videoEl.videoWidth;
    const vh = videoEl.videoHeight;
    const scale = Math.max(w / vw, h / vh);
    const drawW = vw * scale;
    const drawH = vh * scale;
    ctx.drawImage(videoEl, (w - drawW) / 2, (h - drawH) / 2, drawW, drawH);
  } else {
    // พื้นหลังสดใสในโหมดรูปบอร์ดจริง
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#e0f2fe');
    bg.addColorStop(0.55, '#bae6fd');
    bg.addColorStop(1, '#dcfce7');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.drawImage(glCanvas, 0, 0, w, h);

  const barH = Math.round(76 * dpr);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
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
  out.toBlob((blob) => { latestSnapshotBlob = blob; }, 'image/png');

  document.getElementById('snapshot-preview-img').src = dataUrl;
  document.getElementById('btn-download-snapshot').href = dataUrl;
  openModal('modal-snapshot');
}

/* ============================================================================
   10. โหมดรูปบอร์ดจริง (Board Preview Mode) — แสดงภาพบอร์ดจริงเต็มจอ + 3D ซ้อนพอดีเป๊ะ
   ============================================================================ */
function fitBoardToViewport() {
  if (!appState.demoMode) return;
  const targetEl = document.getElementById('ar-target');
  if (!targetEl) return;
  const aspect = window.innerWidth / window.innerHeight;
  // คำนวณระยะ z ให้บอร์ดกว้างพอดีกับหน้าจอมือถือและคอมพิวเตอร์โดยไม่ล้นขอบ
  const distZ = aspect < 0.85 ? -1.42 : aspect < 1.25 ? -1.12 : -0.92;
  const posY = aspect < 0.85 ? -0.02 : -0.01;
  targetEl.setAttribute('position', `0 ${posY} ${distZ}`);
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
  const boardPlane = document.getElementById('board-backdrop-plane');
  if (boardPlane) boardPlane.setAttribute('visible', 'true');

  if (targetEl) {
    targetEl.removeAttribute('mindar-image-target');
    fitBoardToViewport();
    targetEl.setAttribute('scale', '1 1 1');
    targetEl.object3D.visible = true;
  }

  sfx.playFound();
  showToast('เปิดบอร์ดจริงแล้ว! แตะที่โซนต่างๆ หรือรูปลูกโลกมุมขวาบนได้เลย');
}

function setupBoardParallaxTilt() {
  const targetEl = document.getElementById('ar-target');
  if (!targetEl) return;
  let dragging = false;
  let startX = 0, startY = 0;

  const updateTilt = (dx, dy) => {
    if (!appState.demoMode || appState.activeModal) return;
    const rotY = Math.max(-14, Math.min(14, dx * 0.04));
    const rotX = Math.max(-10, Math.min(10, dy * 0.04));
    targetEl.setAttribute('rotation', `${rotX} ${rotY} 0`);
  };

  window.addEventListener('pointerdown', (e) => {
    if (!appState.demoMode || appState.activeModal) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateTilt(e.clientX - startX, e.clientY - startY);
  });

  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    if (appState.demoMode) targetEl.setAttribute('rotation', '0 0 0');
  });
}

/* ============================================================================
   11. เชื่อมต่ออีเวนต์ทั้งหมดเมื่อหน้าเว็บพร้อม
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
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

  renderHealthTab('food');
  updateEcoImpact();
  renderDidYouKnowFacts('all');
  setupBoardParallaxTilt();
  window.addEventListener('resize', fitBoardToViewport);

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
      showToast('กล้องพร้อมแล้ว! ส่องไปที่บอร์ด HSE ได้เลย');
    });

    sceneEl.addEventListener('arError', (ev) => {
      console.warn('MindAR Error:', ev);
      if (appState.demoMode) return;
      loadingOverlay?.classList.add('hidden');
      scanningOverlay?.classList.add('hidden');
      errorOverlay?.classList.remove('hidden');
    });
  }

  // Fallback หากกล้องใช้เวลาโหลดนาน
  setTimeout(() => {
    if (!appState.demoMode && loadingOverlay && !loadingOverlay.classList.contains('hidden')) {
      loadingOverlay.classList.add('hidden');
      scanningOverlay?.classList.remove('hidden');
    }
  }, 9000);

  if (targetEl) {
    targetEl.addEventListener('targetFound', () => {
      if (appState.demoMode) return;
      appState.targetFound = true;
      document.getElementById('board-backdrop-plane')?.setAttribute('visible', 'false');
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

  // แตะวัตถุ 3D ผ่าน Raycaster
  const handleZoneOpen = (zone) => {
    const now = Date.now();
    if (now - appState.lastTapTime < 320 || appState.activeModal) return;
    appState.lastTapTime = now;

    if (zone === 'health') openModal('modal-health', 'health');
    else if (zone === 'safety') openModal('modal-safety', 'safety');
    else if (zone === 'environment') openModal('modal-environment', 'environment');
    else if (zone === 'quiz') openDidYouKnowModal('facts');
  };

  document.querySelectorAll('.clickable[data-zone]').forEach((el) => {
    el.addEventListener('click', () => handleZoneOpen(el.getAttribute('data-zone')));
  });

  // แตะเหรียญตรา H - S - E - รู้หรือไม่ ด้านบน
  document.querySelectorAll('.hse-badge[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const z = btn.dataset.open;
      if (z === 'quiz') openDidYouKnowModal('facts');
      else openModal(`modal-${z}`, z);
    });
  });

  // ปุ่มสลับโหมดระหว่าง กล้อง AR กับ รูปบอร์ดจริง
  document.getElementById('btn-toggle-board-mode')?.addEventListener('click', () => {
    if (appState.demoMode) {
      window.location.reload();
    } else {
      enableBoardPreviewMode();
    }
  });
  document.getElementById('btn-loading-preview')?.addEventListener('click', enableBoardPreviewMode);
  document.getElementById('btn-demo-mode')?.addEventListener('click', enableBoardPreviewMode);
  document.getElementById('btn-retry-ar')?.addEventListener('click', () => window.location.reload());

  // ปิด Modal
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.playTap();
      closeAllModals();
    });
  });
  document.getElementById('modal-backdrop')?.addEventListener('click', closeAllModals);

  // Health Tabs
  document.querySelectorAll('[data-health-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.playTap();
      renderHealthTab(btn.dataset.healthTab);
    });
  });

  // PPE Checklist
  document.querySelectorAll('.ppe-checkbox').forEach((box) => {
    box.closest('.ppe-item')?.classList.toggle('is-checked', box.checked);
    box.addEventListener('change', () => {
      box.closest('.ppe-item')?.classList.toggle('is-checked', box.checked);
      sfx.playCheck(box.checked);
      updatePPEProgress();
    });
  });

  // Environment Calculator
  document.querySelectorAll('.eco-habit').forEach((toggle) => {
    toggle.closest('.eco-toggle-card')?.classList.toggle('is-checked', toggle.checked);
    toggle.addEventListener('change', () => {
      toggle.closest('.eco-toggle-card')?.classList.toggle('is-checked', toggle.checked);
      sfx.playCheck(toggle.checked);
      updateEcoImpact();
    });
  });

  // DID YOU KNOW? Tabs & Category Filters
  document.querySelectorAll('[data-dyk-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.playTap();
      switchDidYouKnowMode(btn.dataset.dykMode);
    });
  });
  document.querySelectorAll('[data-dyk-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.playTap();
      renderDidYouKnowFacts(btn.dataset.dykCat);
    });
  });
  document.getElementById('btn-goto-quiz-tab')?.addEventListener('click', () => {
    sfx.playTap();
    switchDidYouKnowMode('quiz');
  });
  document.getElementById('btn-speak-dyk')?.addEventListener('click', () => {
    speakThai(VOICE_SCRIPTS.didyouknow);
  });

  // Sound FX & Voice Narration
  const sfxBtn = document.getElementById('btn-toggle-sfx');
  sfxBtn?.addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    sfxBtn.setAttribute('aria-pressed', String(sfx.enabled));
    document.getElementById('sfx-icon').textContent = sfx.enabled ? '🔊' : '🔇';
    document.getElementById('sfx-label').textContent = sfx.enabled ? 'เสียง FX: เปิด' : 'เสียง FX: ปิด';
    if (sfx.enabled) sfx.playTap();
  });

  document.getElementById('btn-voice-narration')?.addEventListener('click', () => {
    if (voiceState.speaking) {
      stopSpeaking();
      return;
    }
    let script = VOICE_SCRIPTS.overview;
    if (appState.activeModal === 'modal-health') script = VOICE_SCRIPTS.health;
    else if (appState.activeModal === 'modal-safety') script = VOICE_SCRIPTS.safety;
    else if (appState.activeModal === 'modal-environment') script = VOICE_SCRIPTS.environment;
    else if (appState.activeModal === 'modal-quiz') script = VOICE_SCRIPTS.didyouknow;
    else if (appState.activeModal === 'modal-certificate') script = VOICE_SCRIPTS.certificate;
    speakThai(script);
  });

  document.querySelectorAll('[data-speak-zone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const z = btn.dataset.speakZone;
      if (VOICE_SCRIPTS[z]) speakThai(VOICE_SCRIPTS[z]);
    });
  });

  // Snapshot & Share
  document.getElementById('btn-snapshot')?.addEventListener('click', captureARSnapshot);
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

  // Certificate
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
});
