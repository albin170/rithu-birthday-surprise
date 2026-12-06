(function () {
  'use strict';

  const TRACKS = [
    {
      name: 'Happy Birthday Music Box',
      tempoMs: 400,
      notes: [
        [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
        [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [392.00, 1], [349.23, 2],
        [261.63, 0.75], [261.63, 0.25], [523.25, 1], [440.00, 1], [349.23, 1], [329.63, 1], [293.66, 1.5],
        [466.16, 0.75], [466.16, 0.25], [440.00, 1], [349.23, 1], [392.00, 1], [349.23, 2.2]
      ]
    },
    {
      name: 'Cat Café Lullaby',
      tempoMs: 360,
      notes: [
        [523.25, 1], [659.25, 1], [783.99, 1], [659.25, 1],
        [587.33, 1], [659.25, 0.5], [587.33, 0.5], [523.25, 2],
        [440.00, 1], [523.25, 1], [659.25, 1], [587.33, 1],
        [523.25, 1.5], [392.00, 0.5], [523.25, 2]
      ]
    }
  ];

  let audioCtx = null;
  let masterGain = null;
  let isPlaying = false;
  let pendingAutoStart = false;
  let isMuted = false;
  let trackIndex = 0;
  let noteIndex = 0;
  let timerId = null;
  let gestureHandler = null;
  const listeners = [];

  function clearGestureListeners() {
    if (!gestureHandler) return;
    window.removeEventListener('pointerdown', gestureHandler, { capture: true });
    window.removeEventListener('touchstart', gestureHandler, { capture: true });
    window.removeEventListener('click', gestureHandler, { capture: true });
    window.removeEventListener('keydown', gestureHandler, { capture: true });
    gestureHandler = null;
  }

  function notify() {
    const state = getState();
    for (let i = 0; i < listeners.length; i++) {
      listeners[i](state);
    }
  }

  function ensureContext() {
    if (!audioCtx) {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return null;
      audioCtx = new AudioContextCtor();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.24;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playBellNote(freq, durationSec) {
    if (!audioCtx || !masterGain || isMuted) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const env = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = audioCtx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, now);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);

    osc.connect(env);
    env.connect(masterGain);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.45, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.25, durationSec * 0.95));

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.05);
    overtone.stop(now + durationSec + 0.05);
  }

  function scheduleNext() {
    if (!isPlaying) return;
    const track = TRACKS[trackIndex];
    const pair = track.notes[noteIndex % track.notes.length];
    const freq = pair[0];
    const beats = pair[1];
    const durationMs = track.tempoMs * beats;

    playBellNote(freq, durationMs / 1000);
    noteIndex = (noteIndex + 1) % track.notes.length;

    timerId = setTimeout(scheduleNext, durationMs);
  }

  function play() {
    clearGestureListeners();
    pendingAutoStart = false;
    if (isPlaying) return;
    const ctx = ensureContext();
    if (!ctx) return;
    isPlaying = true;
    scheduleNext();
    notify();
  }

  function pause() {
    clearGestureListeners();
    pendingAutoStart = false;
    if (!isPlaying) return;
    isPlaying = false;
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    notify();
  }

  function autoStart() {
    if (isPlaying) return;
    const ctx = ensureContext();
    if (!ctx) return;

    function startNow() {
      clearGestureListeners();
      pendingAutoStart = false;
      if (isPlaying) return;
      isPlaying = true;
      scheduleNext();
      notify();
    }

    if (ctx.state === 'running') {
      startNow();
      return;
    }

    if (!gestureHandler) {
      gestureHandler = function (e) {
        if (e && e.target && e.target.closest && e.target.closest('#music-player')) {
          return;
        }
        clearGestureListeners();
        play();
      };
      window.addEventListener('pointerdown', gestureHandler, { capture: true });
      window.addEventListener('touchstart', gestureHandler, { capture: true });
      window.addEventListener('click', gestureHandler, { capture: true });
      window.addEventListener('keydown', gestureHandler, { capture: true });
    }

    pendingAutoStart = true;
    notify();

    ctx.resume().then(function () {
      if (!isPlaying && ctx.state === 'running') {
        startNow();
      }
    }).catch(function () {});
  }

  function togglePlay() {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (masterGain && audioCtx) {
      masterGain.gain.setValueAtTime(isMuted ? 0 : 0.24, audioCtx.currentTime);
    }
    notify();
  }

  function nextTrack() {
    trackIndex = (trackIndex + 1) % TRACKS.length;
    noteIndex = 0;
    if (isPlaying) {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
      scheduleNext();
    }
    notify();
  }

  function playSfx(type) {
    if (!audioCtx || isMuted || audioCtx.state !== 'running') return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.connect(env);
    env.connect(masterGain);

    if (type === 'mew') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.09);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.22);
    } else if (type === 'pop') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(720, now + 0.12);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(784, now);
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.18);
    }

    env.gain.setValueAtTime(0.001, now);
    env.gain.exponentialRampToValueAtTime(0.28, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  function getState() {
    return {
      isPlaying: isPlaying,
      pendingAutoStart: pendingAutoStart,
      isMuted: isMuted,
      trackIndex: trackIndex,
      trackName: TRACKS[trackIndex].name
    };
  }

  function onStateChange(cb) {
    if (typeof cb === 'function') {
      listeners.push(cb);
      cb(getState());
    }
  }

  window.RithuMusic = {
    play: play,
    pause: pause,
    autoStart: autoStart,
    togglePlay: togglePlay,
    toggleMute: toggleMute,
    nextTrack: nextTrack,
    playChime: function () { playSfx('chime'); },
    playPop: function () { playSfx('pop'); },
    playMew: function () { playSfx('mew'); },
    getState: getState,
    onStateChange: onStateChange
  };
})();
