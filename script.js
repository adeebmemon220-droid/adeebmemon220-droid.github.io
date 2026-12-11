/* Builds the page from content.js. You shouldn't need to edit this file. */
(function () {
  'use strict';

  const C = window.SITE;
  if (!C) {
    showContentError();
    return;
  }

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#heart"/></svg>';
  const herName = String(C.herName || 'you').trim();
  const fill = (s) => String(s == null ? '' : s).replace(/\{name\}/g, herName);
  const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function setText(id, value) {
    const n = document.getElementById(id);
    if (!n) return null;
    const t = fill(value).trim();
    n.textContent = t;
    n.hidden = !t;
    return n;
  }

  // Splits text into paragraphs (blank line) and lines (single line break).
  function paragraphs(text) {
    return fill(text)
      .replace(/\r\n?/g, '\n')
      .split(/\n[ \t]*\n/)
      .map((p) => p.split('\n').map((l) => l.trim()).filter(Boolean))
      .filter((lines) => lines.length);
  }

  function renderParas(container, text) {
    container.textContent = '';
    paragraphs(text).forEach((lines) => {
      const p = el('p');
      lines.forEach((line, i) => {
        if (i) p.appendChild(el('br'));
        p.appendChild(document.createTextNode(line));
      });
      container.appendChild(p);
    });
  }

  /* ---------- basics ---------- */
  document.title = `Happy Birthday, ${herName} ♥`;
  $$('.js-her-name').forEach((n) => { n.textContent = herName; });
  setText('hero-date', C.dateLine);
  setText('hero-sub', C.subtitle);

  let togetherDays = 0;
  const since = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(C.togetherSince || '').trim());
  if (since) {
    const start = new Date(+since[1], +since[2] - 1, +since[3]);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    togetherDays = Math.round((today - start) / 86400000);
    if (togetherDays > 0) {
      $('#together').hidden = false;
      $('#together-label').textContent = fill(C.togetherLabel || 'days of us, and counting');
    }
  }

  /* ---------- photos ---------- */
  function photoEl(src, alt) {
    const wrap = el('span', 'ph-wrap');
    const showMissing = () => {
      wrap.classList.add('missing');
      wrap.textContent = '';
      const ph = el('span', 'ph');
      ph.innerHTML = HEART;
      ph.appendChild(el('span', 'ph-label', 'add a photo'));
      if (src) ph.appendChild(el('code', null, src));
      wrap.appendChild(ph);
    };
    if (!src) {
      showMissing();
      return wrap;
    }
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = alt || '';
    img.addEventListener('error', showMissing, { once: true });
    img.src = src;
    wrap.appendChild(img);
    return wrap;
  }

  function polaroid(src, caption, label) {
    const b = el('button', 'polaroid');
    b.type = 'button';
    b.setAttribute('aria-label', label ? `View photo: ${label}` : 'View photo');
    b.appendChild(photoEl(src, label));
    b.appendChild(el('span', 'polaroid-cap', caption || ''));
    b.addEventListener('click', () => {
      if (!b.querySelector('.missing')) openLightbox(src, caption || label);
    });
    return b;
  }

  /* ---------- the story chapters ---------- */
  const NUM_WORDS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  const LOOKS = ['faded', 'soft', 'rose', 'empty'];
  const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const story = $('#story');

  const chapterSections = list(C.chapters).filter((ch) => ch.title || ch.text).map((ch, i) => {
    const look = String(ch.look || '').toLowerCase();
    const sec = el('section', `story-chapter look-${LOOKS.includes(look) ? look : 'soft'}`);
    sec.id = `chapter-${i + 1}`;
    const label = `Chapter ${NUM_WORDS[i] || i + 1}`;
    sec.dataset.label = label;
    sec.dataset.title = fill(ch.title);

    // full-screen opening page
    const open = el('header', 'ch-open');
    const num = el('span', 'ch-num', String(i + 1));
    num.setAttribute('aria-hidden', 'true');
    open.appendChild(num);
    open.appendChild(el('p', 'eyebrow reveal', label));
    const h = el('h2', 'ch-title reveal', fill(ch.title));
    h.style.transitionDelay = '.15s';
    open.appendChild(h);
    const orn = el('span', 'divider reveal');
    orn.style.transitionDelay = '.3s';
    open.appendChild(orn);
    const cue = el('span', 'ch-cue');
    cue.innerHTML = CHEVRON;
    open.appendChild(cue);
    sec.appendChild(open);

    // the story itself
    const body = el('div', 'ch-body');
    renderParas(body, ch.text);
    $$('p', body).forEach((p) => p.classList.add('reveal'));
    sec.appendChild(body);

    sec.appendChild(el('footer', 'ch-end'));
    story.appendChild(sec);
    return sec;
  });

  /* ---------- the pictures ---------- */
  const pictures = list(C.pictures);
  const picturesTitle = fill(C.picturesTitle || 'Us, in pictures');
  setText('pictures-title', picturesTitle);
  setText('pictures-intro', C.picturesIntro);
  $('#pictures').dataset.title = picturesTitle;
  pictures.forEach((g, i) => {
    const pic = typeof g === 'string' ? { photo: g } : g;
    // the date (or caption) is handwritten under the photo; text goes below it
    const cap = fill(pic.date || pic.caption);
    const fig = el('figure', 'pic reveal');
    const p = polaroid(pic.photo, cap, cap || `Picture ${i + 1}`);
    p.style.setProperty('--r', (i % 2 ? 1.8 : -1.8) + 'deg');
    fig.appendChild(p);
    if (pic.text) {
      const t = el('figcaption', 'pic-text');
      renderParas(t, pic.text);
      fig.appendChild(t);
    }
    $('#pics').appendChild(fig);
  });
  $('#pictures').hidden = !pictures.length;

  /* ---------- letters ---------- */
  const letters = list(C.letters).filter((l) => l.body || l.title);
  const lettersTitle = fill(C.lettersTitle || 'Words I wrote you');
  setText('letters-title', lettersTitle);
  setText('letters-intro', C.lettersIntro);
  $('#letters').dataset.title = lettersTitle;
  $('#letters').hidden = !letters.length;

  const STORE = 'bday-opened-letters';
  let opened = new Set();
  try { opened = new Set(JSON.parse(localStorage.getItem(STORE) || '[]')); } catch (e) { /* private mode */ }

  const envHTML = (inner = '') =>
    `<span class="env"><span class="env-paper">${inner}</span><span class="env-pocket"></span><span class="env-flap"></span><span class="env-seal">${HEART}</span></span>`;

  const letterTitle = (L, i) => fill(L.title) || `Letter ${i + 1}`;

  const cards = letters.map((L, i) => {
    const b = el('button', 'letter-card reveal');
    b.type = 'button';
    b.style.transitionDelay = (i % 3) * 90 + 'ms';
    b.setAttribute('aria-label', `Open letter: ${letterTitle(L, i)}`);
    b.innerHTML = envHTML();
    const meta = el('span', 'letter-meta');
    meta.appendChild(el('span', 'letter-title', letterTitle(L, i)));
    if (L.date) meta.appendChild(el('span', 'letter-date', fill(L.date)));
    b.appendChild(meta);
    if (opened.has(i)) b.querySelector('.env').classList.add('is-open');
    b.addEventListener('click', () => openLetter(i));
    $('#letters-grid').appendChild(b);
    return b;
  });

  /* ---------- modal plumbing ---------- */
  const trapSelector = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

  function showLayer(node) {
    node.hidden = false;
    void node.offsetWidth; // let the browser paint the start state so it animates
    node.classList.add('show');
    document.body.classList.add('modal-open');
  }

  function hideLayer(node, after) {
    node.classList.remove('show');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      node.hidden = true;
      if (after) after();
    }, reduceMotion ? 0 : 380);
  }

  function trapFocus(e, root) {
    const f = $$(trapSelector, root).filter((n) => n.offsetParent !== null);
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- letter reader ---------- */
  const modal = $('#letter-modal');
  const paper = $('#paper');
  let current = -1;
  let letterReturnFocus = null;
  const readThisTime = new Set();

  function openLetter(i) {
    const L = letters[i];
    if (!L) return;
    const alreadyOpen = current !== -1;
    current = i;

    setText('lm-date', L.date);
    $('#lm-title').textContent = letterTitle(L, i);
    renderParas($('#lm-body'), L.body);
    paper.classList.toggle('hand', String(C.letterStyle || 'handwritten').toLowerCase() !== 'typed');
    $('#lm-prev').disabled = i === 0;
    $('#lm-next').disabled = i === letters.length - 1;
    $('#lm-count').textContent = letters.length > 1 ? `${i + 1} / ${letters.length}` : '';
    $('.paper-nav', modal).hidden = letters.length < 2;
    paper.scrollTop = 0;

    if (alreadyOpen) {
      paper.classList.remove('flip');
      void paper.offsetWidth;
      paper.classList.add('flip');
    } else {
      letterReturnFocus = document.activeElement;
      showLayer(modal);
      $('.modal-close', modal).focus({ preventScroll: true });
    }

    readThisTime.add(i);
    opened.add(i);
    try { localStorage.setItem(STORE, JSON.stringify([...opened])); } catch (e) { /* ignore */ }
  }

  function closeLetter() {
    if (current === -1) return;
    current = -1;
    hideLayer(modal, () => {
      // open the envelopes she just read, so she sees them unseal
      readThisTime.forEach((i) => cards[i] && cards[i].querySelector('.env').classList.add('is-open'));
      readThisTime.clear();
    });
    if (letterReturnFocus) letterReturnFocus.focus({ preventScroll: true });
  }

  $$('[data-close]', modal).forEach((n) => n.addEventListener('click', closeLetter));
  $('#lm-prev').addEventListener('click', () => openLetter(current - 1));
  $('#lm-next').addEventListener('click', () => openLetter(current + 1));

  /* ---------- photo viewer ---------- */
  const lightbox = $('#lightbox');
  const lbImg = $('#lb-img');
  let lbReturnFocus = null;

  function openLightbox(src, caption) {
    lightbox.classList.remove('tall');
    const markTall = () => lightbox.classList.toggle('tall', lbImg.naturalHeight > lbImg.naturalWidth * 1.25);
    lbImg.onload = markTall;
    lbImg.src = src;
    if (lbImg.complete) markTall();
    lightbox.scrollTop = 0;
    lbImg.alt = caption || '';
    setText('lb-cap', caption);
    lbReturnFocus = document.activeElement;
    showLayer(lightbox);
    $('.lb-close', lightbox).focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    hideLayer(lightbox, () => lbImg.removeAttribute('src'));
    if (lbReturnFocus) lbReturnFocus.focus({ preventScroll: true });
  }
  lightbox.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (current !== -1) {
      if (e.key === 'Escape') closeLetter();
      else if (e.key === 'ArrowRight' && current < letters.length - 1) openLetter(current + 1);
      else if (e.key === 'ArrowLeft' && current > 0) openLetter(current - 1);
      else if (e.key === 'Tab') trapFocus(e, modal);
    } else if (!lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'Tab') e.preventDefault();
    }
  });

  /* ---------- the big paragraph ---------- */
  const finText = $('#finale-text');
  const words = [];
  setText('finale-title', C.finaleTitle || 'One last thing');
  $('#finale').dataset.title = fill(C.finaleTitle || 'One last thing');
  paragraphs(C.finale).forEach((lines) => {
    const p = el('p');
    lines.forEach((line, li) => {
      if (li) p.appendChild(el('br'));
      line.split(/\s+/).filter(Boolean).forEach((w) => {
        const s = el('span', 'w', w);
        p.appendChild(s);
        p.appendChild(document.createTextNode(' '));
        words.push(s);
      });
    });
    finText.appendChild(p);
  });
  setText('sig-off', C.signoff);
  setText('sig-name', C.yourName);
  $('.signature').hidden = !fill(C.signoff).trim() && !fill(C.yourName).trim();
  $('#finale').hidden = !words.length;

  if (reduceMotion) {
    words.forEach((w) => w.classList.add('on'));
  } else if (words.length) {
    // Words light up as they pass a "reading line" 78% down the screen.
    let tops = [];
    let lit = 0;
    let queued = false;
    const update = () => {
      queued = false;
      const line = window.innerHeight * 0.78 - finText.getBoundingClientRect().top;
      let lo = 0;
      let hi = tops.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (tops[mid] < line) lo = mid + 1; else hi = mid;
      }
      for (let i = lit; i < lo; i++) words[i].classList.add('on');
      for (let i = lo; i < lit; i++) words[i].classList.remove('on');
      lit = lo;
    };
    const measure = () => {
      tops = words.map((w) => w.offsetTop);
      update();
    };
    const queue = () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    measure();
  }

  /* ---------- the cake ---------- */
  setText('wish-title', C.wishTitle || 'Make a wish');
  $('#wish').dataset.title = fill(C.wishTitle || 'Make a wish');
  const cake = $('#cake');
  const wishDone = $('#wish-done');
  const wishHint = $('#wish-hint');
  let blown = false;
  cake.addEventListener('click', () => {
    blown = !blown;
    cake.classList.toggle('out', blown);
    cake.setAttribute('aria-label', blown ? 'Light the candles again' : 'Blow out the candles');
    wishHint.textContent = blown ? 'tap again to relight them' : 'tap the cake to blow out the candles';
    if (blown) {
      setTimeout(() => {
        const r = cake.getBoundingClientRect();
        fx.confetti(r.left + r.width / 2, r.top + r.height * 0.35);
        wishDone.textContent = fill(C.wishDone || 'Happy birthday, {name}.');
        wishDone.classList.add('show');
      }, 450);
    }
  });

  /* ---------- "next" button at the end of each chapter ---------- */
  const flow = [...chapterSections, $('#pictures'), $('#letters'), $('#finale'), $('#wish')]
    .filter((s) => s && !s.hidden);
  chapterSections.forEach((sec) => {
    const end = $('.ch-end', sec);
    const next = flow[flow.indexOf(sec) + 1];
    if (!next) { end.remove(); return; }
    const b = el('button', 'ch-next');
    b.type = 'button';
    b.appendChild(el('span', 'ch-next-label', next.dataset.label ? `Next · ${next.dataset.label}` : 'Next'));
    b.appendChild(el('span', 'ch-next-title', next.dataset.title || ''));
    b.insertAdjacentHTML('beforeend', CHEVRON);
    b.addEventListener('click', () => next.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }));
    end.appendChild(b);
  });

  /* ---------- scroll reveals ---------- */
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach((n) => io.observe(n));
  } else {
    $$('.reveal').forEach((n) => n.classList.add('in'));
  }

  /* ---------- floating hearts in the hero ---------- */
  if (!reduceMotion) {
    const box = $('#hero-hearts');
    for (let i = 0; i < 16; i++) {
      const s = el('span', 'fh');
      s.innerHTML = HEART;
      s.style.left = (Math.random() * 100).toFixed(1) + '%';
      s.style.setProperty('--s', (10 + Math.random() * 18).toFixed(0) + 'px');
      s.style.setProperty('--o', (0.25 + Math.random() * 0.45).toFixed(2));
      s.style.animationDuration = (10 + Math.random() * 10).toFixed(1) + 's';
      s.style.animationDelay = (-Math.random() * 20).toFixed(1) + 's';
      box.appendChild(s);
    }
  }

  function countUp(node, to, ms) {
    if (reduceMotion) { node.textContent = to.toLocaleString(); return; }
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      node.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString();
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- music ---------- */
  const audio = $('#audio');
  const musicBtn = $('#music');
  let musicOk = false;
  if (C.music) {
    musicOk = true;
    audio.src = C.music;
    audio.addEventListener('error', () => { musicOk = false; musicBtn.hidden = true; });
  }
  const setPlaying = (on) => {
    musicBtn.classList.toggle('playing', on);
    musicBtn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  };
  function playMusic() {
    if (!musicOk) return;
    audio.volume = 0;
    const p = audio.play();
    const fadeIn = () => {
      setPlaying(true);
      let v = 0;
      const t = setInterval(() => {
        v = Math.min(0.7, v + 0.035);
        audio.volume = v;
        if (v >= 0.7) clearInterval(t);
      }, 120);
    };
    if (p && p.then) p.then(fadeIn).catch(() => setPlaying(false));
    else fadeIn();
  }
  musicBtn.addEventListener('click', () => {
    if (audio.paused) playMusic();
    else { audio.pause(); setPlaying(false); }
  });

  /* ---------- effects canvas (hearts + confetti) ---------- */
  const fx = (() => {
    const noop = { rise() {}, confetti() {} };
    const cv = $('#fx');
    const ctx = cv.getContext && cv.getContext('2d');
    if (!ctx || reduceMotion || typeof Path2D === 'undefined') return noop;

    const heart = new Path2D('M12 21s-7-4.35-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.65-9.5 9-9.5 9z');
    const COLORS = ['#7a1f3d', '#a3344f', '#d98a95', '#efc7c3', '#b8904f', '#f3dcd3'];
    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = (a) => a[(Math.random() * a.length) | 0];
    let W = 0, H = 0, parts = [], raf = 0, last = 0;

    function resize() {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = Math.round(W * d);
      cv.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function start() {
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }

    function tick(now) {
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      ctx.clearRect(0, 0, W, H);
      parts = parts.filter((p) => {
        p.age += dt;
        if (p.age > p.life || p.y < -80 || (p.vy > 0 && p.y > H + 60)) return false;
        const drag = Math.pow(p.drag, dt);
        p.vx *= drag;
        p.vy = p.vy * drag + p.g * dt;
        p.x += (p.vx + Math.sin((p.age + p.phase) * p.swayF) * p.sway) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        ctx.save();
        ctx.globalAlpha = p.alpha * Math.min(1, (p.life - p.age) / 40, p.age / 10);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.kind === 'heart') {
          const s = p.size / 24;
          ctx.scale(s, s);
          ctx.translate(-12, -13);
          ctx.fill(heart);
        } else {
          ctx.scale(1, Math.cos(p.age * p.flip));
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
        return true;
      });
      if (parts.length) raf = requestAnimationFrame(tick);
      else { raf = 0; ctx.clearRect(0, 0, W, H); }
    }

    return {
      // hearts drifting up from the bottom of the screen
      rise(n) {
        for (let i = 0; i < n; i++) {
          parts.push({
            kind: 'heart', x: rand(0, W), y: H + rand(10, 220), vx: 0, vy: rand(-3.2, -1.6), g: 0, drag: 1,
            rot: rand(-0.4, 0.4), vr: rand(-0.01, 0.01), size: rand(12, 30), color: pick(COLORS),
            alpha: rand(0.55, 0.95), age: 0, life: rand(300, 520), phase: rand(0, 100),
            sway: rand(0.3, 0.9), swayF: rand(0.03, 0.06), flip: 0,
          });
        }
        start();
      },
      // a burst of confetti (and a few hearts) from a point
      confetti(x, y) {
        for (let i = 0; i < 170; i++) {
          const a = rand(-Math.PI * 0.95, -Math.PI * 0.05);
          const sp = rand(4, 13);
          parts.push({
            kind: Math.random() < 0.2 ? 'heart' : 'rect', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
            g: 0.22, drag: 0.985, rot: rand(0, 6.28), vr: rand(-0.2, 0.2), size: rand(7, 14), color: pick(COLORS),
            alpha: 1, age: 0, life: rand(170, 260), phase: rand(0, 100), sway: rand(0, 0.6),
            swayF: rand(0.05, 0.1), flip: rand(0.1, 0.3),
          });
        }
        start();
      },
    };
  })();

  /* ---------- the opening envelope ---------- */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const intro = $('#intro');
  const introEnv = $('#intro-env');
  let introDone = false;

  function openIntro() {
    if (introDone) return;
    introDone = true;
    intro.classList.add('opening');
    $('.env', introEnv).classList.add('is-open');
    playMusic();
    setTimeout(() => {
      intro.classList.add('gone');
      document.body.classList.remove('locked');
      document.body.classList.add('ready');
      if (musicOk) musicBtn.hidden = false;
      fx.rise(46);
      if (togetherDays > 0) countUp($('#together-num'), togetherDays, 2200);
    }, reduceMotion ? 250 : 1900);
    setTimeout(() => intro.remove(), reduceMotion ? 1500 : 3200);
  }
  introEnv.addEventListener('click', openIntro);

  /* ---------- shown only if content.js has a typo ---------- */
  function showContentError() {
    document.body.classList.remove('locked');
    const intro = document.getElementById('intro');
    if (intro) intro.remove();
    const box = document.createElement('div');
    box.className = 'content-error';
    box.innerHTML =
      '<strong>Something in content.js has a typo, so the page can’t load.</strong><br>' +
      'Usually it’s a missing comma between items, a missing quote, or a ` (backtick) typed inside your text. ' +
      'Check the last thing you changed in content.js.';
    document.body.appendChild(box);
  }
})();
