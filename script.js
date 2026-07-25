/* ============ Kitten mascot (original elegant kawaii kitten, no Hello Kitty resemblance) ============ */
function kittenSVG(pose, accessory) {
  // pose: 'default' | 'wave' | 'point' | 'clap' | 'wink' | 'excited' | 'bye'
  // accessory: '' | 'partyhat' | 'gift' | 'letter' | 'sparkleBg'
  const rightPaw = {
    default: '',
    wave: `<g transform="translate(150 116) rotate(-18)"><ellipse cx="0" cy="0" rx="10" ry="15" fill="#fff"/></g>`,
    point: `<g transform="translate(152 100) rotate(-32)"><ellipse cx="0" cy="0" rx="9" ry="17" fill="#fff"/></g>`,
    clap: `<g transform="translate(120 122)"><ellipse cx="0" cy="0" rx="10" ry="13" fill="#fff"/></g><g transform="translate(80 122)"><ellipse cx="0" cy="0" rx="10" ry="13" fill="#fff"/></g>`,
    bye: `<g transform="translate(150 110) rotate(-28)"><ellipse cx="0" cy="0" rx="10" ry="15" fill="#fff"/></g>`,
    excited: `<g transform="translate(146 122) rotate(-10)"><ellipse cx="0" cy="0" rx="9" ry="13" fill="#fff"/></g>`
  };
  const eyes = pose === 'wink'
    ? `<ellipse cx="80" cy="80" rx="5.5" ry="7.5" fill="#3a2230"/><path d="M112 80 Q119 75 126 80" stroke="#3a2230" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : (pose === 'excited' || pose === 'clap')
    ? `<circle cx="80" cy="80" r="7" fill="#3a2230"/><circle cx="120" cy="80" r="7" fill="#3a2230"/><circle cx="77.5" cy="76.5" r="2.2" fill="#fff"/><circle cx="117.5" cy="76.5" r="2.2" fill="#fff"/><circle cx="83" cy="83" r="1.2" fill="#fff" opacity="0.8"/><circle cx="123" cy="83" r="1.2" fill="#fff" opacity="0.8"/>`
    : `<ellipse cx="80" cy="80" rx="5.5" ry="7.5" fill="#3a2230"/><ellipse cx="120" cy="80" rx="5.5" ry="7.5" fill="#3a2230"/><circle cx="77.5" cy="76.5" r="2" fill="#fff"/><circle cx="117.5" cy="76.5" r="2" fill="#fff"/>`;

  const accessories = {
    partyhat: `<g transform="translate(100 20) rotate(6)">
        <path d="M-16 26 L0 -18 L16 26 Z" fill="#C2185B"/>
        <path d="M-16 26 L0 -18 L16 26 Z" fill="url(#hatStripes)" opacity="0.5"/>
        <circle cx="0" cy="-18" r="5" fill="#FFD966"/>
        <path d="M-16 26 Q0 34 16 26" stroke="#B3003C" stroke-width="3" fill="none"/>
      </g>
      <defs><pattern id="hatStripes" width="10" height="10" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="5" height="10" fill="#fff"/></pattern></defs>`,
    gift: `<g transform="translate(148 128) rotate(-6)">
        <rect x="-16" y="-14" width="32" height="26" rx="3" fill="#FF6B9A"/>
        <rect x="-16" y="-4" width="32" height="6" fill="#fff" opacity="0.85"/>
        <rect x="-3" y="-14" width="6" height="26" fill="#fff" opacity="0.85"/>
        <path d="M-6 -14 Q-10 -22 0 -18 Q10 -22 6 -14" fill="none" stroke="#fff" stroke-width="2.5"/>
      </g>`,
    letter: `<g transform="translate(148 126) rotate(-8)">
        <rect x="-15" y="-10" width="30" height="20" rx="2" fill="#fff"/>
        <path d="M-15 -10 L0 2 L15 -10" fill="none" stroke="#E75480" stroke-width="2"/>
      </g>`,
    sparkleBg: `<g opacity="0.9">
        <path d="M30 40 l3 8 8 3 -8 3 -3 8 -3-8 -8-3 8-3 z" fill="#fff"/>
        <path d="M170 60 l2.5 6.5 6.5 2.5 -6.5 2.5 -2.5 6.5 -2.5-6.5 -6.5-2.5 6.5-2.5 z" fill="#fff"/>
        <path d="M164 150 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2 z" fill="#fff"/>
      </g>`
  };

  return `<svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg">
    ${accessories.sparkleBg && accessory === 'sparkleBg' ? accessories.sparkleBg : ''}
    <ellipse cx="100" cy="132" rx="54" ry="47" fill="#fff"/>
    <circle cx="100" cy="80" r="46" fill="#fff"/>
    <path d="M62 46 L50 18 L82 40 Z" fill="#fff"/>
    <path d="M138 46 L150 18 L118 40 Z" fill="#fff"/>
    <path d="M67 40 L59 25 L79 38 Z" fill="#F6B8C6"/>
    <path d="M133 40 L141 25 L121 38 Z" fill="#F6B8C6"/>
    ${eyes}
    <path d="M90 98 Q100 105 110 98" stroke="#3a2230" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="91" rx="4" ry="3.2" fill="#F49CB1"/>
    <ellipse cx="60" cy="90" rx="8" ry="5" fill="#FFC9D6" opacity="0.7"/>
    <ellipse cx="140" cy="90" rx="8" ry="5" fill="#FFC9D6" opacity="0.7"/>
    <path d="M60 88 Q40 84 30 88 M60 94 Q38 96 28 98" stroke="#eec3cd" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M140 88 Q160 84 170 88 M140 94 Q162 96 172 98" stroke="#eec3cd" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <g transform="translate(100 44) rotate(-8)">
      <path d="M-18 0 C-30 -14 -14 -22 0 -6 C14 -22 30 -14 18 0 C30 14 14 22 0 6 C-14 22 -30 14 -18 0 Z" fill="#E75480"/>
      <circle cx="0" cy="0" r="6" fill="#C2185B"/>
    </g>
    ${rightPaw[pose] || ''}
    ${accessory === 'partyhat' ? accessories.partyhat : ''}
    ${accessory === 'gift' ? accessories.gift : ''}
    ${accessory === 'letter' ? accessories.letter : ''}
  </svg>`;
}

function paintKittens() {
  const map = {
    'kitten-password': ['default', ''],
    'kitten-welcome': ['wave', ''],
    'kitten-countdown': ['excited', 'sparkleBg'],
    'kitten-cake': ['point', 'partyhat'],
    'kitten-balloons': ['excited', ''],
    'kitten-letter': ['default', 'letter'],
    'kitten-ribbon': ['point', 'gift'],
    'kitten-final': ['clap', 'sparkleBg'],
    'kitten-ending': ['bye', '']
  };
  Object.entries(map).forEach(([id, [pose, accessory]]) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = kittenSVG(pose, accessory);
  });
  const letterKitten = document.getElementById('letter-kitten');
  if (letterKitten) letterKitten.innerHTML = kittenSVG('excited', 'letter');
}

/* ============ Screen navigation ============ */
function switchScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  target.classList.add('active');
  playPop();

  const card = target.querySelector('.glass-card');
  if (card) {
    card.classList.remove('enter');
    void card.offsetWidth; // force reflow so animation restarts every visit
    card.classList.add('enter');
  }
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-next]');
  if (btn) switchScreen(btn.getAttribute('data-next'));
});

function revealButton(btn) {
  btn.classList.remove('hidden');
  btn.style.opacity = '0';
  btn.style.transform = 'translateY(10px)';
  requestAnimationFrame(() => {
    btn.style.transition = 'opacity .5s ease, transform .5s ease';
    btn.style.opacity = '1';
    btn.style.transform = 'translateY(0)';
  });
}

/* ============ Sparkle canvas (subtle, twinkle only — no drifting) ============ */
(function sparkles() {
  const canvas = document.getElementById('sparkle-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, points = [];
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    points = Array.from({ length: 55 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.01
    }));
  }
  window.addEventListener('resize', resize);
  resize();
  function tick(t) {
    ctx.clearRect(0, 0, w, h);
    points.forEach(p => {
      const alpha = 0.25 + 0.55 * Math.abs(Math.sin(p.phase + t * p.speed * 0.001));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* ============ Ambient generative audio (Web Audio API, no external files) ============ */
const AudioEngine = (() => {
  let ctx, masterGain, padNodes = [], isPlaying = false, popBuffer;

  function init() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0;
    masterGain.connect(ctx.destination);
    buildPad();
  }

  function buildPad() {
    // Soft rose-piano-like pad: a few detuned sine/triangle oscillators over a slow filtered chord loop
    const chord = [261.63, 329.63, 392.0, 523.25]; // C E G C - warm major chord
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1400;
    filter.connect(masterGain);

    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = 0.05;
      // slow gentle amplitude breathing
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.06 + i * 0.015;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.025;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      lfo.start();
      padNodes.push(osc, lfo);
    });
  }

  function playPop() {
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(700, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(340, ctx.currentTime + 0.09);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.16);
  }

  function toggle() {
    init();
    if (ctx.state === 'suspended') ctx.resume();
    isPlaying = !isPlaying;
    masterGain.gain.cancelScheduledValues(ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(isPlaying ? 0.5 : 0.0, ctx.currentTime + 0.8);
    return isPlaying;
  }

  return { init, toggle, playPop: () => playPop(), get playing() { return isPlaying; } };
})();

function playPop() { try { AudioEngine.playPop(); } catch (e) {} }

const soundToggle = document.getElementById('sound-toggle');
const iconOn = document.getElementById('sound-icon-on');
const iconOff = document.getElementById('sound-icon-off');
soundToggle.addEventListener('click', () => {
  const playing = AudioEngine.toggle();
  iconOn.style.display = playing ? 'block' : 'none';
  iconOff.style.display = playing ? 'none' : 'block';
});

/* ============ Loading screen ============ */
window.addEventListener('load', () => {
  const fill = document.getElementById('loading-fill');
  const pct = document.getElementById('loading-percent');
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 9 + 4;
    if (p >= 100) {
      p = 100;
      clearInterval(iv);
      setTimeout(() => switchScreen('screen-password'), 450);
    }
    fill.style.width = p + '%';
    pct.textContent = Math.floor(p) + '%';
  }, 160);
  paintKittens();
});

/* ============ Password screen ============ */
(function passwordLock() {
  const PASSCODE = '0708';
  let entered = '';
  const dots = document.querySelectorAll('.dot');
  const shell = document.getElementById('phone-shell');
  const keypad = document.getElementById('keypad');

  function renderDots() {
    dots.forEach((d, i) => d.classList.toggle('filled', i < entered.length));
  }

  function wrongAttempt() {
    shell.classList.add('shake');
    setTimeout(() => {
      shell.classList.remove('shake');
      entered = '';
      renderDots();
    }, 500);
  }

  function correctAttempt() {
    shell.classList.add('unlocked');
    AudioEngine.init();
    document.getElementById('sound-toggle').classList.remove('hidden');
    setTimeout(() => switchScreen('screen-welcome'), 700);
  }

  keypad.addEventListener('click', (e) => {
    const key = e.target.closest('.key');
    if (!key) return;
    key.classList.add('pressed');
    setTimeout(() => key.classList.remove('pressed'), 150);
    const val = key.getAttribute('data-key');

    if (val === 'clear') { entered = ''; renderDots(); return; }
    if (val === 'back') { entered = entered.slice(0, -1); renderDots(); return; }
    if (entered.length >= 4) return;

    entered += val;
    renderDots();
    if (entered.length === 4) {
      setTimeout(() => {
        if (entered === PASSCODE) correctAttempt();
        else wrongAttempt();
      }, 200);
    }
  });
})();

/* ============ Countdown to real birthday (Aug 7) ============ */
(function countdown() {
  const el = document.getElementById('countdown-days');
  function daysToNextBirthday() {
    const now = new Date();
    const year = now.getFullYear();
    let next = new Date(year, 7, 7); // month index 7 = August, day 7
    next.setHours(0,0,0,0);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (next < today) next = new Date(year + 1, 7, 7);
    const diff = Math.ceil((next - today) / (1000 * 60 * 60 * 24));
    return diff;
  }
  el.textContent = daysToNextBirthday();
})();

/* ============ Cake candles ============ */
(function cake() {
  const candles = document.querySelectorAll('.candle');
  const wrap = document.getElementById('cake-wrap');
  const hint = document.getElementById('cake-hint');
  const nextBtn = document.getElementById('btn-cake-next');
  let blownCount = 0;

  const candleX = { '0': 34, '1': 50, '2': 66 }; // approx % position of each candle in the cake art

  function spawnSmoke(candleIndex) {
    const leftPct = candleX[candleIndex] ?? 50;
    for (let i = 0; i < 4; i++) {
      const puff = document.createElement('div');
      puff.className = 'smoke-puff';
      puff.style.left = `calc(${leftPct}% + ${(Math.random() - 0.5) * 14}px)`;
      puff.style.top = '18%';
      puff.style.setProperty('--dx', `${(Math.random() - 0.5) * 40}px`);
      puff.style.animationDelay = `${i * 70}ms`;
      wrap.appendChild(puff);
      setTimeout(() => puff.remove(), 1100 + i * 70);
    }
  }

  candles.forEach(c => {
    c.addEventListener('click', () => {
      if (c.classList.contains('blown')) return;
      c.classList.add('blown');
      spawnSmoke(c.getAttribute('data-candle'));
      blownCount++;
      if (blownCount === candles.length) {
        hint.textContent = 'Your wish is on its way ✨';
        revealButton(nextBtn);
        fireConfetti();
      }
    });
  });
})();

/* ============ Balloons ============ */
(function balloons() {
  const field = document.getElementById('balloon-field');
  const balloonEls = document.querySelectorAll('.balloon');
  const quoteEl = document.getElementById('quote-reveal');
  const nextBtn = document.getElementById('btn-balloons-next');
  let poppedCount = 0;

  balloonEls.forEach(b => {
    b.addEventListener('click', () => {
      if (b.classList.contains('popped')) return;
      b.classList.add('popped');

      // Fly the quote up from this exact balloon, drifting toward/away from center
      const fieldRect = field.getBoundingClientRect();
      const balloonRect = b.getBoundingClientRect();
      const leftPx = balloonRect.left - fieldRect.left + balloonRect.width / 2;
      const xFraction = leftPx / fieldRect.width; // 0 (left) .. 1 (right)
      const drift = (xFraction - 0.5) * 160; // left balloons drift left, right balloons drift right

      const q = document.createElement('span');
      q.className = 'flying-quote';
      q.textContent = '"' + b.getAttribute('data-quote') + '"';
      q.style.left = leftPx + 'px';
      q.style.setProperty('--dx', drift + 'px');
      field.appendChild(q);
      setTimeout(() => q.remove(), 1600);

      quoteEl.textContent = '"' + b.getAttribute('data-quote') + '"';
      poppedCount++;
      if (poppedCount === balloonEls.length) {
        setTimeout(() => {
          revealButton(nextBtn);
          fireConfetti();
        }, 500);
      }
    });
  });
})();

/* ============ Letter / envelope ============ */
(function letter() {
  const envelope = document.getElementById('envelope');
  const hint = document.getElementById('envelope-hint');
  const nextBtn = document.getElementById('btn-letter-next');

  envelope.addEventListener('click', () => {
    if (envelope.classList.contains('open')) return;
    envelope.classList.add('open');
    hint.textContent = '';
    setTimeout(() => revealButton(nextBtn), 900);
  });
})();

/* ============ Ribbon / gift reveal ============ */
(function ribbon() {
  const frame = document.getElementById('gift-frame');
  const card = frame.closest('.glass-card');
  const tag = document.getElementById('gift-tag');
  const nextBtn = document.getElementById('btn-ribbon-next');

  function spawnFloatingHearts() {
    const cardRect = card.getBoundingClientRect();
    const frameRect = frame.getBoundingClientRect();
    const centerX = frameRect.left - cardRect.left + frameRect.width / 2;
    for (let i = 0; i < 8; i++) {
      const h = document.createElement('span');
      h.className = 'float-heart';
      h.textContent = ['💗', '💕', '✨'][i % 3];
      h.style.left = (centerX + (Math.random() - 0.5) * frameRect.width * 0.8) + 'px';
      h.style.bottom = '120px';
      h.style.animationDelay = (i * 100) + 'ms';
      card.appendChild(h);
      setTimeout(() => h.remove(), 2200 + i * 100);
    }
  }

  function reveal() {
    if (frame.classList.contains('revealed')) return;
    frame.classList.add('revealed');
    fireConfetti();
    spawnFloatingHearts();
    if (typeof confetti === 'function' && confetti.shapeFromText) {
      try {
        const heartShape = confetti.shapeFromText({ text: '💗', scalar: 2 });
        confetti({ particleCount: 24, spread: 80, origin: { y: 0.5 }, shapes: [heartShape], scalar: 2 });
      } catch (e) {}
    }
    setTimeout(() => revealButton(nextBtn), 900);
  }
  tag.addEventListener('click', reveal);
  frame.addEventListener('click', reveal);
})();

/* ============ Confetti helper ============ */
function fireConfetti() {
  if (typeof confetti !== 'function') return;
  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#E75480', '#C2185B', '#FF6B9A', '#FFFFFF', '#B3003C']
  });
}

/* ============ Final wishes: fireworks canvas ============ */
(function fireworks() {
  const canvas = document.getElementById('fireworks-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [], running = false, w, h;

  function resize() {
    w = canvas.width = canvas.clientWidth;
    h = canvas.height = canvas.clientHeight;
  }
  window.addEventListener('resize', resize);

  function burst(x, y) {
    const colors = ['#E75480', '#C2185B', '#FF6B9A', '#FFFFFF', '#B3003C'];
    for (let i = 0; i < 40; i++) {
      const angle = (Math.PI * 2 * i) / 40;
      const speed = Math.random() * 3 + 1.5;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function loop() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.life -= 0.014;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0);
    requestAnimationFrame(loop);
  }

  let started = false;
  const finalScreen = document.getElementById('screen-final');
  const observer = new MutationObserver(() => {
    if (finalScreen.classList.contains('active') && !started) {
      started = true;
      resize();
      running = true;
      loop();
      let bursts = 0;
      const iv = setInterval(() => {
        burst(w * (0.2 + Math.random() * 0.6), h * (0.2 + Math.random() * 0.4));
        bursts++;
        if (bursts >= 6) clearInterval(iv);
      }, 450);
      fireConfetti();
    }
  });
  observer.observe(finalScreen, { attributes: true, attributeFilter: ['class'] });
})();

/* ============ Restart ============ */
document.getElementById('btn-restart').addEventListener('click', () => {
  switchScreen('screen-welcome');
});
