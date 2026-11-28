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
        <p class="env-kicker">You have received a letter from</p>
        <p class="env-couple"><span>${text(data.couple.first)}</span><i>&amp;</i><span>${text(data.couple.second)}</span></p>
        <button class="petal-envelope" id="open" aria-label="Open the wedding invitation">
          <svg class="env-defs" width="0" height="0" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="luxGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#9b682c"/>
                <stop offset="25%" stop-color="#fcebc3"/>
                <stop offset="50%" stop-color="#d49e52"/>
                <stop offset="75%" stop-color="#fff0ca"/>
                <stop offset="100%" stop-color="#875520"/>
              </linearGradient>
              <linearGradient id="velvetBase" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#531b5a"/>
                <stop offset="45%" stop-color="#350d3b"/>
                <stop offset="100%" stop-color="#18041c"/>
              </linearGradient>
              <radialGradient id="velvetPlush" cx="50%" cy="40%" r="72%">
                <stop offset="0%" stop-color="#682470"/>
                <stop offset="52%" stop-color="#360e3c"/>
                <stop offset="100%" stop-color="#17041a"/>
              </radialGradient>
              <radialGradient id="velvetPocket" cx="50%" cy="80%" r="74%">
                <stop offset="0%" stop-color="#601f68"/>
                <stop offset="56%" stop-color="#310b36"/>
                <stop offset="100%" stop-color="#160319"/>
              </radialGradient>
              <linearGradient id="champagneSilk" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fffdf8"/>
                <stop offset="52%" stop-color="#f4e6da"/>
                <stop offset="100%" stop-color="#e4ceb8"/>
              </linearGradient>
              <linearGradient id="diamondFacet" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="45%" stop-color="#e6f1ff"/>
                <stop offset="75%" stop-color="#f6e9ff"/>
                <stop offset="100%" stop-color="#b9cbe8"/>
              </linearGradient>
              <!-- Plush velvet pile micro-weave -->
              <pattern id="velvetPile" width="6" height="6" patternUnits="userSpaceOnUse">
                <rect width="6" height="6" fill="none"/>
                <circle cx="1.5" cy="1.5" r=".7" fill="#ffffff" fill-opacity=".035"/>
                <circle cx="4.5" cy="4.5" r=".8" fill="#000000" fill-opacity=".14"/>
                <circle cx="4.5" cy="1.5" r=".5" fill="#d99ee0" fill-opacity=".03"/>
              </pattern>
              <!-- Tufted diamond-quilted velvet with gold thread & crystal studs -->
              <pattern id="velvetDiamondQuilt" width="44" height="44" patternUnits="userSpaceOnUse">
                <!-- Puffed velvet pillow glow inside each diamond -->
                <polygon points="22,3 41,22 22,41 3,22" fill="#7c2e85" fill-opacity=".16"/>
                <!-- Crease shadow & gold zari stitch -->
                <path d="M22,0 L44,22 L22,44 L0,22 Z" fill="none" stroke="#120215" stroke-opacity=".58" stroke-width="2.2"/>
                <path d="M22,0 L44,22 L22,44 L0,22 Z" fill="none" stroke="#e3b874" stroke-opacity=".34" stroke-width=".7" stroke-dasharray="1.8 2"/>
                <!-- Gold bezel + tiny faceted diamond at intersections -->
                <circle cx="22" cy="0" r="2.6" fill="#d49e52" fill-opacity=".75"/>
                <polygon points="22,-2.2 24.2,0 22,2.2 19.8,0" fill="url(#diamondFacet)"/>
                <circle cx="0" cy="22" r="2.6" fill="#d49e52" fill-opacity=".75"/>
                <polygon points="0,19.8 2.2,22 0,24.2 -2.2,22" fill="url(#diamondFacet)"/>
                <circle cx="44" cy="22" r="2.6" fill="#d49e52" fill-opacity=".75"/>
                <polygon points="44,19.8 46.2,22 44,24.2 41.8,22" fill="url(#diamondFacet)"/>
                <circle cx="22" cy="44" r="2.6" fill="#d49e52" fill-opacity=".75"/>
                <polygon points="22,41.8 24.2,44 22,46.2 19.8,44" fill="url(#diamondFacet)"/>
              </pattern>
              <pattern id="silkMoire" width="28" height="18" patternUnits="userSpaceOnUse">
                <path d="M0,18 Q14,4 28,18 M-14,9 Q0,-5 14,9 M14,9 Q28,-5 42,9" fill="none" stroke="#ffffff" stroke-opacity=".45" stroke-width=".9"/>
                <path d="M0,18 Q14,6 28,18" fill="none" stroke="#c99e6b" stroke-opacity=".14" stroke-width=".7"/>
              </pattern>
              <g id="gemCut">
                <circle cx="0" cy="0" r="5" fill="url(#luxGold)"/>
                <polygon points="0,-4 3.8,-1.2 2.4,3.4 -2.4,3.4 -3.8,-1.2" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="0,-2.3 2.1,-.7 1.3,1.9 -1.3,1.9 -2.1,-.7" fill="#ffffff" fill-opacity=".85"/>
              </g>
            </defs>
          </svg>
          <span class="env-card-peek" aria-hidden="true">
            <span class="env-card-frame">
              <small>23 · 12 · 2026 · Goa</small>
              <strong>${text(data.couple.first.split(' ')[0])} &amp; ${text(data.couple.second.split(' ')[0])}</strong>
              <em>Quinta de Valadares</em>
            </span>
          </span>
          <span class="env-back" aria-hidden="true"></span>
          <span class="env-lining" aria-hidden="true">
            <svg viewBox="0 0 400 294" preserveAspectRatio="none">
              <rect x="6" y="6" width="388" height="282" rx="10" fill="url(#champagneSilk)"/>
              <rect x="6" y="6" width="388" height="282" rx="10" fill="url(#silkMoire)" opacity=".75"/>
              <rect x="14" y="14" width="372" height="266" rx="7" fill="none" stroke="url(#luxGold)" stroke-opacity=".75" stroke-width="1.2"/>
            </svg>
          </span>
          <span class="env-pocket" aria-hidden="true">
            <svg viewBox="0 0 400 294" preserveAspectRatio="none">
              <!-- Side tufted velvet flaps -->
              <path d="M4,12 C4,6 8,4 14,4 L188,142 C196,148 196,156 188,162 L14,290 C8,290 4,286 4,280 Z" fill="url(#velvetBase)" stroke="url(#luxGold)" stroke-opacity=".7" stroke-width="1.2"/>
              <path d="M4,12 C4,6 8,4 14,4 L188,142 C196,148 196,156 188,162 L14,290 C8,290 4,286 4,280 Z" fill="url(#velvetDiamondQuilt)"/>
              <path d="M4,12 C4,6 8,4 14,4 L188,142 C196,148 196,156 188,162 L14,290 C8,290 4,286 4,280 Z" fill="url(#velvetPile)"/>
              <path d="M396,12 C396,6 392,4 386,4 L212,142 C204,148 204,156 212,162 L386,290 C392,290 396,286 396,280 Z" fill="url(#velvetBase)" stroke="url(#luxGold)" stroke-opacity=".7" stroke-width="1.2"/>
              <path d="M396,12 C396,6 392,4 386,4 L212,142 C204,148 204,156 212,162 L386,290 C392,290 396,286 396,280 Z" fill="url(#velvetDiamondQuilt)"/>
              <path d="M396,12 C396,6 392,4 386,4 L212,142 C204,148 204,156 212,162 L386,290 C392,290 396,286 396,280 Z" fill="url(#velvetPile)"/>
              <!-- Bottom velvet pocket with gold zardozi arch embroidery & diamond studs -->
              <path d="M6,286 C56,238 144,144 200,126 C256,144 344,238 394,286 C392,290 386,292 380,292 L20,292 C14,292 8,290 6,286 Z" fill="url(#velvetPocket)"/>
              <path d="M6,286 C56,238 144,144 200,126 C256,144 344,238 394,286 C392,290 386,292 380,292 L20,292 C14,292 8,290 6,286 Z" fill="url(#velvetDiamondQuilt)"/>
              <path d="M6,286 C56,238 144,144 200,126 C256,144 344,238 394,286 C392,290 386,292 380,292 L20,292 C14,292 8,290 6,286 Z" fill="url(#velvetPile)"/>
              <path d="M12,284 C64,236 146,150 200,132 C254,150 336,236 388,284" fill="none" stroke="url(#luxGold)" stroke-width="2.2"/>
              <path d="M22,284 C72,238 149,156 200,139 C251,156 328,238 378,284" fill="none" stroke="url(#luxGold)" stroke-width=".9" stroke-opacity=".85" stroke-dasharray="2.5 2.5"/>
              <!-- Corner royal filigree scrolls -->
              <path d="M36,278 Q58,266 72,276 Q84,264 102,276 M364,278 Q342,266 328,276 Q316,264 298,276" fill="none" stroke="url(#luxGold)" stroke-width="1.1" stroke-opacity=".75"/>
              <!-- Diamond studs along the lower pocket arch -->
              <use href="#gemCut" transform="translate(98 218) scale(.78)"/>
              <use href="#gemCut" x="200" y="256"/>
              <use href="#gemCut" transform="translate(302 218) scale(.78)"/>
              <use href="#gemCut" transform="translate(150 268) scale(.75)"/>
              <use href="#gemCut" transform="translate(250 268) scale(.75)"/>
            </svg>
          </span>
          <!-- Velvet & diamond-beaded belly-band -->
          <span class="env-ribbon" aria-hidden="true"></span>
          <span class="env-flap-top" aria-hidden="true">
            <span class="env-flap-face env-flap-front">
              <svg viewBox="0 0 400 294" preserveAspectRatio="none">
                <path d="M8,6 C8,4 14,2 20,2 L380,2 C386,2 392,4 392,6 C378,66 322,102 276,126 C244,143 218,164 200,180 C182,164 156,143 124,126 C78,102 22,66 8,6 Z" fill="url(#velvetPlush)"/>
                <path d="M8,6 C8,4 14,2 20,2 L380,2 C386,2 392,4 392,6 C378,66 322,102 276,126 C244,143 218,164 200,180 C182,164 156,143 124,126 C78,102 22,66 8,6 Z" fill="url(#velvetDiamondQuilt)"/>
                <path d="M8,6 C8,4 14,2 20,2 L380,2 C386,2 392,4 392,6 C378,66 322,102 276,126 C244,143 218,164 200,180 C182,164 156,143 124,126 C78,102 22,66 8,6 Z" fill="url(#velvetPile)"/>
                <!-- Heavy antique-gold filigree border & inner lace embroidery -->
                <path d="M11,8 C26,64 80,99 125,122 C156,138 182,158 200,174 C218,158 244,138 275,122 C320,99 374,64 389,8" fill="none" stroke="url(#luxGold)" stroke-width="2.4"/>
                <path d="M21,11 C37,60 87,92 128,113 C158,128 182,146 200,161 C218,146 242,128 272,113 C313,92 363,60 379,11" fill="none" stroke="url(#luxGold)" stroke-width=".95" stroke-opacity=".85"/>
                <path d="M27,13 C44,58 92,89 131,109 C159,123 182,140 200,154 C218,140 241,123 269,109 C308,89 356,58 373,13" fill="none" stroke="url(#luxGold)" stroke-width=".7" stroke-opacity=".65" stroke-dasharray="1.5 3"/>
                <!-- Baroque zardozi floral arabesques on top corners & center crown -->
                <path d="M148,26 Q175,14 200,24 Q225,14 252,26 M166,35 Q186,26 200,32 Q214,26 234,35" fill="none" stroke="url(#luxGold)" stroke-width="1.2" stroke-opacity=".9"/>
                <path d="M40,20 Q62,16 74,34 Q54,36 40,20 Z M360,20 Q338,16 326,34 Q346,36 360,20 Z" fill="none" stroke="url(#luxGold)" stroke-width="1" stroke-opacity=".75"/>
                <!-- Faceted diamonds mounted along the gold filigree -->
                <use href="#gemCut" x="200" y="21"/>
                <use href="#gemCut" transform="translate(148 26) scale(.72)"/>
                <use href="#gemCut" transform="translate(252 26) scale(.72)"/>
                <use href="#gemCut" x="88" y="96"/>
                <use href="#gemCut" x="312" y="96"/>
                <use href="#gemCut" x="142" y="128"/>
                <use href="#gemCut" x="258" y="128"/>
              </svg>
              <span class="env-click-note">Click to open</span>
            </span>
            <span class="env-flap-face env-flap-back">
              <svg viewBox="0 0 400 294" preserveAspectRatio="none">
                <path d="M8,6 C8,4 14,2 20,2 L380,2 C386,2 392,4 392,6 C378,66 322,102 276,126 C244,143 218,164 200,180 C182,164 156,143 124,126 C78,102 22,66 8,6 Z" fill="url(#champagneSilk)"/>
                <path d="M8,6 C8,4 14,2 20,2 L380,2 C386,2 392,4 392,6 C378,66 322,102 276,126 C244,143 218,164 200,180 C182,164 156,143 124,126 C78,102 22,66 8,6 Z" fill="url(#silkMoire)" opacity=".8"/>
                <path d="M14,10 C29,63 82,97 126,120 C157,136 182,155 200,170 C218,155 243,136 274,120 C318,97 371,63 386,10" fill="none" stroke="url(#luxGold)" stroke-width="1.5"/>
              </svg>
            </span>
          </span>
          <!-- Live animated diamond twinkle flares -->
          <span class="env-sparkles" aria-hidden="true">
            <i class="jewel-star s1"></i>
            <i class="jewel-star s2"></i>
            <i class="jewel-star s3"></i>
            <i class="jewel-star s4"></i>
            <i class="jewel-star s5"></i>
          </span>
          <span class="env-glint" aria-hidden="true"></span>
          <!-- Tucked Pearl Magnolia & Antique Gold Leaves -->
          <svg class="env-botanical" viewBox="0 0 140 105" aria-hidden="true">
            <path d="M128,82 C98,80 68,72 44,56" fill="none" stroke="#a6814c" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M72,70 C58,54 44,48 30,54 C42,68 58,74 72,70 Z" fill="#4e1a54" stroke="#f2d69b" stroke-opacity=".6" stroke-width=".8"/>
            <path d="M94,77 C83,90 67,92 54,84 C67,73 80,71 94,77 Z" fill="#3a123e" stroke="#f2d69b" stroke-opacity=".55" stroke-width=".8"/>
            <path d="M46,56 C30,36 10,33 5,48 C1,61 18,74 37,67 C45,64 49,59 46,56 Z" fill="#fffaf4" stroke="#d5a159" stroke-opacity=".7" stroke-width=".9"/>
            <path d="M41,54 C28,43 16,44 12,52 C10,58 21,64 34,60" fill="#f1dbe5" opacity=".75"/>
            <circle cx="24" cy="51" r="3.2" fill="#d5a159"/>
            <circle cx="114" cy="82" r="3.6" fill="#fffdf9" stroke="#d5a159" stroke-width=".7"/>
            <circle cx="102" cy="86" r="2.4" fill="#fffdf9" stroke="#d5a159" stroke-width=".6"/>
          </svg>
          <span class="wax-seal" id="wax-seal" aria-hidden="true">
            <svg viewBox="0 0 112 112" aria-hidden="true">
              <defs>
                <radialGradient id="goldWax" cx="35%" cy="28%" r="72%">
                  <stop offset="0%" stop-color="#fff4d1"/>
                  <stop offset="36%" stop-color="#dfb16b"/>
                  <stop offset="76%" stop-color="#a87535"/>
                  <stop offset="100%" stop-color="#6b4519"/>
                </radialGradient>
                <radialGradient id="plumCenter" cx="40%" cy="34%" r="68%">
                  <stop offset="0%" stop-color="#762a7d"/>
                  <stop offset="55%" stop-color="#3b113f"/>
                  <stop offset="100%" stop-color="#19041c"/>
                </radialGradient>
              </defs>
              <!-- Outer burnished gold crest wax -->
              <path d="M56,6 C65,5 74,10 82,14 C91,18 98,26 101,36 C104,46 102,57 99,67 C96,77 89,87 79,93 C69,98 57,100 46,98 C35,96 24,90 18,80 C11,70 9,58 11,46 C13,34 18,23 27,16 C36,9 46,7 56,6 Z" fill="url(#goldWax)" stroke="#fff4d1" stroke-opacity=".65" stroke-width="1.1"/>
              <!-- Velvet plum center medallion -->
              <circle cx="56" cy="56" r="33" fill="url(#plumCenter)" stroke="#fff0c8" stroke-width="1.3"/>
              <circle cx="56" cy="56" r="29" fill="none" stroke="#dfb474" stroke-opacity=".55" stroke-width=".75" stroke-dasharray="2 2.5"/>
              <path d="M33,69 Q27,56 33,43 M79,69 Q85,56 79,43" fill="none" stroke="#f9e5ba" stroke-opacity=".8" stroke-width="1.1" stroke-linecap="round"/>
              <!-- 12-diamond halo encircling the royal crest -->
              <g>
                <polygon points="56,14 59,18 56,22 53,18" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="77,19.5 78.5,24.5 74,27 72.5,22" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="92.5,35 91.5,40 87,40.5 87.5,35.5" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="98,56 94,59 90,56 94,53" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="92.5,77 87.5,76.5 87,71.5 91.5,72" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="77,92.5 72.5,90 74,85 78.5,87.5" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="56,98 53,94 56,90 59,94" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="35,92.5 33.5,87.5 38,85 39.5,90" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="19.5,77 20.5,72 25,71.5 24.5,76.5" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="14,56 18,53 22,56 18,59" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="19.5,35 24.5,35.5 25,40.5 20.5,40" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
                <polygon points="35,19.5 39.5,22 38,27 33.5,24.5" fill="url(#diamondFacet)" stroke="#ffffff" stroke-width=".4"/>
              </g>
            </svg>
            <span class="seal-monogram">L<em>&amp;</em>S</span>
          </span>
        </button>
        <p class="env-subhint">Tap the wax seal to open your invitation</p>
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
    $('entrance').classList.add('unsealing');
    const sealRect = $('wax-seal')?.getBoundingClientRect();
    if (sealRect) fx.burst(sealRect.left + sealRect.width / 2, sealRect.top + sealRect.height / 2, 28, ['pearl', 'spark']);
    unsealTimer = setTimeout(() => $('entrance').classList.add('opening'), 420);
    cardTimer = setTimeout(() => $('entrance').classList.add('card-rising'), 1050);
    openingTimer = setTimeout(finishOpening, 2350);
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
