(function () {
  'use strict';

  // Exact midnight on 7 December 2026 in Asia/Kolkata (UTC+05:30):
  // 2026-12-07T00:00:00+05:30 === 2026-12-06T18:30:00Z
  const UNLOCK_TIME_MS = Date.UTC(2026, 11, 6, 18, 30, 0);

  const lockScreen = document.getElementById('lock-screen');
  const unlockOverlay = document.getElementById('unlock-overlay');
  const unlockEnterBtn = document.getElementById('unlock-enter-btn');
  const birthdayRoot = document.getElementById('birthday-root');

  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const istClockEl = document.getElementById('ist-clock');

  const lockedSceneSlot = document.getElementById('locked-scene-slot');
  const lockedSceneBtn = document.getElementById('locked-scene-btn');
  const lockedSpeech = document.getElementById('locked-speech');
  const lockedSpeechText = document.getElementById('locked-speech-text');

  const GUARD_MESSAGES = [
    'Shhh! No peeking yet, Rithu! 🐾',
    'Guard kitten duty! Come back at midnight IST! 🎀',
    'Almost time for birthday cake and confetti! 🎂',
    'Patience! Great surprises take a little purr-paration ✨'
  ];

  const istFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  let guardMsgIdx = 0;
  let speechTimeoutId = null;
  let timerId = null;
  let hasUnlocked = false;
  let lastValues = { d: '', h: '', m: '', s: '' };

  function pad2(num) {
    return String(num).padStart(2, '0');
  }

  function setDigit(el, value, key) {
    if (!el) return;
    if (lastValues[key] !== value) {
      el.textContent = value;
      if (lastValues[key] !== '') {
        el.classList.remove('digit-pop');
        void el.offsetWidth;
        el.classList.add('digit-pop');
      }
      lastValues[key] = value;
    }
  }

  function finishTransitionIntoSite() {
    if (lockScreen && lockScreen.parentNode) {
      lockScreen.remove();
    }
    if (unlockOverlay && unlockOverlay.parentNode) {
      unlockOverlay.remove();
    }
    document.body.classList.remove('state-locked');
    document.body.classList.add('state-unlocked');

    if (window.RithuBirthday && birthdayRoot) {
      window.RithuBirthday.mount(birthdayRoot);
    }
    if (window.RithuMusic) {
      window.RithuMusic.autoStart();
    }
    if (window.RithuEffects) {
      window.RithuEffects.initAmbientLayer('unlocked');
    }
  }

  function performUnlock(options) {
    if (Date.now() < UNLOCK_TIME_MS) return;
    if (hasUnlocked) return;
    hasUnlocked = true;

    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }

    const isLiveTransition = Boolean(options && options.isLiveTransition);

    if (window.RithuEffects) {
      window.RithuEffects.celebrateGrand();
    }

    if (!isLiveTransition || !unlockOverlay) {
      finishTransitionIntoSite();
      return;
    }

    if (lockScreen) {
      lockScreen.classList.add('is-unlocking-pop');
    }

    let entered = false;
    function enterSite() {
      if (entered) return;
      entered = true;
      if (window.RithuMusic) {
        window.RithuMusic.autoStart();
      }
      unlockOverlay.classList.add('is-leaving');
      setTimeout(function () {
        finishTransitionIntoSite();
        if (window.RithuEffects) {
          window.RithuEffects.launchConfetti(70);
        }
      }, 480);
    }

    setTimeout(function () {
      unlockOverlay.hidden = false;
      if (unlockEnterBtn) {
        unlockEnterBtn.addEventListener('click', enterSite, { once: true });
      }
      setTimeout(enterSite, 3400);
    }, 350);
  }

  function updateCountdown() {
    const now = Date.now();
    if (istClockEl) {
      istClockEl.textContent = istFormatter.format(new Date(now));
    }

    const remainingMs = Math.max(0, UNLOCK_TIME_MS - now);
    if (remainingMs <= 0) {
      setDigit(daysEl, '00', 'd');
      setDigit(hoursEl, '00', 'h');
      setDigit(minutesEl, '00', 'm');
      setDigit(secondsEl, '00', 's');
      performUnlock({ isLiveTransition: true });
      return;
    }

    const totalSeconds = Math.ceil(remainingMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    setDigit(daysEl, pad2(days), 'd');
    setDigit(hoursEl, pad2(hours), 'h');
    setDigit(minutesEl, pad2(minutes), 'm');
    setDigit(secondsEl, pad2(seconds), 's');
  }

  function initLockedScreen() {
    if (lockedSceneSlot && window.RithuIllustrations) {
      lockedSceneSlot.innerHTML = window.RithuIllustrations.lockedSceneSVG();
    }

    if (window.RithuEffects) {
      window.RithuEffects.initAmbientLayer('locked');
    }

    if (lockedSceneBtn) {
      lockedSceneBtn.addEventListener('click', function (e) {
        lockedSceneBtn.classList.remove('is-shaking');
        void lockedSceneBtn.offsetWidth;
        lockedSceneBtn.classList.add('is-shaking');

        if (lockedSpeech && lockedSpeechText) {
          lockedSpeechText.textContent = GUARD_MESSAGES[guardMsgIdx % GUARD_MESSAGES.length];
          guardMsgIdx += 1;
          lockedSpeech.hidden = false;
          if (speechTimeoutId !== null) clearTimeout(speechTimeoutId);
          speechTimeoutId = setTimeout(function () {
            lockedSpeech.hidden = true;
          }, 2600);
        }

        if (window.RithuEffects) {
          const rect = lockedSceneBtn.getBoundingClientRect();
          const x = e.clientX || rect.left + rect.width / 2;
          const y = e.clientY || rect.top + rect.height / 2;
          window.RithuEffects.spawnClickBurst(x, y, ['🐾', '🔒', '✨']);
        }
      });
    }

    updateCountdown();
    timerId = setInterval(updateCountdown, 250);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        updateCountdown();
      }
    });
  }

  if (Date.now() >= UNLOCK_TIME_MS) {
    performUnlock({ isLiveTransition: false });
  } else {
    initLockedScreen();
  }
})();
