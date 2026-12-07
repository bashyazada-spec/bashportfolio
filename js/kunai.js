(function () {
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var launchEl = document.querySelector('#about .portrait_history');
  var stickSection = document.getElementById('build-together');
  var anchorEl = document.getElementById('kunai-anchor');
  if (!launchEl || !stickSection || !anchorEl) return;

  function buildKunaiSvg(suffix, isStuck) {
    var bl = 'k-bl-' + suffix;
    var bm = 'k-bm-' + suffix;
    var br = 'k-br-' + suffix;
    var bo = 'k-bo-' + suffix;
    var co = 'k-co-' + suffix;
    var rg = 'k-rg-' + suffix;
    var gr = 'k-gr-' + suffix;
    var sh = 'k-sh-' + suffix;
    return (
      '<svg class="kunai_svg" viewBox="0 0 120 420" xmlns="http://www.w3.org/2000/svg">' +
      '  <defs>' +
      '    <linearGradient id="' + bl + '" x1="0%" y1="15%" x2="100%" y2="85%">' +
      '      <stop offset="0%" stop-color="#f2f5f9"/>' +
      '      <stop offset="42%" stop-color="#b5bec8"/>' +
      '      <stop offset="100%" stop-color="#5d6671"/>' +
      '    </linearGradient>' +
      '    <linearGradient id="' + bm + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '      <stop offset="0%" stop-color="#cad2da"/>' +
      '      <stop offset="55%" stop-color="#7c858f"/>' +
      '      <stop offset="100%" stop-color="#484f58"/>' +
      '    </linearGradient>' +
      '    <linearGradient id="' + br + '" x1="0%" y1="10%" x2="100%" y2="90%">' +
      '      <stop offset="0%" stop-color="#58606a"/>' +
      '      <stop offset="48%" stop-color="#2a2f36"/>' +
      '      <stop offset="100%" stop-color="#111418"/>' +
      '    </linearGradient>' +
      '    <linearGradient id="' + bo + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '      <stop offset="0%" stop-color="#4c535c"/>' +
      '      <stop offset="38%" stop-color="#1d2126"/>' +
      '      <stop offset="100%" stop-color="#0b0d10"/>' +
      '    </linearGradient>' +
      '    <linearGradient id="' + co + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '      <stop offset="0%" stop-color="#707882"/>' +
      '      <stop offset="28%" stop-color="#c3cbd3"/>' +
      '      <stop offset="58%" stop-color="#393f46"/>' +
      '      <stop offset="100%" stop-color="#14171a"/>' +
      '    </linearGradient>' +
      '    <linearGradient id="' + rg + '" x1="15%" y1="10%" x2="85%" y2="90%">' +
      '      <stop offset="0%" stop-color="#aeb7c0"/>' +
      '      <stop offset="40%" stop-color="#4b5159"/>' +
      '      <stop offset="100%" stop-color="#13161a"/>' +
      '    </linearGradient>' +
      '    <linearGradient id="' + sh + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '      <stop offset="0%" stop-color="rgba(255,255,255,0)"/>' +
      '      <stop offset="48%" stop-color="rgba(255,255,255,0.68)"/>' +
      '      <stop offset="54%" stop-color="rgba(255,255,255,0.12)"/>' +
      '      <stop offset="100%" stop-color="rgba(255,255,255,0)"/>' +
      '    </linearGradient>' +
      '    <filter id="' + gr + '" x="-5%" y="-5%" width="110%" height="110%">' +
      '      <feTurbulence type="fractalNoise" baseFrequency="0.9 0.08" numOctaves="2" seed="11" result="n"/>' +
      '      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" in="n" result="g"/>' +
      '      <feComposite in="g" in2="SourceGraphic" operator="atop"/>' +
      '    </filter>' +
      '  </defs>' +

      /* Crimson silk tassel attached to throwing ring */
      '  <g class="kunai_tassel_group">' +
      '    <path class="kunai_tassel_a" d="M 60 22 Q 66 -8 58 -38" fill="none" stroke="#941c2f" stroke-width="4.2" stroke-linecap="round"/>' +
      '    <path class="kunai_tassel_b" d="M 60 22 Q 52 -12 64 -44" fill="none" stroke="#c92c43" stroke-width="2.4" stroke-linecap="round"/>' +
      '    <circle cx="60" cy="21" r="4" fill="#5e101c" stroke="#b8293e" stroke-width="1"/>' +
      '  </g>' +

      /* Forged throwing ring (Kashira) */
      '  <path fill="url(#' + rg + ')" fill-rule="evenodd" d="M 60 22 A 20 20 0 1 0 60 62 A 20 20 0 1 0 60 22 Z M 60 31 A 11 11 0 1 1 60 53 A 11 11 0 1 1 60 31 Z"/>' +
      '  <path d="M 44 37 A 17 17 0 0 1 70 27" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.3" stroke-linecap="round"/>' +
      '  <circle cx="60" cy="42" r="11.2" fill="none" stroke="rgba(0,0,0,0.55)" stroke-width="1.4"/>' +

      /* Ferrule / tang collar */
      '  <rect x="52.5" y="60" width="15" height="10" rx="2" fill="url(#' + co + ')"/>' +
      '  <line x1="53" y1="64" x2="67" y2="64" stroke="rgba(0,0,0,0.45)" stroke-width="1.1"/>' +

      /* Handle core with crimson silk under-wrap */
      '  <rect x="52" y="69" width="16" height="92" rx="1.5" fill="#7a1626"/>' +
      '  <rect x="52" y="69" width="7" height="92" fill="rgba(255,140,155,0.16)"/>' +

      /* Overlapping Tsuka-ito diamond cord wraps */
      '  <g stroke="rgba(255,255,255,0.12)" stroke-width="0.6">' +
      '    <path d="M51 73 L69 83 L69 89 L51 79 Z" fill="#17191d"/>' +
      '    <path d="M69 73 L51 83 L51 89 L69 79 Z" fill="#23272d"/>' +
      '    <path d="M51 88 L69 98 L69 104 L51 94 Z" fill="#17191d"/>' +
      '    <path d="M69 88 L51 98 L51 104 L69 94 Z" fill="#23272d"/>' +
      '    <path d="M51 103 L69 113 L69 119 L51 109 Z" fill="#17191d"/>' +
      '    <path d="M69 103 L51 113 L51 119 L69 109 Z" fill="#23272d"/>' +
      '    <path d="M51 118 L69 128 L69 134 L51 124 Z" fill="#17191d"/>' +
      '    <path d="M69 118 L51 128 L51 134 L69 124 Z" fill="#23272d"/>' +
      '    <path d="M51 133 L69 143 L69 149 L51 139 Z" fill="#17191d"/>' +
      '    <path d="M69 133 L51 143 L51 149 L69 139 Z" fill="#23272d"/>' +
      '    <path d="M51 148 L69 158 L69 162 L51 154 Z" fill="#17191d"/>' +
      '    <path d="M69 148 L51 158 L51 162 L69 154 Z" fill="#23272d"/>' +
      '  </g>' +

      /* Machined bolster / Habaki */
      '  <path d="M 48 161 L 72 161 L 75 170 L 70 179 L 50 179 L 45 170 Z" fill="url(#' + co + ')" stroke="rgba(0,0,0,0.5)" stroke-width="0.8"/>' +
      '  <line x1="46" y1="170" x2="74" y2="170" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>' +
      '  <path d="M 50 179 L 70 179 L 67 183 L 53 183 Z" fill="rgba(0,0,0,0.45)"/>' +

      /* 4-Facet Forged Steel Kunai Blade */
      '  <g filter="url(#' + gr + ')">' +
      '    <polygon points="60,179 53,179 27,232 60,406 49,235" fill="url(#' + bl + ')"/>' +
      '    <polygon points="60,179 49,235 60,406" fill="url(#' + bm + ')"/>' +
      '    <polygon points="60,179 60,406 71,235" fill="url(#' + br + ')"/>' +
      '    <polygon points="60,179 71,235 60,406 93,232 67,179" fill="url(#' + bo + ')"/>' +
      '  </g>' +

      /* Central ridge (Shinogi) & razor edge highlights */
      '  <line x1="60" y1="179" x2="60" y2="405" stroke="rgba(245,248,252,0.82)" stroke-width="1.1"/>' +
      '  <path d="M 53 179 L 27 232 L 60 406" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="1"/>' +
      '  <path d="M 93 232 L 60 406" fill="none" stroke="rgba(210,222,235,0.35)" stroke-width="0.9"/>' +
      '  <path d="M 58 184 L 60 250 L 62 184 Z" fill="rgba(0,0,0,0.36)"/>' +

      /* Dynamic specular glint on blade */
      (isStuck
        ? ''
        : '<polygon class="kunai_glint" points="53,195 36,232 60,360 54,235" fill="url(#' + sh + ')" opacity="0.55"/>') +
      '</svg>'
    );
  }

  function buildCrackSvg() {
    return (
      '<svg class="kunai_crack_svg" viewBox="-175 -175 350 350" xmlns="http://www.w3.org/2000/svg">' +
      '  <defs>' +
      '    <radialGradient id="k-bruise" cx="50%" cy="50%" r="50%">' +
      '      <stop offset="0%" stop-color="rgba(1,6,8,0.92)"/>' +
      '      <stop offset="28%" stop-color="rgba(1,8,11,0.62)"/>' +
      '      <stop offset="68%" stop-color="rgba(8,22,27,0.22)"/>' +
      '      <stop offset="100%" stop-color="rgba(3,25,30,0)"/>' +
      '    </radialGradient>' +
      '  </defs>' +
      '  <circle cx="0" cy="0" r="118" fill="url(#k-bruise)"/>' +

      /* Radiating structural fractures (3D depth: ambient + rim highlight + dark crevice) */
      '  <g class="kunai_crack_branches" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      /* Rim light highlights (+1.3px offset) */
      '    <g stroke="rgba(245,243,245,0.22)" stroke-width="1.2" transform="translate(1.3,1.3)">' +
      '      <path d="M0,0 L-18,-22 L-41,-31 L-64,-58 L-96,-72 L-134,-104 L-156,-116"/>' +
      '      <path d="M0,0 L22,-20 L48,-46 L79,-54 L118,-86 L152,-102"/>' +
      '      <path d="M0,0 L32,8 L68,14 L98,38 L142,46 L166,64"/>' +
      '      <path d="M0,0 L16,32 L28,68 L48,98 L62,138 L78,162"/>' +
      '      <path d="M0,0 L-14,34 L-36,62 L-42,102 L-64,136 L-76,164"/>' +
      '      <path d="M0,0 L-36,12 L-72,28 L-108,24 L-144,48 L-168,54"/>' +
      '      <path d="M0,0 L4,-36 L-6,-74 L14,-114 L6,-154"/>' +
      '      <path d="M-41,-31 L-48,-66 L-72,-92"/>' +
      '      <path d="M48,-46 L86,-28 L122,-32"/>' +
      '      <path d="M-72,28 L-88,62 L-114,82"/>' +
      '      <path d="M28,68 L62,82 L94,108"/>' +
      '    </g>' +

      /* Primary dark crevices */
      '    <path d="M0,0 L-18,-22 L-41,-31 L-64,-58 L-96,-72 L-134,-104 L-156,-116" stroke="#010608" stroke-width="3.2"/>' +
      '    <path d="M0,0 L22,-20 L48,-46 L79,-54 L118,-86 L152,-102" stroke="#010608" stroke-width="3"/>' +
      '    <path d="M0,0 L32,8 L68,14 L98,38 L142,46 L166,64" stroke="#010608" stroke-width="2.8"/>' +
      '    <path d="M0,0 L16,32 L28,68 L48,98 L62,138 L78,162" stroke="#010608" stroke-width="3.2"/>' +
      '    <path d="M0,0 L-14,34 L-36,62 L-42,102 L-64,136 L-76,164" stroke="#010608" stroke-width="3.1"/>' +
      '    <path d="M0,0 L-36,12 L-72,28 L-108,24 L-144,48 L-168,54" stroke="#010608" stroke-width="2.9"/>' +
      '    <path d="M0,0 L4,-36 L-6,-74 L14,-114 L6,-154" stroke="#010608" stroke-width="2.5"/>' +
      '    <path d="M0,0 L-26,-6 L-58,-12 L-92,-4 L-128,-22" stroke="#010608" stroke-width="2"/>' +

      /* Secondary splinter forks */
      '    <path d="M-41,-31 L-48,-66 L-72,-92 L-82,-118" stroke="#010709" stroke-width="1.8"/>' +
      '    <path d="M-64,-58 L-98,-46 L-126,-56" stroke="#010709" stroke-width="1.5"/>' +
      '    <path d="M48,-46 L86,-28 L122,-32 L148,-18" stroke="#010709" stroke-width="1.8"/>' +
      '    <path d="M79,-54 L88,-88 L104,-116" stroke="#010709" stroke-width="1.4"/>' +
      '    <path d="M68,14 L94,-4 L126,6" stroke="#010709" stroke-width="1.4"/>' +
      '    <path d="M28,68 L62,82 L94,108 L118,124" stroke="#010709" stroke-width="1.7"/>' +
      '    <path d="M-36,62 L-72,82 L-94,114" stroke="#010709" stroke-width="1.6"/>' +
      '    <path d="M-72,28 L-88,62 L-114,82" stroke="#010709" stroke-width="1.7"/>' +
      '    <path d="M-6,-74 L-32,-102 L-38,-132" stroke="#010709" stroke-width="1.4"/>' +
      '    <path d="M14,-114 L42,-136" stroke="#010709" stroke-width="1.2"/>' +

      /* Spalled / flaked wall chunks near center */
      '    <polygon points="-24,-10 -8,-21 4,-11 -6,5 -22,2" fill="#01090c" stroke="rgba(245,243,245,0.16)" stroke-width="0.9"/>' +
      '    <polygon points="8,-16 26,-6 18,9 3,4" fill="#01090c" stroke="rgba(245,243,245,0.14)" stroke-width="0.8"/>' +
      '    <polygon points="-16,10 2,8 12,24 -12,26" fill="#01090c" stroke="rgba(245,243,245,0.14)" stroke-width="0.8"/>' +
      '    <polygon points="-32,12 -18,5 -16,22 -30,24" fill="#020e12" stroke="rgba(245,243,245,0.12)" stroke-width="0.7"/>' +
      '  </g>' +

      /* Recessed entry crater */
      '  <polygon points="-19,-6 -6,-14 14,-8 22,4 10,14 -12,11" fill="#000507" stroke="rgba(245,243,245,0.18)" stroke-width="1"/>' +
      '</svg>'
    );
  }

  function buildEntryLipSvg() {
    return (
      '<svg class="kunai_entry_lip" viewBox="-34 -26 68 56" xmlns="http://www.w3.org/2000/svg">' +
      '  <path d="M -28 2 L -13 6 L -3 1 L 8 6 L 26 1 L 30 22 L -30 22 Z" fill="#03191e"/>' +
      '  <path d="M -22 3 L -13 6 L -3 1 L 8 6 L 21 2" fill="none" stroke="rgba(245,243,245,0.22)" stroke-width="1.2" stroke-linecap="round"/>' +
      '  <polygon points="-11,4 0,0 10,5 4,13 -7,12" fill="#010709" opacity="0.72"/>' +
      '</svg>'
    );
  }

  /* Hydrate stuck kunai + wall crack inside #build-together */
  anchorEl.innerHTML =
    buildCrackSvg() +
    '<div class="kunai_stuck_shadow"></div>' +
    '<div class="kunai_stuck_wrap">' +
    '  <div class="kunai_stuck_clip">' + buildKunaiSvg('stuck', true) + '</div>' +
    '</div>' +
    buildEntryLipSvg();

  /* Orient the stuck tassel to hang downward under gravity */
  var stuckTasselA = anchorEl.querySelector('.kunai_tassel_a');
  var stuckTasselB = anchorEl.querySelector('.kunai_tassel_b');

  if (REDUCED) {
    anchorEl.classList.add('is-stuck');
    return;
  }

  /* Create full-viewport FX canvas and flying Kunai element */
  var fxCanvas = document.createElement('canvas');
  fxCanvas.className = 'kunai_fx_canvas';
  fxCanvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(fxCanvas);
  var ctx = fxCanvas.getContext('2d');

  var flyer = document.createElement('div');
  flyer.className = 'kunai_flyer';
  flyer.setAttribute('aria-hidden', 'true');
  flyer.style.transformOrigin = '50% 311px';
  flyer.innerHTML = '<div class="kunai_flyer_inner">' + buildKunaiSvg('fly', false) + '</div>';
  document.body.appendChild(flyer);

  var flyerInner = flyer.querySelector('.kunai_flyer_inner');
  var flyGlint = flyer.querySelector('.kunai_glint');
  var flyTasselA = flyer.querySelector('.kunai_tassel_a');
  var flyTasselB = flyer.querySelector('.kunai_tassel_b');

  /* Optional subtle Web Audio sound (only plays if sound button is ON) */
  var audioCtx = null;
  function soundEnabled() {
    var btn = document.querySelector('[data-sound]');
    return btn && btn.getAttribute('data-sound-state') === 'on';
  }
  function playImpactSound() {
    if (!soundEnabled()) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      var now = audioCtx.currentTime;

      /* Low wall thud */
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.16);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(g).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.2);

      /* Stone crack noise burst */
      var len = Math.floor(audioCtx.sampleRate * 0.14);
      var buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
      }
      var noise = audioCtx.createBufferSource();
      noise.buffer = buf;
      var filt = audioCtx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 1850;
      filt.Q.value = 1.2;
      var ng = audioCtx.createGain();
      ng.gain.setValueAtTime(0.22, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      noise.connect(filt).connect(ng).connect(audioCtx.destination);
      noise.start(now);

      /* High steel ring */
      var ring = audioCtx.createOscillator();
      var rg = audioCtx.createGain();
      ring.type = 'sine';
      ring.frequency.setValueAtTime(2420, now);
      ring.frequency.exponentialRampToValueAtTime(2180, now + 0.32);
      rg.gain.setValueAtTime(0.055, now);
      rg.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      ring.connect(rg).connect(audioCtx.destination);
      ring.start(now);
      ring.stop(now + 0.35);
    } catch (e) {}
  }

  var dpr = 1, vw = 0, vh = 0;
  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth;
    vh = window.innerHeight;
    fxCanvas.width = Math.round(vw * dpr);
    fxCanvas.height = Math.round(vh * dpr);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  /* Trail & particle state */
  var trail = [];
  var MAX_TRAIL = 22;
  var particles = [];
  var shockwaves = [];

  function readStickAngle() {
    var val = getComputedStyle(document.documentElement).getPropertyValue('--kunai-stick-angle');
    var n = parseFloat(val);
    return isNaN(n) ? -27 : n;
  }

  function spawnImpactBurst(cx, cy) {
    var sx = window.pageXOffset || window.scrollX || 0;
    var sy = window.pageYOffset || window.scrollY || 0;
    var wx = cx + sx;
    var wy = cy + sy;

    shockwaves.push({ wx: wx, wy: wy, r: 4, maxR: vw < 768 ? 95 : 138, alpha: 0.72 });

    /* Bright metal sparks */
    for (var i = 0; i < 16; i++) {
      var a = -Math.PI * 0.9 + Math.random() * Math.PI * 0.8 + (Math.random() < 0.5 ? 0 : Math.PI);
      var spd = 240 + Math.random() * 440;
      particles.push({
        type: 'spark',
        wx: wx,
        wy: wy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 70,
        g: 680,
        life: 0.25 + Math.random() * 0.25,
        maxLife: 0.5,
        size: 1.5 + Math.random() * 2.2
      });
    }

    /* Rock / plaster wall chips */
    for (var j = 0; j < 20; j++) {
      var ang = Math.random() * Math.PI * 2;
      var sp = 80 + Math.random() * 270;
      particles.push({
        type: 'chip',
        wx: wx + (Math.random() - 0.5) * 14,
        wy: wy + (Math.random() - 0.5) * 14,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - 120,
        g: 820,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        life: 0.55 + Math.random() * 0.5,
        maxLife: 1.05,
        size: 2.5 + Math.random() * 5.2
      });
    }

    /* Dust plumes */
    for (var k = 0; k < 14; k++) {
      var da = Math.random() * Math.PI * 2;
      var dsp = 24 + Math.random() * 78;
      particles.push({
        type: 'dust',
        wx: wx + (Math.random() - 0.5) * 18,
        wy: wy + (Math.random() - 0.5) * 18,
        vx: Math.cos(da) * dsp,
        vy: Math.sin(da) * dsp - 18,
        g: -18,
        life: 0.65 + Math.random() * 0.55,
        maxLife: 1.2,
        size: 12 + Math.random() * 22
      });
    }

    stickSection.classList.remove('is-impact-shake');
    void stickSection.offsetWidth;
    stickSection.classList.add('is-impact-shake');
    playImpactSound();
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function smoothstep(e0, e1, x) {
    var t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  var curX = 0, curY = 0, curAng = 0, velX = 0, velY = 0;
  var hasPos = false;
  var isStuck = false;
  var stuckAt = 0;
  var lastTime = performance.now();
  var lastScrollY = window.pageYOffset || 0;
  var scrollVel = 0;

  function step(now) {
    requestAnimationFrame(step);
    var dt = clamp((now - lastTime) / 1000, 0.001, 0.05);
    lastTime = now;

    var sx = window.pageXOffset || window.scrollX || 0;
    var sy = window.pageYOffset || window.scrollY || 0;
    scrollVel = lerp(scrollVel, (sy - lastScrollY) / dt, 0.2);
    lastScrollY = sy;

    var launchRect = launchEl.getBoundingClientRect();
    var anchorRect = anchorEl.getBoundingClientRect();

    var distPassed = vh * 0.78 - launchRect.top;
    var distRemain = anchorRect.top - vh * 0.56;
    var total = distPassed + distRemain;
    var p = total > 10 ? distPassed / total : 0;

    var stickAngle = readStickAngle();

    /* Sticky state with hysteresis so it doesn't flicker at threshold */
    if (!isStuck && p >= 1) {
      isStuck = true;
      stuckAt = now;
      anchorEl.classList.add('is-stuck');
      flyer.style.opacity = '0';
      trail.length = 0;
      spawnImpactBurst(anchorRect.left, anchorRect.top);
    } else if (isStuck && p < 0.96) {
      isStuck = false;
      anchorEl.classList.remove('is-stuck');
      stickSection.classList.remove('is-impact-shake');
      hasPos = false;
    }

    /* Update stuck tassel gravity + post-impact sway */
    if (isStuck && stuckTasselA && stuckTasselB) {
      var tSince = (now - stuckAt) / 1000;
      var sway = Math.exp(-tSince * 2.2) * Math.sin(tSince * 15) * 18 + Math.sin(now * 0.0022) * 2.5;
      var localDown = -stickAngle + sway;
      var radD = (localDown * Math.PI) / 180;
      var tx = Math.sin(-radD) * 44;
      var ty = Math.cos(radD) * 44;
      stuckTasselA.setAttribute('d', 'M 60 22 Q ' + (60 + tx * 0.45 + 6).toFixed(1) + ' ' + (22 + ty * 0.55).toFixed(1) + ' ' + (60 + tx).toFixed(1) + ' ' + (22 + ty).toFixed(1));
      stuckTasselB.setAttribute('d', 'M 60 22 Q ' + (60 + tx * 0.5 - 5).toFixed(1) + ' ' + (22 + ty * 0.5).toFixed(1) + ' ' + (60 + tx * 0.92 - 4).toFixed(1) + ' ' + (22 + ty * 0.95).toFixed(1));
    }

    /* Compute active flight position when 0 <= p < 1 */
    if (!isStuck && p >= 0) {
      var mobile = vw < 768;
      var enterK = smoothstep(0, 0.075, p);
      var diveK = smoothstep(0.89, 1.0, p);

      /* Aerodynamic weaving flight across page margins & open spaces */
      var marginX = mobile ? vw * 0.14 : vw * 0.11;
      var midX = vw * 0.5 + Math.sin(p * Math.PI * 5.2 + 0.4) * (vw * 0.5 - marginX);
      var hoverY = vh * (0.36 + 0.16 * Math.sin(p * Math.PI * 4.0));

      /* Launch swoop from upper-right edge */
      var startX = vw + 120;
      var startY = vh * 0.12;
      var flightX = lerp(startX, midX, enterK);
      var flightY = lerp(startY, hoverY, enterK) + Math.sin(now * 0.003) * 5 * (1 - diveK);

      /* Final supersonic strike dive into anchor */
      var targetX = lerp(flightX, anchorRect.left, diveK * diveK);
      var targetY = lerp(flightY, anchorRect.top, diveK * diveK);

      if (!hasPos) {
        curX = targetX;
        curY = targetY;
        hasPos = true;
      } else {
        var follow = 1 - Math.exp(-15 * dt);
        var prevX = curX;
        var prevY = curY;
        curX = lerp(curX, targetX, follow);
        curY = lerp(curY, targetY, follow);
        velX = (curX - prevX) / dt;
        velY = (curY - prevY) / dt;
      }

      /* Aim along trajectory + scroll direction, converging cleanly to stickAngle */
      var aimVx = velX;
      var aimVy = velY + clamp(scrollVel * 0.25, -480, 480) + 180;
      var trajAngle = (Math.atan2(-aimVx, aimVy) * 180) / Math.PI;
      var throwSpin = (1 - smoothstep(0.01, 0.09, p)) * 360;
      var desiredAng = lerp(trajAngle, stickAngle, diveK) + throwSpin;

      /* Shortest-angle wrap */
      var diff = ((desiredAng - curAng + 540) % 360) - 180;
      curAng += diff * (1 - Math.exp(-14 * dt));

      var speed = Math.hypot(velX, velY + scrollVel * 0.35);
      var bankY = clamp(-velX * 0.04, -36, 36) * (1 - diveK);
      var pitchX = clamp(scrollVel * 0.012, -16, 16) * (1 - diveK);
      var scale = mobile ? 0.82 : 1;

      flyer.style.opacity = String(clamp(p / 0.02, 0, 1));
      flyer.style.transform =
        'translate3d(' + curX.toFixed(2) + 'px,' + curY.toFixed(2) + 'px,0) scale(' + scale + ') rotate(' + curAng.toFixed(2) + 'deg)';
      if (flyerInner) {
        flyerInner.style.transform =
          'rotateY(' + bankY.toFixed(1) + 'deg) rotateX(' + pitchX.toFixed(1) + 'deg)';
      }
      if (flyGlint) {
        flyGlint.style.opacity = (0.28 + clamp(speed / 1200, 0, 0.65)).toFixed(2);
      }

      /* Dynamic silk tassel whip in local space */
      if (flyTasselA && flyTasselB) {
        var whip = clamp(velX * 0.015, -18, 18) + Math.sin(now * 0.018) * (4 + clamp(speed / 240, 0, 10));
        flyTasselA.setAttribute('d', 'M 60 22 Q ' + (60 + whip * 0.6).toFixed(1) + ' -12 ' + (60 - whip * 0.9).toFixed(1) + ' -44');
        flyTasselB.setAttribute('d', 'M 60 22 Q ' + (60 - whip * 0.4).toFixed(1) + ' -14 ' + (60 + whip * 0.85).toFixed(1) + ' -48');
      }

      /* Push tip & tail world coords into trail */
      var rad = (curAng * Math.PI) / 180;
      var shaftLen = 285 * scale;
      var pomX = curX + Math.sin(rad) * shaftLen;
      var pomY = curY - Math.cos(rad) * shaftLen;

      trail.push({
        tx: curX,
        ty: curY,
        px: pomX,
        py: pomY,
        wx: curX + sx,
        wy: curY + sy,
        wpx: pomX + sx,
        wpy: pomY + sy,
        speed: speed,
        born: now
      });
      if (trail.length > MAX_TRAIL) trail.shift();
    } else if (p < 0) {
      flyer.style.opacity = '0';
      hasPos = false;
      trail.length = 0;
    }

    /* Render canvas swishes, wind-cut ribbons, sparks, chips, and dust */
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    while (trail.length && now - trail[0].born > 240) trail.shift();

    if (trail.length > 2) {
      /* Silver air-cut swish from blade tip */
      for (var t = 1; t < trail.length; t++) {
        var a0 = trail[t - 1];
        var a1 = trail[t];
        var life = 1 - (now - a1.born) / 240;
        var ratio = t / (trail.length - 1);
        var fade = Math.max(0, life * ratio);
        var boost = clamp(a1.speed / 900, 0.22, 1.35);

        var x0 = a0.wx - sx, y0 = a0.wy - sy;
        var x1 = a1.wx - sx, y1 = a1.wy - sy;

        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = 'rgba(245, 243, 245, ' + (fade * 0.48 * boost).toFixed(3) + ')';
        ctx.lineWidth = (1.5 + ratio * 7.5) * boost;
        ctx.lineCap = 'round';
        ctx.stroke();

        /* Crimson kinetic wake from silk tassel */
        var px0 = a0.wpx - sx, py0 = a0.wpy - sy;
        var px1 = a1.wpx - sx, py1 = a1.wpy - sy;
        ctx.beginPath();
        ctx.moveTo(px0, py0);
        ctx.lineTo(px1, py1);
        ctx.strokeStyle = 'rgba(148, 28, 47, ' + (fade * 0.55 * boost).toFixed(3) + ')';
        ctx.lineWidth = (1 + ratio * 4.5) * boost;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    }

    /* Shockwaves */
    for (var s = shockwaves.length - 1; s >= 0; s--) {
      var sw = shockwaves[s];
      sw.r += (sw.maxR - sw.r) * (1 - Math.exp(-12 * dt));
      sw.alpha -= dt * 2.2;
      if (sw.alpha <= 0.01) {
        shockwaves.splice(s, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(sw.wx - sx, sw.wy - sy, sw.r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(245, 243, 245, ' + sw.alpha.toFixed(3) + ')';
      ctx.lineWidth = 2.2 * sw.alpha;
      ctx.stroke();
    }

    /* Particles (sparks, wall chips, dust clouds) */
    for (var i = particles.length - 1; i >= 0; i--) {
      var pt = particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      pt.vy += pt.g * dt;
      pt.vx *= 1 - 1.6 * dt;
      pt.wx += pt.vx * dt;
      pt.wy += pt.vy * dt;

      var sxp = pt.wx - sx;
      var syp = pt.wy - sy;
      var alpha = clamp(pt.life / pt.maxLife, 0, 1);

      if (pt.type === 'spark') {
        ctx.beginPath();
        ctx.moveTo(sxp, syp);
        ctx.lineTo(sxp - pt.vx * 0.025, syp - pt.vy * 0.025);
        ctx.strokeStyle = 'rgba(255, 214, 150, ' + alpha.toFixed(3) + ')';
        ctx.lineWidth = pt.size;
        ctx.lineCap = 'round';
        ctx.stroke();
      } else if (pt.type === 'chip') {
        pt.rot += pt.vrot * dt;
        ctx.save();
        ctx.translate(sxp, syp);
        ctx.rotate(pt.rot);
        ctx.fillStyle = 'rgba(14, 34, 40, ' + alpha.toFixed(3) + ')';
        ctx.strokeStyle = 'rgba(245, 243, 245, ' + (alpha * 0.25).toFixed(3) + ')';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(-pt.size, -pt.size * 0.5);
        ctx.lineTo(pt.size * 0.8, -pt.size * 0.7);
        ctx.lineTo(pt.size * 0.4, pt.size * 0.8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (pt.type === 'dust') {
        pt.size += dt * 26;
        var grad = ctx.createRadialGradient(sxp, syp, 0, sxp, syp, pt.size);
        grad.addColorStop(0, 'rgba(200, 212, 218, ' + (alpha * 0.14).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(200, 212, 218, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sxp, syp, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  requestAnimationFrame(step);
})();
