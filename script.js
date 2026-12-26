/* =========================================================================
   Valima Reception — Qazi Muhammad Uzair Qadri
   Everything you may want to change lives in EVENT_CONFIG.
   ========================================================================= */

const EVENT_CONFIG = {
  groom: 'Qazi Muhammad Uzair Qadri',
  dateLabel: 'Friday, 15th January 2027',

  // Pakistan Standard Time (Asia/Karachi, UTC+05:00)
  timezone: 'Asia/Karachi',
  start: '2027-01-15T20:00:00+05:00', // Gathering 08:00 PM
  end: '2027-01-15T23:30:00+05:00',

  venue: {
    copyText: 'Taj Mahal Banquet, Ring Road, Mirpurkhas',
    // Exact Google Maps place (feature id 0x394ead0071d3c155:0x40798ff5037438b5)
    mapsEmbedUrl: 'https://www.google.com/maps?q=Taj+Mahal,+Ring+Rd,+near+Hussain+Abad,+Mirpur+Khas,+69000,+Pakistan&ftid=0x394ead0071d3c155:0x40798ff5037438b5&z=16&output=embed',
    directionsUrl: 'https://www.google.com/maps/dir//Taj+Mahal,+Ring+Rd,+near+Hussain+Abad,+Mirpur+Khas,+69000,+Pakistan/data=!4m6!4m5!1m0!1m2!1m1!1s0x394ead0071d3c155:0x40798ff5037438b5!3e0',
    placeUrl: 'https://maps.google.com/?cid=4645902773097085109',
  },

  contacts: [
    { display: '0332-3794759', intl: '923323794759' },
    { display: '0334-2921771', intl: '923342921771' },
  ],
  rsvpWhatsAppNumber: '923323794759',

  // Your deployed address, used for Share and personal guest links. '' = current page address.
  siteUrl: 'https://msaofficials0-coder.github.io/Valima-Muhammad-Uzair/',

  audio: { src: 'assets/music.mp3', volume: 0.5 },

  calendar: {
    fileName: 'Valima-Qazi-Uzair-Qadri.ics',
    summary: 'Valima Reception — Qazi Muhammad Uzair Qadri',
    location: 'Taj Mahal Banquet, Ring Road, Mirpurkhas',
    description: 'Mr. & Mrs. Qazi Shams-ud-din Qadri request the pleasure of your company at the Valima Reception of their beloved son Qazi Muhammad Uzair Qadri. Gathering 08:00 PM • Dinner 09:00 PM (PKT). In Sha Allah.',
  },
};

{
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C = EVENT_CONFIG;

  /* -------------------------------------------------------- helpers */
  const toastEl = $('#toast');
  let toastT = 0;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (_) { /* fall through */ }
    try {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (_) { return false; }
  }
  const baseUrl = () => (C.siteUrl || (location.origin + location.pathname)).replace(/[?#].*$/, '');
  const vibrate = (p) => { if (navigator.vibrate) { try { navigator.vibrate(p); } catch (_) { /* noop */ } } };

  /* ------------------------------------------------ personal greeting */
  let guestName = '';
  try { const q = new URLSearchParams(location.search); guestName = (q.get('to') || q.get('guest') || '').trim().slice(0, 60); } catch (_) { /* noop */ }
  if (guestName) {
    $('#gateGreet').textContent = 'Dear ' + guestName; $('#gateGreet').hidden = false;
    $('#heroGreet').textContent = 'Dear ' + guestName + ','; $('#heroGreet').hidden = false;
    $('#fName').value = guestName;
  }

  /* ------------------------------------------------------------ audio */
  const audioBtn = $('#audioBtn');
  let audio = null, audioDead = false;
  function audioUI(on) { audioBtn.classList.toggle('is-on', on); audioBtn.setAttribute('aria-pressed', String(on)); audioBtn.setAttribute('aria-label', on ? 'Mute background music' : 'Play background music'); }
  function audioOff() { audioDead = true; audioUI(false); audioBtn.classList.add('is-off'); audioBtn.setAttribute('aria-label', 'Background music not available'); }
  function getAudio() {
    if (audio || audioDead || !C.audio || !C.audio.src) return audio;
    try { audio = new Audio(); audio.preload = 'none'; audio.loop = true; audio.volume = C.audio.volume ?? 0.5; audio.addEventListener('error', audioOff, { once: true }); audio.src = C.audio.src; } catch (_) { audioOff(); }
    return audio;
  }
  function playAudio() {
    const a = getAudio(); if (!a) { audioOff(); return; } if (audioDead) return;
    const p = a.play(); if (p && p.then) p.then(() => audioUI(true)).catch(() => { if (a.error) audioOff(); else audioUI(false); });
  }
  audioBtn.addEventListener('click', (e) => { e.stopPropagation(); if (audioDead) return; const a = getAudio(); if (a && !a.paused) { a.pause(); audioUI(false); } else playAudio(); });

  /* ------------------------------------------------- petals & sparkles */
  const fx = $('#fx'), fctx = fx.getContext('2d');
  let parts = [], fxRAF = 0;
  function sizeFx() { const d = Math.min(devicePixelRatio || 1, 2); fx.width = Math.round(innerWidth * d); fx.height = Math.round(innerHeight * d); fctx.setTransform(d, 0, 0, d, 0, 0); }
  const PETALS = ['#F2D3C6', '#E3A996', '#F7E2D8', '#D9917D', '#FBEDE6'];
  const GOLD = ['#E9CF8E', '#C49A4C', '#F6E6BE', '#B88A3E'];
  const LEAVES = ['#A7B39A', '#C3CBB5'];
  function startFx() { if (!fxRAF) fxRAF = requestAnimationFrame(fxTick); }
  function petalRain(count) {
    sizeFx();
    const card = $('#card').getBoundingClientRect();
    const n = reduce ? Math.round(count / 5) : count;
    for (let i = 0; i < n; i++) {
      const leaf = i % 7 === 0;
      parts.push({ kind: leaf ? 'leaf' : 'petal', x: card.left + Math.random() * card.width, y: -20 - Math.random() * innerHeight * 0.7, vx: (Math.random() - 0.5) * 0.8, vy: 0.9 + Math.random() * 1.5, r: 6 + Math.random() * 6, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.06, sway: Math.random() * 6.28, color: leaf ? LEAVES[i % 2] : PETALS[i % PETALS.length], life: 0, max: 460 });
    }
    startFx();
  }
  function burst(el, count, withPetals = true) {
    sizeFx();
    const r = el.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2;
    const n = reduce ? Math.round(count / 4) : count;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 5.5, petal = withPetals && i % 3 === 0;
      parts.push({ kind: petal ? 'petal' : 'spark', x: ox, y: oy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, r: petal ? 5 + Math.random() * 4 : 0.8 + Math.random() * 1.8, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.15, sway: Math.random() * 6.28, color: petal ? PETALS[i % PETALS.length] : GOLD[i % GOLD.length], life: 0, max: petal ? 160 : 60 + Math.random() * 50, burst: true });
    }
    startFx();
  }
  function drawPetal(p, fade) {
    fctx.save(); fctx.globalAlpha = fade * 0.95; fctx.translate(p.x, p.y); fctx.rotate(p.rot); fctx.scale(1, 0.5 + 0.5 * Math.abs(Math.sin(p.sway)));
    const g = fctx.createRadialGradient(0, p.r * 0.6, 0, 0, 0, p.r * 1.2);
    g.addColorStop(0, p.kind === 'leaf' ? '#7E8C73' : '#C98472'); g.addColorStop(1, p.color);
    fctx.fillStyle = g;
    fctx.beginPath();
    if (p.kind === 'leaf') { fctx.moveTo(0, -p.r); fctx.quadraticCurveTo(p.r * 0.7, 0, 0, p.r); fctx.quadraticCurveTo(-p.r * 0.7, 0, 0, -p.r); }
    else { fctx.moveTo(0, p.r); fctx.bezierCurveTo(p.r * 1.1, p.r * 0.2, p.r * 0.8, -p.r, 0, -p.r * 0.7); fctx.bezierCurveTo(-p.r * 0.8, -p.r, -p.r * 1.1, p.r * 0.2, 0, p.r); }
    fctx.fill();
    fctx.globalAlpha = fade * 0.6; fctx.strokeStyle = '#C9A257'; fctx.lineWidth = 0.6; fctx.setLineDash([0.5, 2]); fctx.stroke(); fctx.setLineDash([]);
    fctx.restore();
  }
  function fxTick() {
    fctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => p.life < p.max && p.y < innerHeight + 30);
    for (const p of parts) {
      p.life++;
      const fade = Math.min(1, (p.max - p.life) / 40);
      if (p.kind === 'spark') {
        p.vy += 0.1; p.vx *= 0.96; p.vy *= 0.96; p.x += p.vx; p.y += p.vy;
        fctx.globalAlpha = fade; fctx.fillStyle = p.color; fctx.beginPath(); fctx.arc(p.x, p.y, p.r, 0, 6.29); fctx.fill();
      } else {
        if (p.burst) { p.vy += 0.07; p.vx *= 0.97; p.vy *= 0.97; } p.sway += 0.03; p.rot += p.vr; p.x += p.vx + (p.burst ? 0 : Math.sin(p.sway) * 0.7); p.y += p.vy;
        drawPetal(p, fade);
      }
    }
    fctx.globalAlpha = 1;
    if (parts.length) fxRAF = requestAnimationFrame(fxTick); else { fxRAF = 0; fctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  /* -------------------------------------------------- cover / opening */
  const gate = $('#gate'), hero = $('#hero'), cue = $('#scrollCue');
  let gateState = 'closed';
  const timers = [];
  const T = reduce ? { unlock: 700, gone: 900, petals: 500 } : { unlock: 2500, gone: 3000, petals: 1500 };
  function openCover() {
    if (gateState !== 'closed') return;
    gateState = 'opening';
    if (!audio || audio.paused) playAudio();
    vibrate(15);
    burst($('#openBtn'), 40, false);
    gate.classList.add('is-opening');
    timers.push(setTimeout(() => petalRain(80), T.petals));
    timers.push(setTimeout(() => { root.classList.remove('is-locked'); hero.classList.add('is-revealed'); }, T.unlock));
    timers.push(setTimeout(() => {
      gate.classList.add('is-gone'); gate.setAttribute('aria-hidden', 'true'); gateState = 'open';
      timers.push(setTimeout(() => { if (scrollY < 40 && !bloomed.every(Boolean)) cue.classList.add('is-on'); }, 2600));
    }, T.gone));
  }
  gate.addEventListener('click', openCover);
  gate.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCover(); } });
  gate.addEventListener('touchmove', (e) => { if (gateState !== 'open') e.preventDefault(); }, { passive: false });
  addEventListener('scroll', () => { if (scrollY > 40) cue.classList.remove('is-on'); }, { passive: true });
  $('#replayBtn').addEventListener('click', () => {
    timers.splice(0).forEach(clearTimeout);
    scrollTo({ top: 0, behavior: 'auto' });
    root.classList.add('is-locked'); cue.classList.remove('is-on');
    hero.classList.remove('is-revealed');
    gate.classList.remove('is-opening', 'is-gone'); gate.removeAttribute('aria-hidden');
    gateState = 'closed';
    requestAnimationFrame(() => requestAnimationFrame(() => timers.push(setTimeout(openCover, 800))));
  });

  /* ------------------------------------------------------ scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const revealIO = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); revealIO.unobserve(en.target); } }), { rootMargin: '0px 0px -12% 0px', threshold: 0.1 });
    revealEls.forEach((el) => revealIO.observe(el));
  } else revealEls.forEach((el) => el.classList.add('is-visible'));

  /* --------------------------------------------- bloom the date roses */
  const cells = [...document.querySelectorAll('.date-cell')];
  const bloomed = [false, false, false];
  const saveRow = $('#saveRow'), hintEl = $('#bloomHint'), bloomAll = $('#bloomAll'), liveEl = $('#dateLive');
  let touchedBuds = false;
  const PARTS = ['Friday', '15th', 'January 2027'];
  function bloom(i, quiet) {
    if (bloomed[i]) return;
    bloomed[i] = true; touchedBuds = true;
    cells[i].classList.add('is-open');
    if (!quiet) { burst(cells[i].querySelector('.bud'), 46); vibrate(12); }
    const left = bloomed.filter((b) => !b).length;
    liveEl.textContent = 'Revealed: ' + PARTS[i] + '.';
    if (left === 0) {
      hintEl.textContent = 'Save the Date — In Sha Allah';
      bloomAll.hidden = true;
      saveRow.classList.add('is-on');
      cue.classList.remove('is-on');
      liveEl.textContent = 'The date is Friday, 15th January 2027.';
      setTimeout(() => { petalRain(60); toast('Save the Date — 15 January 2027'); }, quiet ? 0 : 500);
    } else {
      hintEl.textContent = left === 2 ? 'Beautiful — two more roses' : 'Just one more rose';
    }
  }
  cells.forEach((cell, i) => cell.querySelector('.bud').addEventListener('click', () => bloom(i)));
  bloomAll.addEventListener('click', () => { [0, 1, 2].forEach((i, k) => setTimeout(() => bloom(i, k < 2), k * 250)); });
  if ('IntersectionObserver' in window) {
    const budIO = new IntersectionObserver((ents) => {
      if (ents.some((en) => en.isIntersecting) && hero.classList.contains('is-revealed')) {
        budIO.disconnect();
        setTimeout(() => { if (!touchedBuds) bloomAll.hidden = false; }, 6000);
      }
    }, { threshold: 0.6 });
    const tryObserve = setInterval(() => { if (hero.classList.contains('is-revealed')) { clearInterval(tryObserve); budIO.observe($('#dateRow')); } }, 400);
  }

  /* ---------------------------------------------------------- calendar */
  const startDate = new Date(C.start), endDate = new Date(C.end);
  const icsDate = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const icsEsc = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  function fold(line) {
    const enc = new TextEncoder(); if (enc.encode(line).length <= 75) return line;
    const out = []; let cur = '', len = 0, lim = 75;
    for (const ch of line) { const n = enc.encode(ch).length; if (len + n > lim) { out.push(cur); cur = ''; len = 0; lim = 74; } cur += ch; len += n; }
    out.push(cur); return out.join('\r\n ');
  }
  function buildICS() {
    const c = C.calendar;
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Qazi Family//Valima Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT', 'UID:valima-qazi-uzair-qadri-20270115@invitation', 'DTSTAMP:' + icsDate(new Date()),
      'DTSTART:' + icsDate(startDate), 'DTEND:' + icsDate(endDate),
      'SUMMARY:' + icsEsc(c.summary), 'LOCATION:' + icsEsc(c.location), 'DESCRIPTION:' + icsEsc(c.description),
      'URL:' + C.venue.placeUrl, 'STATUS:CONFIRMED', 'TRANSP:OPAQUE',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(c.summary), 'TRIGGER:-P1D', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
  }
  function saveBlob(blob, name) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  $('#icsBtn').addEventListener('click', () => { saveBlob(new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' }), C.calendar.fileName); toast('Calendar file saved'); });
  const gcal = new URL('https://calendar.google.com/calendar/render');
  gcal.searchParams.set('action', 'TEMPLATE'); gcal.searchParams.set('text', C.calendar.summary);
  gcal.searchParams.set('dates', icsDate(startDate) + '/' + icsDate(endDate)); gcal.searchParams.set('details', C.calendar.description);
  gcal.searchParams.set('location', C.calendar.location); gcal.searchParams.set('ctz', C.timezone);
  $('#gcalLink').href = gcal.toString();
  window.__valima = Object.freeze({ buildICS, config: C });

  /* ---------------------------------------------------- flip countdown */
  const flips = [...document.querySelectorAll('.flip')].map((el) => ({ unit: el.dataset.unit, card: el.querySelector('.flip-card'), num: el.querySelector('b') }));
  function tick() {
    const diff = startDate.getTime() - Date.now();
    if (diff <= 0) { $('#flips').hidden = true; $('#cdDone').hidden = false; return; }
    const s = Math.floor(diff / 1000);
    const v = { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
    for (const f of flips) {
      const txt = String(v[f.unit]).padStart(2, '0');
      if (f.num.textContent !== txt) {
        f.num.textContent = txt;
        if (!reduce) { f.card.classList.remove('is-flip'); void f.card.offsetWidth; f.card.classList.add('is-flip'); }
      }
    }
    setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
  }
  tick();

  /* ------------------------------------------------------------- venue */
  const foldEl = $('#fold'), mapFrame = $('#mapFrame');
  $('#mapFallback').href = C.venue.placeUrl;
  $('#dirLink').href = C.venue.directionsUrl;
  $('#pinLink').href = C.venue.placeUrl;
  $('#unfoldBtn').addEventListener('click', () => {
    if (!mapFrame.src) mapFrame.src = C.venue.mapsEmbedUrl;
    foldEl.classList.add('is-open'); vibrate(10);
  });
  // Load the map quietly once the section is near, so it is ready when unfolded.
  if ('IntersectionObserver' in window) {
    const mapIO = new IntersectionObserver((ents) => { if (ents.some((en) => en.isIntersecting)) { mapIO.disconnect(); if (!mapFrame.src) mapFrame.src = C.venue.mapsEmbedUrl; } }, { rootMargin: '300px' });
    mapIO.observe(foldEl);
  } else mapFrame.src = C.venue.mapsEmbedUrl;
  $('#copyAddr').addEventListener('click', async () => toast((await copyText(C.venue.copyText)) ? 'Address copied' : C.venue.copyText));

  /* ---------------------------------------------------------- contacts */
  const IC_CALL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.8l3 .2 1.4 3.8-1.9 1.5a10.4 10.4 0 0 0 4.9 4.9l1.5-1.9 3.8 1.4.2 3a2 2 0 0 1-2.1 2C11.5 18.2 5.8 12.5 5.2 5.9a2 2 0 0 1 2-2.1z"/></svg>';
  const IC_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.7 8.7 0 0 0-7.5 13.2L3.3 20.8l4.5-1.2A8.7 8.7 0 1 0 12 3.2z"/><path d="M9.2 8.6c.3-.5 1-.5 1.2 0l.7 1.6-.8 1a6 6 0 0 0 2.6 2.5l1-.8 1.6.7c.4.2.5.9 0 1.2-1 .9-2.4 1-4 0a8 8 0 0 1-2.8-3c-.6-1.2-.4-2.4.5-3.2z"/></svg>';
  C.contacts.forEach(({ display, intl }) => {
    const li = document.createElement('li'); li.className = 'contact-pill';
    const num = document.createElement('a'); num.className = 'contact-num'; num.href = 'tel:+' + intl; num.textContent = display;
    const act = document.createElement('span'); act.className = 'contact-actions';
    const call = document.createElement('a'); call.className = 'icon-btn'; call.href = 'tel:+' + intl; call.setAttribute('aria-label', 'Call ' + display); call.innerHTML = IC_CALL;
    const wa = document.createElement('a'); wa.className = 'icon-btn icon-btn--wa'; wa.href = 'https://wa.me/' + intl; wa.target = '_blank'; wa.rel = 'noopener'; wa.setAttribute('aria-label', 'WhatsApp ' + display); wa.innerHTML = IC_WA;
    act.append(call, wa); li.append(num, act); $('#contacts').appendChild(li);
  });

  /* ------------------------------------------------------------ share */
  async function shareInvite() {
    const url = baseUrl();
    const data = { title: 'Valima Reception — ' + C.groom, text: 'You are warmly invited — ' + C.dateLabel + ', ' + C.venue.copyText + '.', url };
    if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    toast((await copyText(url)) ? 'Invitation link copied' : url);
  }
  $('#shareBtn').addEventListener('click', shareInvite);
  $('#shareBtn2').addEventListener('click', shareInvite);

  /* -------------------------------------------------------- host tool */
  const hName = $('#hName'), hOut = $('#hOut'), hWa = $('#hWa');
  const hostLink = () => { const n = hName.value.trim(); return n ? baseUrl() + '?to=' + encodeURIComponent(n) : ''; };
  function updateHost() {
    const link = hostLink(), n = hName.value.trim();
    hOut.textContent = link;
    hWa.href = 'https://wa.me/?text=' + encodeURIComponent('Assalam-o-Alaikum' + (n ? ' ' + n : '') + '! You are warmly invited to the Valima Reception of ' + C.groom + ' — ' + C.dateLabel + ', ' + C.venue.copyText + '.\n\nYour invitation: ' + (link || baseUrl()));
  }
  hName.addEventListener('input', updateHost); updateHost();
  $('#hCopy').addEventListener('click', async () => { const link = hostLink(); if (!link) { hName.focus(); toast('Type a guest name first'); return; } toast((await copyText(link)) ? 'Personal link copied' : link); });

  /* ------------------------------------------------------ RSVP stepper */
  const form = $('#rsvpForm');
  const steps = [...form.querySelectorAll('.rstep')];
  const nodes = [...document.querySelectorAll('.vine-node')];
  const vineGrow = $('#vineGrow');
  const btnBack = $('#rBack'), btnNext = $('#rNext'), btnSend = $('#rSend');
  const msgEl = $('#fMsg');
  let step = 0;
  const radioVal = (name) => (form.querySelector(`input[name="${name}"]:checked`) || {}).value || '';
  function showStep(n, back) {
    steps.forEach((s, i) => { s.classList.toggle('is-on', i === n); s.classList.toggle('is-back', i === n && !!back); });
    nodes.forEach((nd, i) => nd.classList.toggle('is-on', i <= n));
    vineGrow.style.strokeDashoffset = String(1 - n / 3);
    btnBack.hidden = n === 0; btnNext.hidden = n === 3; btnSend.hidden = n !== 3;
    step = n;
    const f = steps[n].querySelector('input[type=text], textarea, input[type=radio]:checked, input[type=radio]');
    if (f && document.activeElement && form.contains(document.activeElement)) f.focus({ preventScroll: true });
  }
  function validStep(n) {
    if (n === 0) { const ok = $('#fName').value.trim().length > 1; $('#eName').textContent = ok ? '' : 'Kindly share your full name.'; return ok; }
    if (n === 1) { const ok = !!radioVal('attending'); $('#eAttend').textContent = ok ? '' : 'Please choose one.'; return ok; }
    if (n === 2) { const ok = !!radioVal('guests'); $('#eGuests').textContent = ok ? '' : 'Please choose the number of guests.'; return ok; }
    return true;
  }
  btnNext.addEventListener('click', () => {
    if (!validStep(step)) return;
    let next = step + 1;
    if (step === 1 && radioVal('attending').startsWith('Regretfully')) { const g1 = form.querySelector('input[name="guests"][value="1"]'); if (g1) g1.checked = true; next = 3; }
    burst(nodes[next].querySelector('circle'), 18, true);
    showStep(next);
  });
  btnBack.addEventListener('click', () => {
    let prev = step - 1;
    if (step === 3 && radioVal('attending').startsWith('Regretfully')) prev = 1;
    showStep(prev, true);
  });
  $('#fName').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); btnNext.click(); } });
  form.addEventListener('change', (e) => {
    if (e.target.type === 'radio') { e.target.closest('.rstep').querySelector('.err').textContent = ''; setTimeout(() => { if (step < 3 && steps[step].contains(e.target)) btnNext.click(); }, 350); }
  });
  document.querySelectorAll('.chip').forEach((chip) => chip.addEventListener('click', () => {
    const d = chip.dataset.dua; if (!msgEl.value.includes(d)) msgEl.value = (msgEl.value.trim() ? msgEl.value.trim() + ' ' : '') + d; msgEl.focus();
  }));
  showStep(0);

  let emblemImg = null;
  const loadEmblem = () => emblemImg ? Promise.resolve(emblemImg) : new Promise((res) => { const im = new Image(); im.onload = () => { emblemImg = im; res(im); }; im.onerror = () => res(null); im.src = 'assets/qazi-emblem-gold.png'; });
  function roseDots(ctx, x, y, r, n) {
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2, rr = r * (0.75 + 0.25 * Math.sin(a * 5));
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr, 1.6, 0, 6.29); ctx.fill();
    }
  }
  function paintRose(ctx, x, y, r) {
    for (let layer = 0; layer < 3; layer++) {
      const lr = r * (1 - layer * 0.28), petals = 5;
      for (let k = 0; k < petals; k++) {
        const a = (k / petals) * Math.PI * 2 + layer * 0.6;
        const g = ctx.createRadialGradient(x, y, 0, x, y, lr);
        g.addColorStop(0, '#C27766'); g.addColorStop(0.5, '#E6AE9B'); g.addColorStop(1, '#FBE9E0');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * lr * 0.45, y + Math.sin(a) * lr * 0.45, lr * 0.55, lr * 0.42, a, 0, 6.29); ctx.fill();
      }
    }
    ctx.fillStyle = '#C9A257'; roseDots(ctx, x, y, r * 0.95, 40);
  }
  async function makePass(name, guests, attending) {
    try { await Promise.all(['80px "Great Vibes"', '600 40px "Cinzel"', 'italic 34px "Cormorant Garamond"'].map((f) => document.fonts.load(f))); } catch (_) { /* noop */ }
    const img = await loadEmblem();
    const W = 1080, H = 1440, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FFFCF7'); bg.addColorStop(1, '#F1E8DC');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // watercolor wash
    ctx.globalAlpha = 0.25; ctx.strokeStyle = '#F0C9AE'; ctx.lineWidth = 60; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-40, 380); ctx.bezierCurveTo(300, 300, 600, 460, 1120, 340); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-40, 1120); ctx.bezierCurveTo(400, 1040, 700, 1180, 1120, 1080); ctx.stroke();
    ctx.globalAlpha = 0.5; ctx.strokeStyle = '#D7826F'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-40, 395); ctx.bezierCurveTo(300, 315, 600, 470, 1120, 352); ctx.stroke();
    ctx.globalAlpha = 1;
    // copper brackets
    const cg = ctx.createLinearGradient(0, 0, W, H); cg.addColorStop(0, '#E0A866'); cg.addColorStop(1, '#A8692F');
    ctx.strokeStyle = cg; ctx.lineWidth = 6; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(300, 120); ctx.lineTo(980, 120); ctx.lineTo(980, 760); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(100, 700); ctx.lineTo(100, 1320); ctx.lineTo(780, 1320); ctx.stroke();
    // roses
    ctx.fillStyle = '#97A48A';
    [[150, 120, 0.4], [240, 60, 1.1], [60, 260, 1.9]].forEach(([x, y, a]) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(70, 0, 70, 22, 0, 0, 6.29); ctx.fill(); ctx.restore(); });
    [[960, 1320, 3.5], [860, 1400, 4.2], [1040, 1180, 4.9]].forEach(([x, y, a]) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(70, 0, 70, 22, 0, 0, 6.29); ctx.fill(); ctx.restore(); });
    paintRose(ctx, 90, 90, 120); paintRose(ctx, 250, 40, 80); paintRose(ctx, 40, 250, 80);
    paintRose(ctx, 990, 1350, 120); paintRose(ctx, 830, 1410, 80); paintRose(ctx, 1050, 1190, 80);
    ctx.textAlign = 'center';
    if (img) { const ew = 130, eh = ew * img.height / img.width; ctx.drawImage(img, (W - ew) / 2, 170, ew, eh); }
    let y = 170 + 232 + 80;
    ctx.fillStyle = '#2C2725'; ctx.font = '600 30px "Cinzel", Georgia, serif'; ctx.fillText('G U E S T   P A S S', W / 2, y);
    y += 70; ctx.fillStyle = '#A6772F'; ctx.font = '700 58px "Cinzel", Georgia, serif'; ctx.fillText('“VALIMA RECEPTION”', W / 2, y);
    y += 120; ctx.fillStyle = '#A6772F'; let fs = 110; do { ctx.font = fs + 'px "Great Vibes", cursive'; fs -= 4; } while (ctx.measureText(name).width > W - 300 && fs > 40);
    ctx.fillText(name, W / 2, y);
    y += 70; ctx.fillStyle = '#5E5550'; ctx.font = 'italic 36px "Cormorant Garamond", Georgia, serif'; ctx.fillText('Guests: ' + guests + '   •   ' + attending, W / 2, y);
    y += 50; ctx.strokeStyle = '#2C2725'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(220, y + 30); ctx.lineTo(430, y + 30); ctx.moveTo(650, y + 30); ctx.lineTo(860, y + 30); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(220, y + 100); ctx.lineTo(430, y + 100); ctx.moveTo(650, y + 100); ctx.lineTo(860, y + 100); ctx.stroke();
    ctx.fillStyle = '#2C2725'; ctx.font = '600 34px "Cinzel", Georgia, serif'; ctx.fillText('ON FRIDAY', 325, y + 78); ctx.fillText('JANUARY 2027', 755, y + 78);
    ctx.fillStyle = '#A6772F'; ctx.font = '700 96px "Cinzel", Georgia, serif'; ctx.fillText('15', 525, y + 100); ctx.font = '700 32px "Cinzel", Georgia, serif'; ctx.fillText('TH', 600, y + 40);
    y += 190; ctx.fillStyle = '#2C2725'; ctx.font = '600 32px "Cinzel", Georgia, serif'; ctx.fillText('GATHERING 08:00 PM   ·   DINNER 09:00 PM', W / 2, y);
    y += 80; ctx.fillStyle = '#A6772F'; ctx.font = '700 50px "Cinzel", Georgia, serif'; ctx.fillText('TAJ MAHAL BANQUET', W / 2, y);
    y += 50; ctx.fillStyle = '#2C2725'; ctx.font = '600 28px "Cinzel", Georgia, serif'; ctx.fillText('RING ROAD MIRPURKHAS', W / 2, y);
    y += 100; ctx.fillStyle = '#A6772F'; ctx.font = '62px "Great Vibes", cursive'; ctx.fillText('With love — Qazi Family', W / 2, y);
    return cv.toDataURL('image/png');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    for (let i = 0; i < 3; i++) { if (!validStep(i)) { showStep(i, true); return; } }
    const name = $('#fName').value.trim().replace(/\s+/g, ' ');
    const attending = radioVal('attending'), guests = radioVal('guests'), message = msgEl.value.trim();
    const lines = ['*Valima Reception — RSVP*', C.groom, C.dateLabel, '', '*Name:* ' + name, '*Attending:* ' + attending, '*Number of Guests:* ' + guests];
    if (message) lines.push('*Duas / Message:* ' + message);
    lines.push('', 'Sent from the digital invitation');
    const url = 'https://wa.me/' + C.rsvpWhatsAppNumber + '?text=' + encodeURIComponent(lines.join('\n'));
    const win = window.open(url, '_blank');
    if (win) { try { win.opener = null; } catch (_) { /* noop */ } }

    const yes = attending.startsWith('Yes');
    $('#sealedMsg').textContent = yes
      ? `JazakAllah Khair, ${name}! Your RSVP is waiting in WhatsApp — just tap send. Here is your personal guest pass.`
      : `JazakAllah Khair, ${name}. Your message is waiting in WhatsApp — just tap send. You will be in our duas.`;
    $('#passWa').href = url;
    form.hidden = true; $('#vine').hidden = true;
    const sealed = $('#sealed'); sealed.hidden = false;
    vibrate([20, 50, 30]);
    setTimeout(() => burst(sealed.querySelector('.wax'), 60), 450);
    const pass = await makePass(name, guests, yes ? 'Attending, In Sha Allah' : 'Regretfully unable');
    $('#passImg').src = pass; $('#passSave').href = pass;
    if (!win) setTimeout(() => { location.href = url; }, 1200);
  });
  $('#rAgain').addEventListener('click', () => { $('#sealed').hidden = true; form.hidden = false; $('#vine').hidden = false; showStep(0, true); });
}
