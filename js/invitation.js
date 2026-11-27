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

  const glassTowerSVG = `
    <svg class="pour-svg" viewBox="0 0 360 330" aria-hidden="true">
      <defs>
        <radialGradient id="candleGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="#dfb474" stop-opacity=".30"/>
          <stop offset="55%" stop-color="#7a2c7e" stop-opacity=".14"/>
          <stop offset="100%" stop-color="#240c27" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="wineGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faecc9"/>
          <stop offset="45%" stop-color="#e5bc78"/>
          <stop offset="100%" stop-color="#b98146"/>
        </linearGradient>
        <linearGradient id="pourStream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#faecc9"/>
          <stop offset="55%" stop-color="#e5bc78"/>
          <stop offset="100%" stop-color="#d29c57"/>
        </linearGradient>
        <linearGradient id="bottleGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#5d2361"/>
          <stop offset="55%" stop-color="#2e0f33"/>
          <stop offset="100%" stop-color="#19071c"/>
        </linearGradient>
        <linearGradient id="goldFoil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a8773c"/>
          <stop offset="45%" stop-color="#f2d69b"/>
          <stop offset="100%" stop-color="#9e6d36"/>
        </linearGradient>
        <linearGradient id="glassRim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#d2a566"/>
          <stop offset="50%" stop-color="#faecc9"/>
          <stop offset="100%" stop-color="#c49555"/>
        </linearGradient>
        <!-- Clip paths for each glass bowl in the 2-tier coupe pyramid -->
        <clipPath id="bowlTop">
          <path d="M142,144 C142,174 160,186 180,186 C200,186 218,174 218,144 Z"/>
        </clipPath>
        <clipPath id="bowlLeft">
          <path d="M100,224 C100,254 118,266 138,266 C158,266 176,254 176,224 Z"/>
        </clipPath>
        <clipPath id="bowlRight">
          <path d="M184,224 C184,254 202,266 222,266 C242,266 260,254 260,224 Z"/>
        </clipPath>
      </defs>

      <!-- Warm twilight candlelight glow -->
      <circle cx="180" cy="185" r="145" fill="url(#candleGlow)"/>

      <!-- Tilted wine bottle pouring from upper right -->
      <g class="pour-bottle" transform="translate(272 54) rotate(-122)">
        <rect x="-24" y="-56" width="48" height="72" rx="18" fill="url(#bottleGlass)" stroke="#dfb474" stroke-opacity=".55" stroke-width="1.2"/>
        <path d="M-24,-10 C-24,8 -10,16 -9,30 L-9,52 L9,52 L9,30 C10,16 24,8 24,-10 Z" fill="url(#bottleGlass)" stroke="#dfb474" stroke-opacity=".55" stroke-width="1.2"/>
        <rect x="-10" y="26" width="20" height="24" rx="2" fill="url(#goldFoil)"/>
        <rect x="-11" y="49" width="22" height="5" rx="2" fill="#f2d69b"/>
        <!-- Bottle reflection highlight -->
        <path d="M-15,-42 L-15,4" stroke="#ffffff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>
        <!-- Label accent -->
        <rect x="-15" y="-36" width="30" height="22" rx="3" fill="#240c27" stroke="#dfb474" stroke-width="0.9"/>
        <path d="M-7,-25 L7,-25 M-5,-20 L5,-20" stroke="#f2d69b" stroke-opacity=".75" stroke-width="1"/>
      </g>

      <!-- Animated pouring stream from bottle mouth to top glass -->
      <g class="pour-stream-group">
        <path class="stream-base" d="M222,82 C200,98 184,116 180,148" fill="none" stroke="url(#pourStream)" stroke-width="5.5" stroke-linecap="round"/>
        <path class="stream-flow" d="M222,82 C200,98 184,116 180,148" fill="none" stroke="#fff9eb" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="10 14"/>
        <!-- Gentle splash crown at impact -->
        <path class="splash-arc" d="M169,144 Q175,134 180,145 Q185,134 191,144" fill="none" stroke="#faecc9" stroke-width="1.4" stroke-linecap="round"/>
        <circle class="splash-drop d1" cx="166" cy="136" r="2" fill="#faecc9"/>
        <circle class="splash-drop d2" cx="194" cy="135" r="2.2" fill="#faecc9"/>
        <circle class="splash-drop d3" cx="174" cy="129" r="1.5" fill="#dfb474"/>
        <circle class="splash-drop d4" cx="187" cy="128" r="1.5" fill="#dfb474"/>
      </g>

      <!-- Overflow cascading drips from top glass into lower glasses -->
      <path class="cascade-stream" d="M144,150 C134,174 134,198 136,226" fill="none" stroke="url(#pourStream)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="7 11" opacity=".82"/>
      <path class="cascade-stream delay" d="M216,150 C226,174 226,198 224,226" fill="none" stroke="url(#pourStream)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="7 11" opacity=".82"/>

      <!-- Bottom-left glass liquid + crystal outline -->
      <g clip-path="url(#bowlLeft)">
        <g class="wine-level" id="wine-left">
          <rect x="96" y="224" width="84" height="46" fill="url(#wineGold)" opacity=".92"/>
          <path class="liquid-wave" d="M90,226 Q112,222 138,226 T186,226 L186,236 L90,236 Z" fill="#faecc9" opacity=".65"/>
        </g>
        <circle class="svg-bubble b1" cx="126" cy="252" r="1.6" fill="#fff9eb"/>
        <circle class="svg-bubble b2" cx="146" cy="256" r="1.3" fill="#fff9eb"/>
      </g>
      <path d="M100,224 C100,254 118,266 138,266 C158,266 176,254 176,224" fill="none" stroke="#f7e6ef" stroke-opacity=".75" stroke-width="1.6"/>
      <ellipse cx="138" cy="224" rx="38" ry="5.5" fill="none" stroke="url(#glassRim)" stroke-width="1.5"/>
      <line x1="138" y1="266" x2="138" y2="298" stroke="#f7e6ef" stroke-opacity=".7" stroke-width="2"/>
      <ellipse cx="138" cy="300" rx="22" ry="4" fill="none" stroke="url(#glassRim)" stroke-width="1.4"/>

      <!-- Bottom-right glass liquid + crystal outline -->
      <g clip-path="url(#bowlRight)">
        <g class="wine-level" id="wine-right">
          <rect x="180" y="224" width="84" height="46" fill="url(#wineGold)" opacity=".92"/>
          <path class="liquid-wave" d="M174,226 Q196,222 222,226 T270,226 L270,236 L174,236 Z" fill="#faecc9" opacity=".65"/>
        </g>
        <circle class="svg-bubble b2" cx="214" cy="254" r="1.5" fill="#fff9eb"/>
        <circle class="svg-bubble b3" cx="234" cy="250" r="1.8" fill="#fff9eb"/>
      </g>
      <path d="M184,224 C184,254 202,266 222,266 C242,266 260,254 260,224" fill="none" stroke="#f7e6ef" stroke-opacity=".75" stroke-width="1.6"/>
      <ellipse cx="222" cy="224" rx="38" ry="5.5" fill="none" stroke="url(#glassRim)" stroke-width="1.5"/>
      <line x1="222" y1="266" x2="222" y2="298" stroke="#f7e6ef" stroke-opacity=".7" stroke-width="2"/>
      <ellipse cx="222" cy="300" rx="22" ry="4" fill="none" stroke="url(#glassRim)" stroke-width="1.4"/>

      <!-- Top center glass liquid + crystal outline -->
      <g clip-path="url(#bowlTop)">
        <g class="wine-level" id="wine-top">
          <rect x="138" y="144" width="84" height="46" fill="url(#wineGold)" opacity=".95"/>
          <path class="liquid-wave" d="M132,146 Q156,142 180,146 T228,146 L228,156 L132,156 Z" fill="#fff4d6" opacity=".75"/>
        </g>
        <circle class="svg-bubble b1" cx="168" cy="172" r="1.7" fill="#fff9eb"/>
        <circle class="svg-bubble b3" cx="190" cy="176" r="1.4" fill="#fff9eb"/>
      </g>
      <path d="M142,144 C142,174 160,186 180,186 C200,186 218,174 218,144" fill="none" stroke="#f7e6ef" stroke-opacity=".85" stroke-width="1.7"/>
      <ellipse cx="180" cy="144" rx="38" ry="5.5" fill="none" stroke="url(#glassRim)" stroke-width="1.6"/>
      <line x1="180" y1="186" x2="180" y2="217" stroke="#f7e6ef" stroke-opacity=".75" stroke-width="2"/>
      <ellipse cx="180" cy="219" rx="22" ry="4" fill="none" stroke="url(#glassRim)" stroke-width="1.5"/>

      <!-- Pearl accents & twilight blossoms at the base -->
      <g fill="#f6ecf0" stroke="#c49555" stroke-width=".6" opacity=".9">
        <circle cx="102" cy="302" r="3.5"/>
        <circle cx="110" cy="305" r="2.8"/>
        <circle cx="174" cy="306" r="3.2"/>
        <circle cx="184" cy="304" r="3.8"/>
        <circle cx="252" cy="304" r="3.2"/>
        <circle cx="260" cy="300" r="2.6"/>
      </g>
    </svg>`;

  document.querySelector('#app').innerHTML = `
    <div class="entrance" id="entrance">
      <img class="envelope" src="${data.media.openingPoster ? text(safeURL(data.media.openingPoster)) : asset('envelope-first.webp')}" alt="${text(theme.name)} floral embossed envelope with a wax seal" fetchpriority="high">
      <img class="envelope envelope-end" id="envelope-end" data-src="${asset('envelope-last.webp')}" alt="" hidden>
      <button class="open-invitation" id="open" aria-label="Open the wedding invitation"><span class="open-caption">Open your invitation<small>${text(data.couple.first)} &amp; ${text(data.couple.second)}</small></span></button>
      <video class="opening-video" id="opening-video" muted playsinline preload="none" hidden></video>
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
      <section class="paper-section countdown-section torn" aria-labelledby="countdown-title">
        <p class="countdown-kicker">Counting down</p>
        <h2 class="script" id="countdown-title">to Cheers</h2>
        <div class="pour-stage" id="pour-stage" role="button" tabindex="0" aria-label="Raise a glass to celebrate">
          ${glassTowerSVG}
          <div class="pour-shine" aria-hidden="true"></div>
          <div class="cheers-pop" id="cheers-pop" aria-hidden="true">Cheers!</div>
        </div>
        <p class="pour-hint">Tap to raise a glass</p>
        <p class="pour-toasts" id="toast-count" aria-live="polite"></p>
        <div class="countdown flip-countdown" id="countdown" role="timer" aria-label="Time until the wedding">
          <div class="flip-tile"><div class="flip-face"><strong data-count="days">00</strong></div><span>Days</span></div>
          <div class="flip-tile"><div class="flip-face"><strong data-count="hours">00</strong></div><span>Hours</span></div>
          <div class="flip-tile"><div class="flip-face"><strong data-count="minutes">00</strong></div><span>Mins</span></div>
          <div class="flip-tile"><div class="flip-face"><strong data-count="seconds">00</strong></div><span>Secs</span></div>
        </div>
        <div class="pour-meter" id="pour-meter">
          <div class="pour-bar"><div class="pour-fill" id="pour-fill"></div></div>
          <div class="pour-labels"><span>Save the Date</span><b id="pour-pct">0% Poured</b><span>I Do</span></div>
        </div>
        <p class="pour-fact" id="countdown-fact"></p>
        <p class="countdown-note" id="countdown-note">${text(data.wedding.longDate)}</p>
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
  const hero = $('hero-video'), opening = $('opening-video'), audio = $('audio');
  let musicAttempted = false;
  let opened = false, openingTimer, fadeTimer, statusTimer, observersStarted = false;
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
  if (source('openingVideo')) { opening.src = source('openingVideo'); opening.poster = source('openingPoster') || asset('envelope-first.webp'); opening.preload = 'auto'; }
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
    clearTimeout(openingTimer);
    $('entrance').classList.add('leaving');
    $('invitation').inert = false;
    document.body.classList.remove('locked');
    $('media-controls').hidden = false;
    syncMotion();
    $('music').hidden = !source('music');
    beginObservers();
    $('names').focus({ preventScroll: true });
    fadeTimer = setTimeout(() => { $('entrance').hidden = true; opening.pause(); }, reduced.matches ? 0 : 900);
  }
  async function openInvitation() {
    if (opened) return; opened = true; $('open').disabled = true;
    if (source('heroVideo') && !reduced.matches) { hero.preload = 'auto'; hero.load(); }
    if (source('music')) {
      $('media-controls').hidden = false; $('music').hidden = false;
      if (!musicAttempted) { musicAttempted = true; audio.play().then(() => { $('music').textContent = 'Pause music'; $('music').setAttribute('aria-pressed', 'true'); }).catch(() => { }); }
    }
    if (source('openingVideo') && !reduced.matches) {
      $('skip').hidden = false; $('skip').focus(); opening.hidden = false;
      openingTimer = setTimeout(finishOpening, 20000);
      try { await opening.play(); } catch { finishOpening(); }
    } else if (reduced.matches) { finishOpening(); }
    else { const end = $('envelope-end'); end.src = end.dataset.src; end.hidden = false; $('entrance').classList.add('opening'); openingTimer = setTimeout(finishOpening, 1800); }
  }
  $('open').addEventListener('click', openInvitation);
  $('skip').addEventListener('click', finishOpening);
  opening.addEventListener('ended', finishOpening);
  opening.addEventListener('error', () => { if (opened) finishOpening(); });
  opening.addEventListener('timeupdate', () => { if (Number.isFinite(opening.duration) && opening.currentTime >= opening.duration - .8) finishOpening(); });
  hero.addEventListener('error', () => { hero.hidden = true; });
  $('reopen').addEventListener('click', () => { clearTimeout(fadeTimer); clearTimeout(openingTimer); window.scrollTo({ top: 0, behavior: 'instant' }); opened = false; ambience.setPaused(true); opening.pause(); opening.currentTime = 0; opening.hidden = true; hero.pause(); hero.currentTime = 0; $('entrance').hidden = false; $('entrance').classList.remove('leaving', 'opening'); $('open').disabled = false; $('skip').hidden = true; $('invitation').inert = true; $('media-controls').hidden = true; document.body.classList.add('locked'); $('open').focus(); });
  $('music').addEventListener('click', async () => { if (audio.paused) { try { await audio.play(); $('music').textContent = 'Pause music'; $('music').setAttribute('aria-pressed', 'true'); } catch { notify('Music could not be played. Please try again.'); } } else { audio.pause(); $('music').textContent = 'Play music'; $('music').setAttribute('aria-pressed', 'false'); } });
  $('motion').addEventListener('click', () => { if (reduced.matches) return; motionPaused = !motionPaused; syncMotion(); });
  reduced.addEventListener('change', event => { motionPaused = event.matches; if (event.matches && opened) finishOpening(); syncMotion(); });

  /* --- Wine glass pouring countdown & interactive toast --- */
  const prevDigits = {};
  const setWineLevel = pct => {
    const clamped = Math.max(0, Math.min(1, pct));
    // Keep at least 26% visual wine inside the bowls while filling up to 100%.
    const visualFill = 0.26 + 0.74 * clamped;
    const dropPx = (1 - visualFill) * 32;
    ['wine-top', 'wine-left', 'wine-right'].forEach((id, idx) => {
      const el = $(id);
      if (el) el.style.transform = `translateY(${(dropPx + idx * 1.5).toFixed(1)}px)`;
    });
    const fillEl = $('pour-fill');
    const pctEl = $('pour-pct');
    if (fillEl) fillEl.style.width = `${(clamped * 100).toFixed(1)}%`;
    if (pctEl) pctEl.textContent = `${Math.round(clamped * 100)}% Poured`;
  };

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
          el.classList.remove('flip-in'); void el.offsetWidth; el.classList.add('flip-in');
          const face = el.parentElement;
          if (face) { face.classList.remove('tile-pulse'); void face.offsetWidth; face.classList.add('tile-pulse'); }
        }
      }
    }
    const pct = validStart ? (now - startDate.getTime()) / (date.getTime() - startDate.getTime()) : 1;
    setWineLevel(remaining === 0 ? 1 : pct);
    if (!remaining) {
      $('countdown-title').textContent = 'Our celebration has begun';
      $('countdown-note').textContent = 'Thank you for being part of our story.';
    }
  }
  tick();
  setInterval(tick, 1000);

  const facts = [
    d => `Only <b>${Math.floor(d / 864e5).toLocaleString()}</b> more sleeps`,
    d => `Just <b>${Math.max(1, Math.floor(d / 6048e5)).toLocaleString()}</b> weekends away`,
    d => `About <b>${Math.round(d / 1e3 * 1.2).toLocaleString()}</b> heartbeats to go`,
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
    }, reduced.matches ? 0 : 350);
  }
  updateFact();
  setInterval(updateFact, 4000);

  const pourStage = $('pour-stage');
  let raised = 0;
  try { raised = parseInt(localStorage.getItem('ls-cheers') || '0', 10) || 0; } catch { raised = 0; }
  const renderToasts = () => {
    const el = $('toast-count');
    if (el) el.textContent = raised ? `${raised} ${raised === 1 ? 'glass' : 'glasses'} raised` : '';
  };
  renderToasts();

  function spawnBubbles(count) {
    if (!pourStage || reduced.matches || motionPaused) return;
    for (let i = 0; i < count; i++) {
      const b = document.createElement('span');
      b.className = 'pour-bubble';
      const size = 4 + Math.random() * 8;
      const x = 35 + Math.random() * 30;
      const y = 38 + Math.random() * 14;
      b.style.cssText = `width:${size}px;height:${size}px;left:${x}%;top:${y}%;--dx:${Math.random() * 68 - 34}px;--dy:${-55 - Math.random() * 85}px;--t:${1.2 + Math.random() * 1.3}s;animation-delay:${Math.random() * .3}s`;
      pourStage.appendChild(b);
      setTimeout(() => b.remove(), 3000);
    }
  }
  setInterval(() => { if (!document.hidden && opened) spawnBubbles(2); }, 1100);

  function raiseGlass() {
    raised++;
    try { localStorage.setItem('ls-cheers', String(raised)); } catch { }
    renderToasts();
    if (!reduced.matches && !motionPaused) {
      pourStage.classList.remove('clink'); void pourStage.offsetWidth; pourStage.classList.add('clink');
      const pop = $('cheers-pop');
      if (pop) { pop.classList.remove('on'); void pop.offsetWidth; pop.classList.add('on'); }
      spawnBubbles(18);
    }
  }
  if (pourStage) {
    pourStage.addEventListener('click', raiseGlass);
    pourStage.addEventListener('keydown', e => {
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
