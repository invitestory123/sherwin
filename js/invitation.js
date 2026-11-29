(() => {
  'use strict';
  const data = window.WEDDING_DATA;
  const theme = window.INVITATION_THEMES[data.theme];
  const root = document.documentElement;
  ['paper', 'ink', 'accent', 'metal'].forEach(key => {
    if (theme[key]) root.style.setProperty(`--${key}`, theme[key]);
  });
  const asset = name => `./assets/${name.replace(/\.(png|jpe?g)$/, '.webp')}`;
  root.style.setProperty('--botanical', `url("${asset('botanical.webp')}")`);
  root.style.setProperty('--timeline-flower', 'url("./assets/timeline-flower.webp")');
  document.body.classList.add(`theme-${data.theme}`, 'locked');
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeURL = value => { try { const u = new URL(value, location.href); return ['http:', 'https:', 'file:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } };
  const text = escape;
  const date = new Date(data.wedding.dateISO);
  const validDate = !Number.isNaN(date.getTime());
  const startDate = new Date(data.wedding.saveTheDateISO || (date.getTime() - 60 * 864e5));
  const validStart = !Number.isNaN(startDate.getTime()) && startDate < date;

  document.title = `${data.couple.first} & ${data.couple.second} | Wedding Invitation`;

  document.querySelector('#app').innerHTML = `
    <canvas id="fx" aria-hidden="true"></canvas>
    <div class="entrance" id="entrance">
      <div class="env-stage">
        <button class="petal-envelope" id="open" aria-label="Open the wedding invitation">
          <svg class="env-defs" width="0" height="0" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="nacreShadeL" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#f7efe6" stop-opacity=".06"/>
                <stop offset="82%" stop-color="#6e543c" stop-opacity=".14"/>
                <stop offset="100%" stop-color="#4e3824" stop-opacity=".28"/>
              </linearGradient>
              <linearGradient id="nacreShadeR" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0%" stop-color="#f7efe6" stop-opacity=".06"/>
                <stop offset="82%" stop-color="#6e543c" stop-opacity=".14"/>
                <stop offset="100%" stop-color="#4e3824" stop-opacity=".28"/>
              </linearGradient>
              <linearGradient id="nacreShadeTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#ffffff" stop-opacity=".12"/>
                <stop offset="76%" stop-color="#7d6146" stop-opacity=".05"/>
                <stop offset="100%" stop-color="#5a432d" stop-opacity=".22"/>
              </linearGradient>
              <linearGradient id="nacreShadeBot" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stop-color="#6e543c" stop-opacity=".12"/>
                <stop offset="75%" stop-color="#8b6f54" stop-opacity=".04"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity=".16"/>
              </linearGradient>
              <pattern id="nacreTex" width="360" height="350" patternUnits="userSpaceOnUse">
                <image href="./assets/nacre-shell.webp" x="0" y="0" width="360" height="350" preserveAspectRatio="xMidYMid slice"/>
              </pattern>
              <pattern id="nacreTopTex" width="360" height="350" patternUnits="userSpaceOnUse" patternTransform="translate(14 -12)">
                <image href="./assets/nacre-shell.webp" x="0" y="0" width="360" height="350" preserveAspectRatio="xMidYMid slice"/>
              </pattern>
              <pattern id="nacreInnerTex" width="360" height="350" patternUnits="userSpaceOnUse" patternTransform="scale(1 -1) translate(0 -350)">
                <image href="./assets/nacre-shell.webp" x="0" y="0" width="360" height="350" preserveAspectRatio="xMidYMid slice"/>
              </pattern>
            </defs>
          </svg>
          <span class="env-back" aria-hidden="true"></span>
          <span class="env-lining" aria-hidden="true">
            <svg viewBox="0 0 360 350" preserveAspectRatio="none">
              <rect x="0" y="0" width="360" height="350" rx="4" fill="#efe4d7"/>
              <rect x="0" y="0" width="360" height="350" rx="4" fill="url(#nacreTex)" opacity=".42"/>
            </svg>
          </span>
          <span class="env-card-peek" aria-hidden="true">
            <span class="env-card-frame">
              <strong class="card-bride">${text(data.couple.first.split(' ')[0])}</strong>
              <span class="card-weds">weds</span>
              <strong class="card-groom">${text(data.couple.second.split(' ')[0])}</strong>
              <span class="card-rule"></span>
              <small class="card-label">Wedding Invitation</small>
              <em class="card-date">23 · December · 2026</em>
              <span class="card-venue">Quinta de Valadares · Goa</span>
            </span>
          </span>
          <span class="env-pocket" aria-hidden="true">
            <svg viewBox="0 0 360 350" preserveAspectRatio="none">
              <!-- Left & right nacre flaps -->
              <path d="M0,0 L180,180 L0,350 Z" fill="url(#nacreTex)"/>
              <path d="M0,0 L180,180 L0,350 Z" fill="url(#nacreShadeL)"/>
              <path d="M360,0 L180,180 L360,350 Z" fill="url(#nacreTex)"/>
              <path d="M360,0 L180,180 L360,350 Z" fill="url(#nacreShadeR)"/>
              <!-- Bottom nacre pocket forming deep V with the oval wax seal -->
              <path d="M0,350 L156,184 Q180,158 204,184 L360,350 Z" fill="url(#nacreTex)"/>
              <path d="M0,350 L156,184 Q180,158 204,184 L360,350 Z" fill="url(#nacreShadeBot)"/>
              <path d="M0,350 L156,184 Q180,158 204,184 L360,350" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="1"/>
            </svg>
          </span>
          <span class="env-flap-top" aria-hidden="true">
            <span class="env-flap-face env-flap-front">
              <svg viewBox="0 0 360 350" preserveAspectRatio="none">
                <path d="M0,0 L360,0 L198,214 Q180,236 162,214 Z" fill="url(#nacreTopTex)"/>
                <path d="M0,0 L360,0 L198,214 Q180,236 162,214 Z" fill="url(#nacreShadeTop)"/>
                <path d="M1,1 L162,214 Q180,236 198,214 L359,1" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="1"/>
              </svg>
            </span>
            <span class="env-flap-face env-flap-back">
              <svg viewBox="0 0 360 350" preserveAspectRatio="none">
                <path d="M0,0 L360,0 L198,214 Q180,236 162,214 Z" fill="url(#nacreInnerTex)"/>
                <path d="M0,0 L360,0 L198,214 Q180,236 162,214 Z" fill="#fffaf3" fill-opacity=".18"/>
                <path d="M1,1 L162,214 Q180,236 198,214 L359,1" fill="none" stroke="#ffffff" stroke-opacity=".6" stroke-width="1"/>
              </svg>
            </span>
          </span>
          <span class="wax-seal" id="wax-seal" aria-hidden="true">
            <svg viewBox="0 0 80 108" aria-hidden="true">
              <defs>
                <radialGradient id="pearlWaxOuter" cx="34%" cy="28%" r="72%">
                  <stop offset="0%" stop-color="#fcf7f0"/>
                  <stop offset="48%" stop-color="#e5d5c3"/>
                  <stop offset="85%" stop-color="#cbb49d"/>
                  <stop offset="100%" stop-color="#b49a80"/>
                </radialGradient>
                <radialGradient id="pearlWaxInner" cx="44%" cy="40%" r="64%">
                  <stop offset="0%" stop-color="#efe3d6"/>
                  <stop offset="72%" stop-color="#d8c3ae"/>
                  <stop offset="100%" stop-color="#bfa68d"/>
                </radialGradient>
              </defs>
              <ellipse cx="40" cy="54" rx="36" ry="50" fill="url(#pearlWaxOuter)" stroke="#fffaf3" stroke-opacity=".75" stroke-width="1"/>
              <ellipse cx="40" cy="54" rx="28" ry="41" fill="url(#pearlWaxInner)" stroke="#b3987d" stroke-opacity=".55" stroke-width="1.1"/>
              <ellipse cx="40" cy="54" rx="26.5" ry="39.5" fill="none" stroke="#fffaf3" stroke-opacity=".45" stroke-width=".7"/>
              <!-- Top & bottom 4-point star accents matching the reference seal -->
              <path d="M40,21 L41.5,25.5 L46,27 L41.5,28.5 L40,33 L38.5,28.5 L34,27 L38.5,25.5 Z" fill="#9e846a" opacity=".7"/>
              <path d="M40,75 L41.5,79.5 L46,81 L41.5,82.5 L40,87 L38.5,82.5 L34,81 L38.5,79.5 Z" fill="#9e846a" opacity=".7"/>
            </svg>
            <span class="seal-monogram">L<em>&amp;</em>S</span>
          </span>
        </button>
        <p class="env-subhint">Tap to open</p>
      </div>
      <button class="skip-opening" id="skip" hidden>Skip opening</button>
    </div>
    <main class="invitation" id="invitation" inert>
      <section class="hero" aria-label="Wedding invitation">
        <img class="hero-art" src="${data.media.heroPoster ? text(safeURL(data.media.heroPoster)) : asset('hero-first.webp')}" alt="${text(theme.scene)}" decoding="async">
        <video class="hero-video" id="hero-video" muted loop playsinline preload="none" hidden></video>
        <div class="hero-copy"><p class="occasion">The wedding of</p><p class="date">${text(data.wedding.dateLabel)}</p>
          <h1 class="names" id="names" tabindex="-1"><span>${text(data.couple.first)}</span><i>&amp;</i><span>${text(data.couple.second)}</span></h1>
          <p class="hero-note">${text(data.couple.heroNote)}</p><a class="hero-link" href="#our-invitation">With love, you are invited</a>
        </div>
      </section>
      <section class="paper-section floral intro" id="our-invitation" aria-label="Our invitation">
        <h2 class="script reveal">${text(data.couple.subtitle)}</h2><div class="rule" aria-hidden="true"></div>
        <p class="reveal">${text(data.wedding.salutation)}</p><p class="invitation-note reveal">${text(data.wedding.invitationNote)}</p>
      </section>
      <section class="paper-section countdown-section torn" id="countdown-section" aria-labelledby="countdown-title">
        <div class="pearl-fcard">
          <h2 class="pearl-h2 reveal">COUNTING DOWN</h2>
          <div class="h-script reveal" id="countdown-title">to Cheers</div>
          <div class="tower-wrap reveal" id="tower" role="button" tabindex="0" aria-label="Raise a glass">
            <img src="./assets/tower.webp" alt="Champagne tower with pearls and flowers">
            <div class="shine" aria-hidden="true"></div>
            <div class="cheers" id="cheers" aria-hidden="true">Cheers!</div>
          </div>
          <div class="tower-hint">TAP TO RAISE A GLASS</div>
          <div class="toasts" id="toast-count" aria-live="polite"></div>
          <div class="flip" id="countdown" role="timer" aria-label="Time until the wedding">
            <div class="tile"><div class="face"><div class="num" data-count="days">0</div></div><div class="u">DAYS</div></div>
            <div class="tile"><div class="face"><div class="num" data-count="hours">00</div></div><div class="u">HOURS</div></div>
            <div class="tile"><div class="face"><div class="num" data-count="minutes">00</div></div><div class="u">MINS</div></div>
            <div class="tile"><div class="face"><div class="num" data-count="seconds">00</div></div><div class="u">SECS</div></div>
          </div>
          <div class="meter" id="pour-meter">
            <div class="bar"><div class="fill" id="pour-fill"></div></div>
            <div class="lbl"><span>SAVE THE DATE</span><b id="pour-pct">0% POURED</b><span>I DO</span></div>
          </div>
          <div class="fact"><p id="countdown-fact"></p></div>
          <p class="countdown-note" id="countdown-note">${text(data.wedding.longDate)}</p>
        </div>
      </section>
      <section class="paper-section floral schedule-section" aria-labelledby="schedule-title"><h2 class="script reveal" id="schedule-title">Every lovely moment</h2><ol class="timeline">${data.schedule.map(event => `<li class="reveal"><time>${text(event.time)}</time><span class="event-marker" aria-hidden="true"></span><span class="event-name">${text(event.title)}</span></li>`).join('')}</ol><p class="schedule-note">${text(data.wedding.scheduleNote)}</p></section>
      <section class="paper-section venue-section torn" aria-labelledby="venue-title"><h2 class="script reveal" id="venue-title">Where we celebrate</h2><img class="venue-scene reveal" src="${asset('hero-first.webp')}" alt="" loading="lazy"><p class="venue-caption">${text(data.venue.sceneCaption)}</p><div class="location-frame reveal"><h3 class="venue-name">${text(data.venue.name)}</h3><div class="rule" aria-hidden="true"></div><address class="venue-address">${text(data.venue.address)}</address><p>${text(data.venue.timeLabel)}</p><div class="actions"><a class="action" id="maps" target="_blank" rel="noopener noreferrer">Open in maps</a><button class="action secondary" id="calendar">Add to calendar</button></div></div><p class="travel-note">${text(data.venue.note)}</p></section>
      <section class="paper-section floral etiquette" aria-label="Guest details"><article class="reveal"><h2 class="script">Dress code</h2><p>${text(data.details.dressCode)}</p></article><div class="rule" aria-hidden="true"></div><article class="reveal"><h2 class="script">Your presence, our present</h2><p>${text(data.details.giftPreference)}</p></article></section>
      <section class="paper-section floral rsvp-section" aria-labelledby="rsvp-title">
        <div class="rsvp-card reveal"><span class="rsvp-kicker">Kindly reply</span>
          <svg class="rsvp-envelope" viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><rect x="2" y="3" width="44" height="30" rx="2"/><path d="m3 5 21 16L45 5M3 32l14-14m28 14L31 18"/></svg>
          <h2 class="script" id="rsvp-title">${text(data.rsvp?.heading || 'A place for you')}</h2>
          <p>${text(data.rsvp?.note || 'We would love to celebrate with you. Kindly let us know if you can join us.')}</p>
          ${data.rsvp?.deadline ? `<p class="rsvp-deadline">Kindly reply by ${text(data.rsvp.deadline)}</p>` : ''}
          <form class="rsvp-form" id="rsvp-form"></form>
        </div>
      </section>
      <footer class="closing" aria-labelledby="closing-title">
        <div class="closing-scene">
          <img class="closing-art" src="${data.media.heroPoster ? text(safeURL(data.media.heroPoster)) : asset('hero-first.webp')}" alt="" width="720" height="1280" loading="lazy" decoding="async">
          <div class="closing-copy reveal">
            <p class="closing-eyebrow">The beginning of our forever</p>
            <h2 class="closing-title" id="closing-title">With all<br><em>our love</em></h2>
            <div class="closing-rule" aria-hidden="true"></div>
            <p class="closing-names"><span>${text(data.couple.first)}</span><i>&amp;</i><span>${text(data.couple.second)}</span></p>
            <p class="closing-date">${text(data.wedding.dateLabel)}</p>
            <p class="closing-note">The day will be beautiful.<br>Even more so with you.</p>
            <a class="closing-rsvp" href="#rsvp-title">Join our celebration <span aria-hidden="true">↗</span></a>
          </div>
          <p class="closing-caption">A little moment. A lifetime of love.</p>
        </div>
        <div class="closing-colophon">
          <button class="reopen" id="reopen">Open the envelope again <span aria-hidden="true">↺</span></button>
          <a class="dearly-signature" href="#names" aria-label="Return to top of invitation">${text(data.couple.first.split(' ')[0])} &amp; ${text(data.couple.second.split(' ')[0])}<small>${text(data.wedding.dateLabel)} · Goa</small></a>
          ${data.media.music && data.media.musicTitle ? `<p class="music-credit">Music: <a href="${text(safeURL(data.media.musicSource))}" target="_blank" rel="noopener noreferrer">${text(data.media.musicTitle)}</a><br>Kevin MacLeod · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a><br><small>Light background music · soft fade-in</small></p>` : ''}
        </div>
      </footer>
    </main>
    <div class="media-controls" id="media-controls" hidden><button class="media-button" id="motion" aria-pressed="false" hidden>Pause motion</button><button class="media-button" id="music" aria-pressed="false" hidden>Play music</button></div>
    <audio id="audio" loop preload="none"></audio><p id="status" class="status" role="status" hidden></p>`;

  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = $('hero-video'), audio = $('audio');
  let musicAttempted = false;
  let opened = false, openingTimer, unsealTimer, cardTimer, fadeTimer, statusTimer, observersStarted = false;
  let motionPaused = reduced.matches;
  const ambience = window.initInvitationMotion({ theme: data.theme, reduced });
  function syncMotion() {
    const stopped = motionPaused || reduced.matches;
    ambience.setPaused(stopped || !opened);
    $('motion').hidden = false;
    $('motion').disabled = reduced.matches;
    $('motion').textContent = reduced.matches ? 'Reduced motion' : (motionPaused ? 'Play motion' : 'Pause motion');
    $('motion').setAttribute('aria-pressed', String(stopped));
    hero.hidden = stopped || !source('heroVideo');
    if (stopped || !opened) hero.pause();
    else if (source('heroVideo')) hero.play().catch(() => { hero.hidden = true; });
  }
  const notify = message => { $('status').textContent = message; $('status').hidden = false; clearTimeout(statusTimer); statusTimer = setTimeout(() => $('status').hidden = true, 4500); };
  const source = name => data.media[name] ? safeURL(data.media[name]) : '';
  if (source('heroVideo')) { hero.src = source('heroVideo'); hero.poster = source('heroPoster') || asset('hero-first.webp'); }
  if (source('music')) { audio.src = source('music'); audio.volume = 0.35; }
  audio.addEventListener('error', () => { $('music').textContent = 'Play music'; $('music').setAttribute('aria-pressed', 'false'); if (opened) notify('Music could not be loaded. You can still enjoy the invitation.'); });
  const mapsURL = data.venue.mapsUrl ? safeURL(data.venue.mapsUrl) : '';
  $('maps').hidden = !mapsURL && !data.venue.address.trim();
  $('maps').href = mapsURL || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.venue.name + ' ' + data.venue.address)}`;

  window.initWeddingRSVP($('rsvp-form'), data.rsvp || {}, `${data.couple.first} & ${data.couple.second}`);

  function beginObservers() {
    if (observersStarted || !('IntersectionObserver' in window)) return;
    observersStarted = true;
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { if (!reduced.matches && !motionPaused) entry.target.classList.add('arriving'); reveal.unobserve(entry.target); } }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
    const timeline = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { document.querySelectorAll('.timeline li').forEach(el => el.classList.remove('is-current')); entry.target.classList.add('is-current'); } }), { rootMargin: '-30% 0px -45% 0px' });
    document.querySelectorAll('.timeline li').forEach(el => timeline.observe(el));
  }
  function finishOpening() {
    if ($('entrance').classList.contains('leaving') || $('entrance').hidden) return;
    clearTimeout(openingTimer); clearTimeout(unsealTimer); clearTimeout(cardTimer);
    $('entrance').classList.add('leaving');
    $('invitation').inert = false;
    document.body.classList.remove('locked');
    $('media-controls').hidden = false;
    syncMotion();
    $('music').hidden = !source('music');
    beginObservers();
    $('names').focus({ preventScroll: true });
    fadeTimer = setTimeout(() => { $('entrance').hidden = true; }, reduced.matches ? 0 : 900);
  }
  function openInvitation() {
    if (opened) return; opened = true; $('open').disabled = true;
    if (source('heroVideo') && !reduced.matches) { hero.preload = 'auto'; hero.load(); }
    if (source('music')) {
      $('media-controls').hidden = false; $('music').hidden = false;
      if (!musicAttempted) { musicAttempted = true; audio.play().then(() => { $('music').textContent = 'Pause music'; $('music').setAttribute('aria-pressed', 'true'); }).catch(() => { }); }
    }
    if (reduced.matches) { finishOpening(); return; }
    $('skip').hidden = false;
    $('entrance').classList.add('opening');
    cardTimer = setTimeout(() => $('entrance').classList.add('card-rising'), 420);
    openingTimer = setTimeout(finishOpening, 3000);
  }
  $('open').addEventListener('click', openInvitation);
  $('skip').addEventListener('click', finishOpening);
  hero.addEventListener('error', () => { hero.hidden = true; });
  $('reopen').addEventListener('click', () => {
    clearTimeout(fadeTimer); clearTimeout(openingTimer); clearTimeout(unsealTimer); clearTimeout(cardTimer);
    window.scrollTo({ top: 0, behavior: 'instant' });
    opened = false; ambience.setPaused(true);
    hero.pause(); hero.currentTime = 0;
    $('entrance').hidden = false;
    $('entrance').classList.remove('leaving', 'unsealing', 'opening', 'card-rising');
    $('open').disabled = false; $('skip').hidden = true;
    $('invitation').inert = true; $('media-controls').hidden = true;
    document.body.classList.add('locked'); $('open').focus();
  });
  $('music').addEventListener('click', async () => { if (audio.paused) { try { await audio.play(); $('music').textContent = 'Pause music'; $('music').setAttribute('aria-pressed', 'true'); } catch { notify('Music could not be played. Please try again.'); } } else { audio.pause(); $('music').textContent = 'Play music'; $('music').setAttribute('aria-pressed', 'false'); } });
  $('motion').addEventListener('click', () => { if (reduced.matches) return; motionPaused = !motionPaused; syncMotion(); });
  reduced.addEventListener('change', event => { motionPaused = event.matches; if (event.matches && opened) finishOpening(); syncMotion(); });

  /* --- Celebratory pearls & sparkles canvas for "Tap to raise a glass" --- */
  const fx = (() => {
    const cv = $('fx');
    if (!cv || !cv.getContext) return { burst() { }, rain() { } };
    const ctx = cv.getContext('2d');
    const cols = ['#ebdbc7', '#e2c7ab', '#e1c3b1', '#f7f0ea', '#c4a693', '#d9b77a', '#b8955f', '#f2dcd2'];
    let particles = [], running = false, dpr = 1;
    const resize = () => { dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = window.innerWidth * dpr; cv.height = window.innerHeight * dpr; };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    const rnd = (a, b) => a + Math.random() * (b - a);
    const add = p => { particles.push(p); if (!running) { running = true; requestAnimationFrame(loop); } };
    const make = (x, y, vx, vy, kind, g) => ({
      x, y, vx, vy, kind: kind || ['pearl', 'petal', 'paper'][Math.random() * 3 | 0],
      g: g ?? .14, c: cols[Math.random() * cols.length | 0], s: kind === 'pearl' ? rnd(3, 6) : rnd(5, 9),
      r: rnd(0, 6.28), vr: rnd(-.15, .15), sw: rnd(0, 6.28), life: 0, max: rnd(180, 290)
    });
    const burst = (x, y, n = 40, kinds) => {
      for (let i = 0; i < n; i++) {
        const a = rnd(0, 6.28), sp = rnd(3, 10);
        add(make(x, y, Math.cos(a) * sp, Math.sin(a) * sp - 4, kinds && kinds[Math.random() * kinds.length | 0]));
      }
    };
    const rain = (n = 110, kinds) => {
      for (let i = 0; i < n; i++) {
        add(make(rnd(0, window.innerWidth), rnd(-window.innerHeight * .6, -10), rnd(-1, 1), rnd(1, 3), kinds && kinds[Math.random() * kinds.length | 0], .04));
      }
    };
    function loop() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter(p => p.life < p.max + 200 && p.y < window.innerHeight + 30);
      for (const p of particles) {
        p.life++;
        p.vy = Math.min(p.vy + p.g, p.kind === 'petal' ? 1.6 : 4.2);
        p.vx *= .985;
        p.x += p.vx + Math.sin(p.sw += .04) * (p.kind === 'pearl' ? .2 : .8);
        p.y += p.vy;
        p.r += p.vr;
        const alpha = Math.min(1, Math.max(0, (p.max + 200 - p.life) / 60));
        ctx.save(); ctx.globalAlpha = alpha; ctx.translate(p.x, p.y); ctx.rotate(p.r);
        if (p.kind === 'pearl') {
          const g = ctx.createRadialGradient(-p.s * .35, -p.s * .35, p.s * .1, 0, 0, p.s);
          g.addColorStop(0, '#fff'); g.addColorStop(.5, p.c); g.addColorStop(1, '#bfa48d');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 7); ctx.fill();
        } else if (p.kind === 'petal') {
          ctx.scale(1, Math.abs(Math.cos(p.sw)) * .6 + .4);
          ctx.fillStyle = p.c; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .55, 0, 0, 7); ctx.fill();
        } else if (p.kind === 'spark') {
          ctx.fillStyle = '#e9c98a'; ctx.globalCompositeOperation = 'lighter';
          ctx.beginPath();
          for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.moveTo(0, 0); ctx.lineTo(p.s * .25, p.s * .25); ctx.lineTo(0, p.s * 1.2); }
          ctx.fill();
        } else {
          ctx.scale(1, Math.cos(p.sw * 2)); ctx.fillStyle = p.c; ctx.fillRect(-p.s * .8, -p.s * .35, p.s * 1.6, p.s * .7);
        }
        ctx.restore();
      }
      if (particles.length) requestAnimationFrame(loop);
      else { running = false; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
    }
    return { burst, rain };
  })();

  /* --- Pearl champagne tower countdown & interactive toast --- */
  const prevDigits = {};
  function tick() {
    if (!validDate) { $('countdown').hidden = true; $('pour-meter').hidden = true; $('countdown-note').textContent = data.wedding.longDate; return; }
    const now = Date.now();
    const remaining = Math.max(0, date.getTime() - now);
    const seconds = Math.floor(remaining / 1000);
    const values = { days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 };
    for (const [key, value] of Object.entries(values)) {
      const el = document.querySelector(`[data-count="${key}"]`);
      if (!el) continue;
      const formatted = key === 'days' ? String(value) : String(value).padStart(2, '0');
      if (prevDigits[key] !== formatted) {
        prevDigits[key] = formatted;
        el.textContent = formatted;
        if (!reduced.matches && !motionPaused) {
          el.classList.remove('flipin'); void el.offsetWidth; el.classList.add('flipin');
          const face = el.parentElement;
          if (face) { face.classList.remove('tp'); void face.offsetWidth; face.classList.add('tp'); }
        }
      }
    }
    const pct = remaining === 0 ? 1 : (validStart ? Math.max(0, Math.min(1, (now - startDate.getTime()) / (date.getTime() - startDate.getTime()))) : 1);
    const fillEl = $('pour-fill'), pctEl = $('pour-pct');
    if (fillEl) fillEl.style.width = `${(pct * 100).toFixed(1)}%`;
    if (pctEl) pctEl.textContent = `${Math.round(pct * 100)}% POURED`;
    if (!remaining) {
      $('countdown-title').textContent = 'Our celebration has begun';
      $('countdown-note').textContent = 'Thank you for being part of our story.';
    }
  }
  tick();
  setInterval(tick, 1000);

  const facts = [
    d => `Only <b>${Math.floor(d / 864e5).toLocaleString()}</b> more sleeps`,
    d => `That's just <b>${Math.max(1, Math.floor(d / 6048e5)).toLocaleString()}</b> weekends away`,
    d => `About <b>${Math.round(d / 1e3 * 1.2).toLocaleString()}</b> heartbeats to go`,
    d => `Roughly <b>${(Math.floor(d / 864e5) * 3).toLocaleString()}</b> cups of tea from now`,
    d => `<b>${Math.floor(d / 6e4).toLocaleString()}</b> minutes until we say “I do”`
  ];
  let factIdx = 0;
  function updateFact() {
    const el = $('countdown-fact');
    if (!el || !validDate) return;
    const rem = Math.max(0, date.getTime() - Date.now());
    if (!rem) { el.textContent = 'Glasses raised under the Goa twilight!'; return; }
    el.classList.add('out');
    setTimeout(() => {
      el.innerHTML = facts[factIdx++ % facts.length](rem);
      el.classList.remove('out');
    }, reduced.matches ? 0 : 450);
  }
  updateFact();
  setInterval(updateFact, 3800);

  const tower = $('tower');
  let raised = 0;
  try { raised = parseInt(localStorage.getItem('ls-cheers') || '0', 10) || 0; } catch { raised = 0; }
  const renderToasts = () => {
    const el = $('toast-count');
    if (el) el.textContent = raised ? `${raised} ${raised === 1 ? 'GLASS' : 'GLASSES'} RAISED` : '';
  };
  renderToasts();

  function spawnBubbles(count) {
    if (!tower || reduced.matches || motionPaused) return;
    for (let k = 0; k < count; k++) {
      const b = document.createElement('span');
      b.className = 'bubble';
      const s = 4 + Math.random() * 9, x = 38 + Math.random() * 24, y = 30 + Math.random() * 8;
      b.style.cssText = `width:${s}px;height:${s}px;left:${x}%;top:${y}%;--dx:${Math.random() * 60 - 30}px;--dy:${-60 - Math.random() * 90}px;--t:${1.4 + Math.random() * 1.4}s;animation-delay:${Math.random() * .4}s`;
      tower.appendChild(b);
      setTimeout(() => b.remove(), 3400);
    }
  }
  setInterval(() => { if (!document.hidden && opened) spawnBubbles(2); }, 900);

  function raiseGlass() {
    raised++;
    try { localStorage.setItem('ls-cheers', String(raised)); } catch { }
    renderToasts();
    if (!reduced.matches && !motionPaused) {
      tower.classList.remove('clink'); void tower.offsetWidth; tower.classList.add('clink');
      const c = $('cheers');
      if (c) { c.classList.remove('on'); void c.offsetWidth; c.classList.add('on'); }
      spawnBubbles(26);
      const r = tower.getBoundingClientRect();
      fx.burst(r.left + r.width * .48, r.top + r.height * .32, 40, ['pearl', 'pearl', 'spark']);
      if (raised % 5 === 0) fx.rain(120, ['pearl', 'petal', 'paper']);
    }
  }
  if (tower) {
    tower.addEventListener('click', raiseGlass);
    tower.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); raiseGlass(); }
    });
  }

  const icsEscape = value => String(value).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const stamp = value => value.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  $('calendar').disabled = !validDate;
  $('calendar').addEventListener('click', () => {
    const configuredEnd = new Date(data.wedding.endISO); const end = Number.isFinite(configuredEnd.getTime()) && configuredEnd > date ? configuredEnd : new Date(date.getTime() + 6 * 3600000);
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Invitation//Wedding//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', `UID:${icsEscape(data.theme)}-${date.getTime()}@invitation.local`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(date)}`, `DTEND:${stamp(end)}`, `SUMMARY:${icsEscape(data.couple.first + ' & ' + data.couple.second + ' Wedding')}`, `LOCATION:${icsEscape(data.venue.name + ', ' + data.venue.address)}`, `DESCRIPTION:${icsEscape(data.wedding.invitationNote)}`, 'END:VEVENT', 'END:VCALENDAR'];
    const url = URL.createObjectURL(new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = `${data.theme}-wedding.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); notify('Your calendar invitation has been downloaded.');
  });
})();
