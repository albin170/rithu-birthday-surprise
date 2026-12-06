(function () {
  'use strict';

  const CATS = [
    {
      id: 'mochi',
      name: 'Mochi',
      personality: 'The Nap Champion',
      anim: 'cat-anim-bounce',
      messages: [
        'Happy Birthday Rithu! I saved the fluffiest sunbeam just for you today! ☀️🐾',
        'Official doctor cat order: zero stress, maximum snacks, and cozy vibes only! 🍓',
        'You are the kind of friend who makes every hangout ten times brighter! ✨'
      ]
    },
    {
      id: 'boba',
      name: 'Boba',
      personality: 'The Chaos Gremlin',
      anim: 'cat-anim-wiggle',
      messages: [
        'Breaking news: Rithu is officially cooler than a cat wearing pastel sunglasses! 😎🐱',
        'Did someone say birthday party?! I brought imaginary confetti everywhere! 🎊',
        '10/10 best friend energy. Would knock over a glass of water just to celebrate you!'
      ]
    },
    {
      id: 'peach',
      name: 'Peach',
      personality: 'The Snack Inspector',
      anim: 'cat-anim-jump',
      messages: [
        'I inspected your birthday cupcakes and approved all of them. Quality control is tough! 🧁',
        'Calories do not count on 7 December 2026—that is basic cat math! 🍰',
        'Wishing you sweet surprises, extra frosting, and endless happy laughs today!'
      ]
    },
    {
      id: 'luna',
      name: 'Luna',
      personality: 'The Cheerleader',
      anim: 'cat-anim-spin',
      messages: [
        'Wave the magic star wand! Here is to huge wins and joyful memories this year! 🌟',
        'Thank you for always being such a genuine, supportive, and wonderful friend, Rithu! 🎀',
        'Your smile can turn an ordinary Tuesday into a full-on celebration!'
      ]
    },
    {
      id: 'biscuit',
      name: 'Biscuit',
      personality: 'The Pastry Chef',
      anim: 'cat-anim-bounce',
      messages: [
        'Fresh out of the pastel bakery: one giant batch of purrs and good luck! 🥐🐾',
        'May your year ahead be packed with fun adventures and cozy coffee-chat catchups!',
        'Chef Biscuit says: Rithu deserves the absolute best birthday ever! 🎂'
      ]
    },
    {
      id: 'pudding',
      name: 'Pudding',
      personality: 'The Drama Queen',
      anim: 'cat-anim-wiggle',
      messages: [
        'Bow down, everyone—it is Rithu Day! Roll out the pink sparkle carpet! 👑✨',
        'I wrote a 47-page speech on why you are an awesome friend, then accidentally napped on it.',
        'Keep shining, keep laughing, and never stop being wonderfully you, Rithu! 💖'
      ]
    }
  ];

  function buildHTML() {
    const svg = window.RithuIllustrations;

    const catCardsHTML = CATS.map(function (cat, index) {
      return `
        <article class="cat-card" data-cat-index="${index}">
          <button
            type="button"
            class="cat-avatar-btn"
            aria-label="Pet ${cat.name}, ${cat.personality}"
          >
            ${svg.catAvatarSVG(cat.id)}
          </button>
          <h3 class="cat-name">${cat.name}</h3>
          <span class="cat-personality">${cat.personality}</span>
          <p class="cat-speech" role="status" aria-live="polite">
            Tap ${cat.name} for a birthday message! 🐾
          </p>
        </article>
      `;
    }).join('');

    return `
      <header class="site-nav">
        <nav class="nav-inner" aria-label="Birthday Celebration Navigation">
          <a href="#home" class="nav-brand">
            <span aria-hidden="true">🐱</span>
            <span>Rithu's Day</span>
          </a>
          <button
            type="button"
            id="nav-toggle"
            class="nav-toggle"
            aria-expanded="false"
            aria-controls="nav-links"
            aria-label="Toggle navigation menu"
          >☰</button>
          <ul id="nav-links" class="nav-links">
            <li><a href="#home" class="nav-link is-active">Home</a></li>
            <li><a href="#cat-world" class="nav-link">Cat World</a></li>
            <li><a href="#secret-letter" class="nav-link">Secret Letter</a></li>
            <li><a href="#surprise-gift" class="nav-link">Surprise Gift</a></li>
            <li><a href="#celebration" class="nav-link">Cake &amp; Party</a></li>
          </ul>
        </nav>
      </header>

      <main class="birthday-main">
        <!-- 1. Birthday Homepage -->
        <section id="home" class="section-block hero-section">
          <div class="glass-card hero-card">
            <div class="hero-copy">
              <div class="hero-eyebrow">IT'S YOUR BIRTHDAY, RITHU! 🎂🐱</div>
              <h1 class="hero-heading">Happy Birthday Rithu!</h1>
              <p class="hero-lead">
                Welcome to your pastel pink cat-filled birthday wonderland! Today is all about
                celebrating an amazing friend, sharing silly laughs, unwrapping surprises, and
                making wonderful memories for the year ahead.
              </p>
              <div class="hero-actions">
                <button type="button" id="hero-confetti-btn" class="btn-pastel btn-primary">
                  Pop Birthday Confetti 🎊
                </button>
                <a href="#cat-world" class="btn-pastel btn-secondary">
                  Visit Cat World 🐾
                </a>
              </div>
            </div>
            <div class="hero-art">
              ${svg.heroKittensSVG()}
            </div>
          </div>

          <div class="wishes-grid" aria-label="Friendly Birthday Wishes">
            <article class="wish-card">
              <span class="wish-icon" aria-hidden="true">😂</span>
              <h3>Endless Laughs</h3>
              <p>Here is to more hilarious inside jokes, spontaneous chats, and happy memories together.</p>
            </article>
            <article class="wish-card">
              <span class="wish-icon" aria-hidden="true">🌸</span>
              <h3>Pure Good Vibes</h3>
              <p>Thank you for always bringing warmth, kindness, and positive energy wherever you go.</p>
            </article>
            <article class="wish-card">
              <span class="wish-icon" aria-hidden="true">🐾</span>
              <h3>Cozy Happiness</h3>
              <p>May your days feel as peaceful and joyful as a sleepy kitten curled up in soft sunlight.</p>
            </article>
            <article class="wish-card">
              <span class="wish-icon" aria-hidden="true">🌟</span>
              <h3>Your Brightest Year</h3>
              <p>Wishing you exciting adventures, proud milestones, and everything that makes you smile!</p>
            </article>
          </div>
        </section>

        <!-- 2. Interactive Cat World -->
        <section id="cat-world" class="section-block">
          <div class="section-header">
            <span class="section-tag">🐾 Interactive Cat World</span>
            <h2 class="section-title">Meet Your Birthday Cat Squad!</h2>
            <p class="section-desc">
              Every single kitten here showed up for your birthday party. Click each cat to give them
              pats and hear their funny messages!
            </p>
          </div>

          <div class="cat-stats-bar">
            <span id="cats-met-pill" class="stat-pill">Cats Met: 0 / ${CATS.length}</span>
            <span id="cats-pats-pill" class="stat-pill">Pats Given: 0</span>
            <span id="cat-whisperer-badge" class="stat-pill is-badge" hidden>
              Certified Cat Whisperer! 🐾✨
            </span>
          </div>

          <div class="cat-grid">
            ${catCardsHTML}
          </div>
        </section>

        <!-- 3. Secret Friendship Letter -->
        <section id="secret-letter" class="section-block">
          <div class="section-header">
            <span class="section-tag">💌 Secret Friendship Letter</span>
            <h2 class="section-title">A Little Note From a Grateful Friend</h2>
            <p class="section-desc">
              Tap the paw-print wax seal on the pink envelope to open your personal birthday letter.
            </p>
          </div>

          <div class="letter-stage">
            <div id="envelope-wrapper" class="envelope-wrapper">
              <div class="envelope-box">
                <div class="envelope-flap" aria-hidden="true"></div>
                <div class="envelope-pocket" aria-hidden="true"></div>

                <button
                  type="button"
                  id="open-letter-btn"
                  class="envelope-trigger"
                  aria-expanded="false"
                  aria-controls="friendship-letter-paper"
                >
                  <span class="wax-seal" aria-hidden="true">🐾</span>
                  <span class="envelope-prompt">Tap to Open Your Letter 💌</span>
                </button>

                <article id="friendship-letter-paper" class="letter-paper" hidden>
                  <div class="letter-header">
                    <h3>Dear Rithu,</h3>
                    <span class="letter-date">7 December 2026</span>
                  </div>
                  <div class="letter-body">
                    <p>Happy, happy birthday! 🎂✨</p>
                    <p>
                      I wanted to make something playful and special just for you because having a
                      friend like you genuinely makes life brighter. Thank you for every conversation,
                      every laugh, every moment of encouragement, and for simply being such a kind,
                      thoughtful, and fun person to be around.
                    </p>
                    <p>
                      As you step into a brand-new chapter today, I hope the year ahead brings you
                      tons of exciting opportunities, peaceful mornings, great food, silly memes, and
                      reasons to feel proud of everything you accomplish.
                    </p>
                    <p>
                      Never forget how appreciated you are as a friend. Enjoy every single second of
                      your special day—you deserve all the smiles and cake! 🐱🎀
                    </p>
                  </div>
                  <div class="letter-signoff">
                    <span>With lots of friendship &amp; good wishes, Your Friend 🌷</span>
                    <button type="button" id="close-letter-btn" class="btn-pastel btn-secondary">
                      Close Envelope
                    </button>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <!-- 4. Surprise Gift -->
        <section id="surprise-gift" class="section-block">
          <div class="section-header">
            <span class="section-tag">🎁 Surprise Gift</span>
            <h2 class="section-title">Unwrap Your Birthday Present!</h2>
            <p class="section-desc">
              No locks left anymore—click the giant pink gift box to see what is waiting inside!
            </p>
          </div>

          <div class="glass-card gift-stage">
            <button
              type="button"
              id="gift-box-btn"
              class="gift-box-btn"
              aria-expanded="false"
              aria-controls="gift-reveal-card"
            >
              <span class="gift-box-slot">${svg.giftBoxSVG()}</span>
              <span class="btn-pastel btn-primary">Click to Unwrap Your Surprise! 🎁</span>
            </button>

            <div id="gift-reveal-card" class="gift-reveal-card" hidden>
              <div class="gift-reveal-art">${svg.giftCatRevealSVG()}</div>
              <div class="gift-reveal-copy">
                <h3>The Official Best Friend Trophy! 🏆🐱</h3>
                <p>
                  Surprise, Rithu! You have officially won lifetime bragging rights as an
                  irreplaceable, one-of-a-kind friend—redeemable for endless cheering-on, bad jokes,
                  and celebratory treats whenever we hang out!
                </p>
                <button type="button" id="rewrap-gift-btn" class="btn-pastel btn-secondary">
                  Wrap Again 🎀
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- 5. Birthday Celebration -->
        <section id="celebration" class="section-block">
          <div class="section-header">
            <span class="section-tag">🎂 Birthday Celebration</span>
            <h2 class="section-title">Make a Wish &amp; Blow Out the Candles!</h2>
            <p class="section-desc">
              Click each flickering candle on your strawberry cake to blow it out, or launch more
              fireworks and confetti anytime!
            </p>
          </div>

          <div id="celebration-card" class="glass-card celebration-card">
            <div class="celebration-toolbar">
              <button type="button" id="launch-fireworks-btn" class="btn-pastel btn-primary">
                Launch Fireworks 🎆
              </button>
              <button type="button" id="launch-confetti-btn" class="btn-pastel btn-secondary">
                Confetti Shower 🎊
              </button>
            </div>

            <div class="candle-status-row">
              <span id="candle-counter-pill" class="stat-pill">5 / 5 candles lit 🕯️</span>
              <button type="button" id="blow-all-btn" class="btn-pastel btn-secondary">
                Blow Out All Candles 💨
              </button>
              <button type="button" id="relight-btn" class="btn-pastel btn-secondary" hidden>
                Relight Candles ✨
              </button>
            </div>

            <div id="cake-stage" class="cake-stage">
              ${svg.birthdayCakeSVG(5)}
            </div>

            <div id="final-wish-card" class="final-wish-card" hidden>
              <h3>Yay! Happy Birthday, Rithu! 🎉🎂🐱</h3>
              <p>
                Every candle is out and your birthday wish is officially floating up to the stars!
                May 2026 and beyond bring you laughter that hurts your cheeks, friendships that feel
                like home, and happiness in everything you do.
              </p>
              <p>Have the sweetest, pinkest, happiest birthday ever! 🎀🐾✨</p>
            </div>

            <p class="sky-tap-note">
              ✨ Tip: Click anywhere on this party card background to pop an extra firework!
            </p>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        Made with friendship, sparkles &amp; purrs for Rithu's Birthday • 7 December 2026 🎀🐾
      </footer>

      <!-- Floating Music Player (no autoplay) -->
      <aside id="music-player" class="music-player" aria-label="Birthday Background Music Player">
        <button
          type="button"
          id="music-play-btn"
          class="music-btn is-primary"
          aria-label="Play background music"
        >▶ Play</button>
        <div class="music-meta">
          <span id="music-track-name" class="music-track">Happy Birthday Music Box</span>
          <span id="music-status-label" class="music-status">Paused • Click Play</span>
        </div>
        <div class="eq-bars" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <button
          type="button"
          id="music-mute-btn"
          class="music-btn"
          aria-label="Mute audio"
          title="Mute / Unmute"
        >🔊</button>
        <button
          type="button"
          id="music-next-btn"
          class="music-btn"
          aria-label="Switch melody"
          title="Next melody"
        >🎵</button>
      </aside>
    `;
  }

  function mount(container) {
    if (!container) return;
    container.innerHTML = buildHTML();
    container.hidden = false;

    const effects = window.RithuEffects;
    const music = window.RithuMusic;

    // 1. Mobile Navigation Toggle & Active Link Highlight
    const navToggle = document.getElementById('nav-toggle');
    const navLinksWrap = document.getElementById('nav-links');
    const navLinks = Array.from(container.querySelectorAll('.nav-link'));

    if (navToggle && navLinksWrap) {
      navToggle.addEventListener('click', function () {
        const isOpen = navLinksWrap.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.forEach(function (item) { item.classList.remove('is-active'); });
        link.classList.add('is-active');
        if (navLinksWrap && navLinksWrap.classList.contains('is-open')) {
          navLinksWrap.classList.remove('is-open');
          if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Hero Confetti Button
    const heroConfettiBtn = document.getElementById('hero-confetti-btn');
    if (heroConfettiBtn) {
      heroConfettiBtn.addEventListener('click', function (e) {
        const rect = heroConfettiBtn.getBoundingClientRect();
        effects.launchConfetti(85, rect.left + rect.width / 2, rect.top);
        effects.launchFireworkShow(3);
        music.playChime();
      });
    }

    // 2. Interactive Cat World
    const metSet = new Set();
    let totalPats = 0;
    const catMsgIndex = CATS.map(function () { return 0; });
    const metPill = document.getElementById('cats-met-pill');
    const patsPill = document.getElementById('cats-pats-pill');
    const whisperBadge = document.getElementById('cat-whisperer-badge');
    const catCards = Array.from(container.querySelectorAll('.cat-card'));

    catCards.forEach(function (card) {
      const idx = Number(card.getAttribute('data-cat-index'));
      const cat = CATS[idx];
      const avatarBtn = card.querySelector('.cat-avatar-btn');
      const speechEl = card.querySelector('.cat-speech');

      avatarBtn.addEventListener('click', function (e) {
        metSet.add(cat.id);
        totalPats += 1;
        card.classList.add('is-met');

        const msgIdx = catMsgIndex[idx] % cat.messages.length;
        catMsgIndex[idx] += 1;

        speechEl.textContent = cat.messages[msgIdx];
        speechEl.classList.remove('is-popping');
        void speechEl.offsetWidth;
        speechEl.classList.add('is-popping');

        avatarBtn.classList.remove(cat.anim);
        void avatarBtn.offsetWidth;
        avatarBtn.classList.add(cat.anim);

        const rect = avatarBtn.getBoundingClientRect();
        const burstX = e.clientX || rect.left + rect.width / 2;
        const burstY = e.clientY || rect.top + rect.height / 2;
        effects.spawnClickBurst(burstX, burstY, ['🐾', '💗', '✨', '🎀']);
        music.playMew();

        if (metPill) metPill.textContent = 'Cats Met: ' + metSet.size + ' / ' + CATS.length;
        if (patsPill) patsPill.textContent = 'Pats Given: ' + totalPats;
        if (metSet.size === CATS.length && whisperBadge && whisperBadge.hidden) {
          whisperBadge.hidden = false;
          effects.launchConfetti(60);
        }
      });
    });

    // 3. Secret Friendship Letter
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const openLetterBtn = document.getElementById('open-letter-btn');
    const closeLetterBtn = document.getElementById('close-letter-btn');
    const letterPaper = document.getElementById('friendship-letter-paper');

    if (openLetterBtn && envelopeWrapper && letterPaper) {
      openLetterBtn.addEventListener('click', function () {
        envelopeWrapper.classList.add('is-open');
        openLetterBtn.setAttribute('aria-expanded', 'true');
        letterPaper.hidden = false;
        music.playChime();
        const rect = envelopeWrapper.getBoundingClientRect();
        effects.spawnClickBurst(rect.left + rect.width / 2, rect.top + 80, ['💌', '✨', '🌸', '🐾']);
      });
    }

    if (closeLetterBtn && envelopeWrapper && letterPaper && openLetterBtn) {
      closeLetterBtn.addEventListener('click', function () {
        envelopeWrapper.classList.remove('is-open');
        openLetterBtn.setAttribute('aria-expanded', 'false');
        letterPaper.hidden = true;
      });
    }

    // 4. Surprise Gift Box
    const giftBoxBtn = document.getElementById('gift-box-btn');
    const giftRevealCard = document.getElementById('gift-reveal-card');
    const rewrapGiftBtn = document.getElementById('rewrap-gift-btn');
    let giftUnwrapping = false;

    if (giftBoxBtn && giftRevealCard) {
      giftBoxBtn.addEventListener('click', function () {
        if (giftUnwrapping) return;
        giftUnwrapping = true;
        giftBoxBtn.classList.add('is-opening');
        giftBoxBtn.setAttribute('aria-expanded', 'true');
        music.playPop();

        const rect = giftBoxBtn.getBoundingClientRect();
        effects.launchConfetti(80, rect.left + rect.width / 2, rect.top + rect.height / 2);

        setTimeout(function () {
          giftBoxBtn.hidden = true;
          giftBoxBtn.classList.remove('is-opening');
          giftRevealCard.hidden = false;
          giftUnwrapping = false;
        }, 420);
      });
    }

    if (rewrapGiftBtn && giftBoxBtn && giftRevealCard) {
      rewrapGiftBtn.addEventListener('click', function () {
        giftRevealCard.hidden = true;
        giftBoxBtn.hidden = false;
        giftBoxBtn.setAttribute('aria-expanded', 'false');
      });
    }

    // 5. Birthday Celebration & Candles
    const celebrationCard = document.getElementById('celebration-card');
    const launchFireworksBtn = document.getElementById('launch-fireworks-btn');
    const launchConfettiBtn = document.getElementById('launch-confetti-btn');
    const candleCounterPill = document.getElementById('candle-counter-pill');
    const blowAllBtn = document.getElementById('blow-all-btn');
    const relightBtn = document.getElementById('relight-btn');
    const finalWishCard = document.getElementById('final-wish-card');
    const candles = Array.from(container.querySelectorAll('.cake-candle'));
    let celebratedCandlesOut = false;

    function updateCandleUI() {
      const litCount = candles.filter(function (c) {
        return !c.classList.contains('is-out');
      }).length;

      if (candleCounterPill) {
        candleCounterPill.textContent = litCount + ' / ' + candles.length + ' candles lit 🕯️';
      }

      if (litCount === 0) {
        if (blowAllBtn) blowAllBtn.hidden = true;
        if (relightBtn) relightBtn.hidden = false;
        if (finalWishCard) finalWishCard.hidden = false;
        if (!celebratedCandlesOut) {
          celebratedCandlesOut = true;
          effects.celebrateGrand();
          music.playChime();
        }
      } else {
        celebratedCandlesOut = false;
        if (blowAllBtn) blowAllBtn.hidden = false;
        if (relightBtn) relightBtn.hidden = true;
        if (finalWishCard) finalWishCard.hidden = true;
      }
    }

    function extinguishCandle(candleEl, pointerX, pointerY) {
      if (candleEl.classList.contains('is-out')) return;
      candleEl.classList.add('is-out');
      candleEl.setAttribute('aria-pressed', 'true');
      const idx = Number(candleEl.getAttribute('data-candle-index')) + 1;
      candleEl.setAttribute('aria-label', 'Birthday candle ' + idx + ', blown out');
      music.playPop();
      if (typeof pointerX === 'number' && typeof pointerY === 'number') {
        effects.spawnClickBurst(pointerX, pointerY, ['💨', '✨', '🎂']);
      }
      updateCandleUI();
    }

    candles.forEach(function (candle) {
      candle.addEventListener('click', function (e) {
        e.stopPropagation();
        extinguishCandle(candle, e.clientX, e.clientY);
      });
      candle.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const rect = candle.getBoundingClientRect();
          extinguishCandle(candle, rect.left + rect.width / 2, rect.top);
        }
      });
    });

    if (blowAllBtn) {
      blowAllBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        candles.forEach(function (candle) {
          if (!candle.classList.contains('is-out')) {
            candle.classList.add('is-out');
            candle.setAttribute('aria-pressed', 'true');
            const idx = Number(candle.getAttribute('data-candle-index')) + 1;
            candle.setAttribute('aria-label', 'Birthday candle ' + idx + ', blown out');
          }
        });
        updateCandleUI();
      });
    }

    if (relightBtn) {
      relightBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        candles.forEach(function (candle, idx) {
          candle.classList.remove('is-out');
          candle.setAttribute('aria-pressed', 'false');
          candle.setAttribute('aria-label', 'Birthday candle ' + (idx + 1) + ', lit. Click to blow out.');
        });
        updateCandleUI();
      });
    }

    if (launchFireworksBtn) {
      launchFireworksBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        effects.launchFireworkShow(5);
        music.playChime();
      });
    }

    if (launchConfettiBtn) {
      launchConfettiBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        effects.launchConfetti(90);
        music.playPop();
      });
    }

    if (celebrationCard) {
      celebrationCard.addEventListener('click', function (e) {
        if (e.target.closest('button') || e.target.closest('.cake-candle')) return;
        effects.launchFirework(e.clientX, e.clientY);
      });
    }

    // 6. Floating Music Player Controls
    const playerEl = document.getElementById('music-player');
    const playBtn = document.getElementById('music-play-btn');
    const muteBtn = document.getElementById('music-mute-btn');
    const nextBtn = document.getElementById('music-next-btn');
    const trackNameEl = document.getElementById('music-track-name');
    const statusLabelEl = document.getElementById('music-status-label');

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        music.togglePlay();
      });
    }
    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        music.toggleMute();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        music.nextTrack();
      });
    }

    music.onStateChange(function (state) {
      if (playerEl) playerEl.classList.toggle('is-playing', state.isPlaying && !state.isMuted);
      if (playBtn) {
        playBtn.textContent = state.isPlaying ? '⏸ Pause' : '▶ Play';
        playBtn.setAttribute('aria-label', state.isPlaying ? 'Pause background music' : 'Play background music');
      }
      if (muteBtn) {
        muteBtn.textContent = state.isMuted ? '🔇' : '🔊';
        muteBtn.setAttribute('aria-label', state.isMuted ? 'Unmute audio' : 'Mute audio');
      }
      if (trackNameEl) {
        trackNameEl.textContent = state.trackName;
      }
      if (statusLabelEl) {
        if (!state.isPlaying && state.pendingAutoStart) {
          statusLabelEl.textContent = 'Tap anywhere to start 🎵';
        } else if (!state.isPlaying) {
          statusLabelEl.textContent = 'Paused • Click Play';
        } else if (state.isMuted) {
          statusLabelEl.textContent = 'Playing (Muted)';
        } else {
          statusLabelEl.textContent = 'Playing • Soft Music Box';
        }
      }
    });
  }

  window.RithuBirthday = {
    mount: mount
  };
})();
