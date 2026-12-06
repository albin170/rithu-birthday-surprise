(function () {
  'use strict';

  function kawaiiFace(cx, cy, noseColor, smileType) {
    const blush = `
      <ellipse cx="${cx - 18}" cy="${cy + 6}" rx="6.5" ry="3.8" fill="#ffb4cf" opacity="0.8"/>
      <ellipse cx="${cx + 18}" cy="${cy + 6}" rx="6.5" ry="3.8" fill="#ffb4cf" opacity="0.8"/>
    `;
    const eyes = `
      <g class="svg-eye-blink">
        <circle cx="${cx - 12}" cy="${cy - 1}" r="4.2" fill="#4a2838"/>
        <circle cx="${cx - 10.6}" cy="${cy - 2.4}" r="1.5" fill="#ffffff"/>
        <circle cx="${cx + 12}" cy="${cy - 1}" r="4.2" fill="#4a2838"/>
        <circle cx="${cx + 13.4}" cy="${cy - 2.4}" r="1.5" fill="#ffffff"/>
      </g>
    `;
    const whiskers = `
      <path d="M${cx - 30} ${cy + 1} L${cx - 20} ${cy + 3} M${cx - 31} ${cy + 7} L${cx - 20} ${cy + 6}" stroke="#b98a9f" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M${cx + 30} ${cy + 1} L${cx + 20} ${cy + 3} M${cx + 31} ${cy + 7} L${cx + 20} ${cy + 6}" stroke="#b98a9f" stroke-width="1.6" stroke-linecap="round"/>
    `;
    const nose = `<ellipse cx="${cx}" cy="${cy + 4.5}" rx="3.2" ry="2.3" fill="${noseColor || '#ff6fa5'}"/>`;
    let mouth = `<path d="M${cx - 5.5} ${cy + 8.5} Q${cx - 2.5} ${cy + 12} ${cx} ${cy + 8.5} Q${cx + 2.5} ${cy + 12} ${cx + 5.5} ${cy + 8.5}" fill="none" stroke="#5d3247" stroke-width="2" stroke-linecap="round"/>`;
    if (smileType === 'happy') {
      mouth = `
        <path d="M${cx - 6} ${cy + 8} Q${cx - 2.5} ${cy + 11.5} ${cx} ${cy + 8} Q${cx + 2.5} ${cy + 11.5} ${cx + 6} ${cy + 8}" fill="none" stroke="#5d3247" stroke-width="2" stroke-linecap="round"/>
        <path d="M${cx - 3} ${cy + 10} Q${cx} ${cy + 16} ${cx + 3} ${cy + 10} Z" fill="#ff84b2"/>
      `;
    } else if (smileType === 'smug') {
      mouth = `<path d="M${cx - 5} ${cy + 9} Q${cx} ${cy + 12.5} ${cx + 6} ${cy + 8}" fill="none" stroke="#5d3247" stroke-width="2" stroke-linecap="round"/>`;
    }
    return blush + eyes + whiskers + nose + mouth;
  }

  function lockedSceneSVG() {
    return `
      <svg viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cute animated kitten sitting beside a locked pink gift box">
        <defs>
          <linearGradient id="boxGradLock" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffb8d9"/>
            <stop offset="100%" stop-color="#ff8ec1"/>
          </linearGradient>
          <linearGradient id="lidGradLock" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffd0e6"/>
            <stop offset="100%" stop-color="#ffa3cd"/>
          </linearGradient>
        </defs>

        <!-- Soft floor shadow -->
        <ellipse cx="170" cy="206" rx="132" ry="15" fill="#ebbed5" opacity="0.55"/>

        <!-- Sparkles -->
        <path d="M44 48 L47 56 L55 59 L47 62 L44 70 L41 62 L33 59 L41 56 Z" fill="#ffe184"/>
        <path d="M294 42 L296.5 48.5 L303 51 L296.5 53.5 L294 60 L291.5 53.5 L285 51 L291.5 48.5 Z" fill="#ffd2ec"/>
        <circle cx="164" cy="36" r="4" fill="#ffffff" opacity="0.85"/>

        <!-- Guard Kitten on the left -->
        <g class="svg-kitten-bob">
          <!-- Tail -->
          <path class="svg-tail-wag" d="M62 184 Q28 175 30 146 Q32 128 48 134 Q55 138 48 152 Q45 166 68 173" fill="#fff9fc" stroke="#d882a7" stroke-width="3" stroke-linecap="round"/>
          <!-- Body -->
          <ellipse cx="102" cy="166" rx="40" ry="36" fill="#fff9fc" stroke="#d882a7" stroke-width="3"/>
          <!-- Belly patch -->
          <ellipse cx="104" cy="171" rx="22" ry="20" fill="#ffeaf4"/>
          <!-- Paws -->
          <ellipse cx="83" cy="195" rx="11" ry="8" fill="#ffffff" stroke="#d882a7" stroke-width="2.5"/>
          <ellipse cx="121" cy="195" rx="11" ry="8" fill="#ffffff" stroke="#d882a7" stroke-width="2.5"/>
          <!-- Head -->
          <g>
            <path class="svg-ear-left" d="M68 92 L65 55 L92 77 Z" fill="#fff9fc" stroke="#d882a7" stroke-width="3" stroke-linejoin="round"/>
            <path class="svg-ear-left" d="M72 86 L70 64 L86 78 Z" fill="#ffb8d6"/>
            <path class="svg-ear-right" d="M136 92 L139 55 L112 77 Z" fill="#fff9fc" stroke="#d882a7" stroke-width="3" stroke-linejoin="round"/>
            <path class="svg-ear-right" d="M132 86 L134 64 L118 78 Z" fill="#ffb8d6"/>
            <ellipse cx="102" cy="108" rx="41" ry="34" fill="#fff9fc" stroke="#d882a7" stroke-width="3"/>
            <!-- Cute pink ear ribbon -->
            <circle cx="127" cy="77" r="4.5" fill="#ff66a3"/>
            <path d="M127 77 L116 69 Q114 78 127 77 Z" fill="#ff8ec1"/>
            <path d="M127 77 L139 71 Q138 82 127 77 Z" fill="#ff8ec1"/>
            ${kawaiiFace(104, 111, '#ff77aa', 'happy')}
          </g>
        </g>

        <!-- Locked Gift Box on the right -->
        <g class="svg-locked-box">
          <!-- Box Body -->
          <rect x="174" y="106" width="122" height="94" rx="14" fill="url(#boxGradLock)" stroke="#d95a93" stroke-width="3"/>
          <!-- Vertical Ribbon -->
          <rect x="224" y="106" width="22" height="94" fill="#fff3f9" stroke="#e487b1" stroke-width="2"/>
          <!-- Lid -->
          <rect x="166" y="88" width="138" height="28" rx="10" fill="url(#lidGradLock)" stroke="#d95a93" stroke-width="3"/>
          <rect x="224" y="88" width="22" height="28" fill="#fff3f9" stroke="#e487b1" stroke-width="2"/>
          <!-- Bow -->
          <path d="M235 88 C214 64, 192 78, 212 88 Z" fill="#ff6aa8" stroke="#d95a93" stroke-width="2.5"/>
          <path d="M235 88 C256 64, 278 78, 258 88 Z" fill="#ff6aa8" stroke="#d95a93" stroke-width="2.5"/>
          <circle cx="235" cy="87" r="7" fill="#ffe2f0" stroke="#d95a93" stroke-width="2.5"/>

          <!-- Cute Golden Heart Padlock -->
          <g class="svg-padlock">
            <path d="M222 140 V128 C222 119, 248 119, 248 128 V140" fill="none" stroke="#e6a23c" stroke-width="5.5" stroke-linecap="round"/>
            <rect x="215" y="138" width="40" height="32" rx="10" fill="#ffe38e" stroke="#d48e28" stroke-width="2.8"/>
            <circle cx="235" cy="151" r="4" fill="#a86318"/>
            <path d="M235 153 L232 162 H238 Z" fill="#a86318"/>
          </g>
        </g>
      </svg>
    `;
  }

  function heroKittensSVG() {
    return `
      <svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three happy kawaii kittens in birthday party hats with balloons">
        <!-- Balloons -->
        <g>
          <path d="M68 110 Q64 148 76 172" fill="none" stroke="#e89cc0" stroke-width="2"/>
          <ellipse cx="66" cy="76" rx="22" ry="27" fill="#ffb8d9" stroke="#e36d9f" stroke-width="2.5"/>
          <ellipse cx="59" cy="66" rx="5" ry="9" fill="#ffffff" opacity="0.55" transform="rotate(-18 59 66)"/>

          <path d="M294 108 Q298 145 286 170" fill="none" stroke="#c3a4ea" stroke-width="2"/>
          <ellipse cx="296" cy="74" rx="22" ry="27" fill="#e2ccff" stroke="#a67be0" stroke-width="2.5"/>
          <ellipse cx="289" cy="64" rx="5" ry="9" fill="#ffffff" opacity="0.55" transform="rotate(-18 289 64)"/>
        </g>

        <!-- Ground pillow shadow -->
        <ellipse cx="180" cy="232" rx="146" ry="16" fill="#f3bfd8" opacity="0.6"/>

        <!-- Left Kitten -->
        <g class="svg-kitten-bob">
          <ellipse cx="94" cy="196" rx="32" ry="28" fill="#fff7ec" stroke="#d885a5" stroke-width="2.8"/>
          <path d="M68 134 L65 106 L86 122 Z" fill="#fff7ec" stroke="#d885a5" stroke-width="2.8"/>
          <path d="M120 134 L123 106 L102 122 Z" fill="#fff7ec" stroke="#d885a5" stroke-width="2.8"/>
          <ellipse cx="94" cy="148" rx="33" ry="27" fill="#fff7ec" stroke="#d885a5" stroke-width="2.8"/>
          <!-- Mini party hat -->
          <path d="M82 122 L94 90 L106 122 Z" fill="#ff9ac6" stroke="#d85f93" stroke-width="2.2"/>
          <circle cx="94" cy="88" r="5" fill="#fff3b0" stroke="#d85f93" stroke-width="2"/>
          ${kawaiiFace(94, 150, '#ff77aa', 'happy')}
        </g>

        <!-- Right Kitten -->
        <g class="svg-kitten-bob" style="animation-delay: 0.4s">
          <ellipse cx="266" cy="196" rx="32" ry="28" fill="#f7efff" stroke="#a880d4" stroke-width="2.8"/>
          <path d="M240 134 L237 106 L258 122 Z" fill="#f7efff" stroke="#a880d4" stroke-width="2.8"/>
          <path d="M292 134 L295 106 L274 122 Z" fill="#f7efff" stroke="#a880d4" stroke-width="2.8"/>
          <ellipse cx="266" cy="148" rx="33" ry="27" fill="#f7efff" stroke="#a880d4" stroke-width="2.8"/>
          <!-- Mini party hat -->
          <path d="M254 122 L266 90 L278 122 Z" fill="#b9e9ff" stroke="#74b3d8" stroke-width="2.2"/>
          <circle cx="266" cy="88" r="5" fill="#ffb8d9" stroke="#74b3d8" stroke-width="2"/>
          ${kawaiiFace(266, 150, '#ff77aa', 'smile')}
        </g>

        <!-- Center Hero Birthday Kitten -->
        <g class="svg-kitten-bob" style="animation-delay: 0.2s">
          <path class="svg-tail-wag" d="M214 214 Q245 206 244 182 Q242 168 230 174" fill="none" stroke="#d85f93" stroke-width="9" stroke-linecap="round"/>
          <path class="svg-tail-wag" d="M214 214 Q245 206 244 182 Q242 168 230 174" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
          <ellipse cx="180" cy="186" rx="44" ry="40" fill="#ffffff" stroke="#d85f93" stroke-width="3"/>
          <ellipse cx="180" cy="192" rx="25" ry="22" fill="#ffeaf4"/>
          <path class="svg-ear-left" d="M144 112 L140 72 L170 96 Z" fill="#ffffff" stroke="#d85f93" stroke-width="3" stroke-linejoin="round"/>
          <path class="svg-ear-left" d="M149 104 L147 82 L164 96 Z" fill="#ffb4d5"/>
          <path class="svg-ear-right" d="M216 112 L220 72 L190 96 Z" fill="#ffffff" stroke="#d85f93" stroke-width="3" stroke-linejoin="round"/>
          <path class="svg-ear-right" d="M211 104 L213 82 L196 96 Z" fill="#ffb4d5"/>
          <ellipse cx="180" cy="130" rx="45" ry="37" fill="#ffffff" stroke="#d85f93" stroke-width="3"/>
          <!-- Party Hat -->
          <path d="M162 96 L180 46 L198 96 Z" fill="#ff7cb5" stroke="#d85f93" stroke-width="2.6"/>
          <path d="M168 82 L192 82" stroke="#fff7fb" stroke-width="4" stroke-linecap="round"/>
          <circle cx="180" cy="43" r="7" fill="#ffe285" stroke="#d85f93" stroke-width="2.2"/>
          ${kawaiiFace(180, 132, '#ff649d', 'happy')}
          <!-- Ribbon banner held by center kitten -->
          <rect x="132" y="206" width="96" height="24" rx="12" fill="#ff7cb5" stroke="#ffffff" stroke-width="2.2"/>
          <text x="180" y="222" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">7 DEC 2026</text>
        </g>
      </svg>
    `;
  }

  function catAvatarSVG(catId) {
    const configs = {
      mochi: {
        fur: '#ffffff',
        stroke: '#df7aa7',
        innerEar: '#ffc2dd',
        belly: '#ffedf5',
        smile: 'happy',
        accessory: `
          <circle cx="108" cy="55" r="4.5" fill="#ff66a3"/>
          <path d="M108 55 L95 45 Q92 57 108 55 Z" fill="#ff94c2"/>
          <path d="M108 55 L121 48 Q120 60 108 55 Z" fill="#ff94c2"/>
        `
      },
      boba: {
        fur: '#fff7ea',
        stroke: '#c97d5d',
        innerEar: '#ffcab0',
        belly: '#ffe8d6',
        smile: 'smug',
        accessory: `
          <ellipse cx="52" cy="70" rx="12" ry="9" fill="#d9936a" opacity="0.6"/>
          <ellipse cx="106" cy="118" rx="14" ry="11" fill="#705347" opacity="0.35"/>
          <rect x="52" y="74" width="24" height="14" rx="6" fill="#ff7cb5" stroke="#532d40" stroke-width="2"/>
          <rect x="84" y="74" width="24" height="14" rx="6" fill="#ff7cb5" stroke="#532d40" stroke-width="2"/>
          <line x1="76" y1="80" x2="84" y2="80" stroke="#532d40" stroke-width="2.4"/>
        `
      },
      peach: {
        fur: '#ffe6d4',
        stroke: '#d97b59',
        innerEar: '#ffb69b',
        belly: '#fff5ee',
        smile: 'happy',
        accessory: `
          <!-- Mini Cupcake in paws -->
          <path d="M68 127 L72 140 H88 L92 127 Z" fill="#ffb8d9" stroke="#c95b8b" stroke-width="1.8"/>
          <path d="M66 127 Q80 112 94 127 Z" fill="#fff7fb" stroke="#c95b8b" stroke-width="1.8"/>
          <circle cx="80" cy="116" r="3.2" fill="#ff5e99"/>
        `
      },
      luna: {
        fur: '#f3ebff',
        stroke: '#9b74cf',
        innerEar: '#e0c6ff',
        belly: '#ffffff',
        smile: 'happy',
        accessory: `
          <!-- Star Wand -->
          <line x1="122" y1="138" x2="132" y2="98" stroke="#e4a93c" stroke-width="3" stroke-linecap="round"/>
          <path d="M132 82 L135 90 L144 90 L137 95 L139 103 L132 98 L125 103 L127 95 L120 90 L129 90 Z" fill="#ffe27a" stroke="#d79628" stroke-width="1.6"/>
        `
      },
      biscuit: {
        fur: '#fff5e0',
        stroke: '#c98e54',
        innerEar: '#ffd2a6',
        belly: '#ffffff',
        smile: 'smile',
        accessory: `
          <!-- Mini Chef Hat -->
          <path d="M63 52 C56 42, 66 30, 80 34 C94 30, 104 42, 97 52 Z" fill="#ffffff" stroke="#c98e54" stroke-width="2.2"/>
          <rect x="65" y="49" width="30" height="9" rx="3" fill="#ffe6f1" stroke="#c98e54" stroke-width="2"/>
        `
      },
      pudding: {
        fur: '#ffe8f3',
        stroke: '#d65d94',
        innerEar: '#ffb6d8',
        belly: '#ffffff',
        smile: 'smug',
        accessory: `
          <!-- Tiny Gold Crown -->
          <path d="M66 53 L64 36 L74 44 L80 33 L86 44 L96 36 L94 53 Z" fill="#ffe27a" stroke="#d28d24" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="80" cy="46" r="2.6" fill="#ff66a3"/>
        `
      }
    };

    const c = configs[catId] || configs.mochi;

    return `
      <svg viewBox="0 0 160 154" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="80" cy="141" rx="46" ry="8" fill="#f3bfd8" opacity="0.5"/>
        <path class="svg-tail-wag" d="M110 124 Q134 118 134 98 Q134 86 124 92" fill="none" stroke="${c.stroke}" stroke-width="8" stroke-linecap="round"/>
        <path class="svg-tail-wag" d="M110 124 Q134 118 134 98 Q134 86 124 92" fill="none" stroke="${c.fur}" stroke-width="4" stroke-linecap="round"/>

        <ellipse cx="80" cy="115" rx="34" ry="26" fill="${c.fur}" stroke="${c.stroke}" stroke-width="2.8"/>
        <ellipse cx="80" cy="118" rx="20" ry="16" fill="${c.belly}"/>

        <path class="svg-ear-left" d="M49 70 L45 38 L71 57 Z" fill="${c.fur}" stroke="${c.stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <path class="svg-ear-left" d="M53 64 L51 46 L66 58 Z" fill="${c.innerEar}"/>
        <path class="svg-ear-right" d="M111 70 L115 38 L89 57 Z" fill="${c.fur}" stroke="${c.stroke}" stroke-width="2.8" stroke-linejoin="round"/>
        <path class="svg-ear-right" d="M107 64 L109 46 L94 58 Z" fill="${c.innerEar}"/>

        <ellipse cx="80" cy="83" rx="36" ry="29" fill="${c.fur}" stroke="${c.stroke}" stroke-width="2.8"/>
        ${kawaiiFace(80, 84, '#ff6fa5', c.smile)}
        ${c.accessory}
      </svg>
    `;
  }

  function giftBoxSVG() {
    return `
      <svg viewBox="0 0 260 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Large pastel pink surprise gift box">
        <defs>
          <linearGradient id="giftBodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffb6d8"/>
            <stop offset="100%" stop-color="#ff83bb"/>
          </linearGradient>
          <linearGradient id="giftLidGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffd5e8"/>
            <stop offset="100%" stop-color="#ff9ec9"/>
          </linearGradient>
        </defs>

        <ellipse cx="130" cy="216" rx="92" ry="13" fill="#eab6d0" opacity="0.55"/>

        <g class="gift-base">
          <rect x="46" y="102" width="168" height="110" rx="18" fill="url(#giftBodyGrad)" stroke="#d95792" stroke-width="3.2"/>
          <rect x="116" y="102" width="28" height="110" fill="#fff5fa" stroke="#e487b1" stroke-width="2.2"/>
          <circle cx="76" cy="136" r="6" fill="#ffe6f2" opacity="0.8"/>
          <circle cx="182" cy="178" r="7" fill="#ffe6f2" opacity="0.8"/>
          <circle cx="84" cy="182" r="4.5" fill="#fff3b0" opacity="0.9"/>
        </g>

        <g class="gift-lid">
          <rect x="34" y="72" width="192" height="36" rx="12" fill="url(#giftLidGrad)" stroke="#d95792" stroke-width="3.2"/>
          <rect x="116" y="72" width="28" height="36" fill="#fff5fa" stroke="#e487b1" stroke-width="2.2"/>
          <!-- Fluffy Ribbon Bow -->
          <path d="M130 72 C98 34, 62 56, 94 72 Z" fill="#ff66a6" stroke="#d95792" stroke-width="2.8"/>
          <path d="M130 72 C162 34, 198 56, 166 72 Z" fill="#ff66a6" stroke="#d95792" stroke-width="2.8"/>
          <circle cx="130" cy="70" r="10" fill="#ffe2f0" stroke="#d95792" stroke-width="2.8"/>
        </g>
      </svg>
    `;
  }

  function giftCatRevealSVG() {
    return `
      <svg viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Celebratory kitten popping out of a gift box holding a Best Friend Award">
        <ellipse cx="120" cy="212" rx="82" ry="12" fill="#eab6d0" opacity="0.5"/>
        <!-- Sparkles -->
        <path d="M38 42 L41 50 L49 53 L41 56 L38 64 L35 56 L27 53 L35 50 Z" fill="#ffe17d"/>
        <path d="M202 38 L204.5 44.5 L211 47 L204.5 49.5 L202 56 L199.5 49.5 L193 47 L199.5 44.5 Z" fill="#ff9cc8"/>

        <!-- Tissue Paper Puff -->
        <path d="M52 142 Q66 112 94 128 Q120 104 146 128 Q174 112 188 142 Z" fill="#fff7fc" stroke="#f0a8ca" stroke-width="2.4"/>

        <!-- Kitten -->
        <g class="svg-kitten-bob">
          <path class="svg-ear-left" d="M84 88 L80 50 L108 74 Z" fill="#ffffff" stroke="#d95d96" stroke-width="3" stroke-linejoin="round"/>
          <path class="svg-ear-left" d="M88 82 L86 60 L102 74 Z" fill="#ffb8d8"/>
          <path class="svg-ear-right" d="M156 88 L160 50 L132 74 Z" fill="#ffffff" stroke="#d95d96" stroke-width="3" stroke-linejoin="round"/>
          <path class="svg-ear-right" d="M152 82 L154 60 L138 74 Z" fill="#ffb8d8"/>
          <ellipse cx="120" cy="105" rx="43" ry="35" fill="#ffffff" stroke="#d95d96" stroke-width="3"/>
          ${kawaiiFace(120, 108, '#ff6fa5', 'happy')}
        </g>

        <!-- Open Gift Base -->
        <rect x="52" y="138" width="136" height="72" rx="14" fill="#ffa3cd" stroke="#d95792" stroke-width="3"/>
        <rect x="108" y="138" width="24" height="72" fill="#fff5fa" stroke="#e487b1" stroke-width="2"/>
        <!-- Friendship Award Tag -->
        <rect x="68" y="156" width="104" height="34" rx="17" fill="#ffffff" stroke="#ff7cb5" stroke-width="2.2"/>
        <text x="120" y="177" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11.5" font-weight="700" fill="#d63d7f">BEST FRIEND 🎀</text>
      </svg>
    `;
  }

  function birthdayCakeSVG(candleCount) {
    const count = candleCount || 5;
    const startX = 114;
    const spacing = 38;
    let candlesMarkup = '';

    for (let i = 0; i < count; i++) {
      const x = startX + i * spacing;
      const stripe = i % 2 === 0 ? '#ff8cc2' : '#c7a4ff';
      candlesMarkup += `
        <g
          class="cake-candle"
          data-candle-index="${i}"
          role="button"
          tabindex="0"
          aria-label="Birthday candle ${i + 1}, lit. Click to blow out."
          aria-pressed="false"
        >
          <!-- Invisible larger touch target -->
          <rect x="${x - 14}" y="22" width="28" height="72" fill="transparent"/>
          <rect x="${x - 5.5}" y="54" width="11" height="38" rx="4" fill="#fff8fc" stroke="#d96b9d" stroke-width="2"/>
          <path d="M${x - 5} 64 L${x + 5} 70 M${x - 5} 76 L${x + 5} 82" stroke="${stripe}" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="${x}" y1="48" x2="${x}" y2="54" stroke="#5d3247" stroke-width="2" stroke-linecap="round"/>
          <g class="candle-flame">
            <path d="M${x} 26 C${x + 8} 36, ${x + 7} 48, ${x} 48 C${x - 7} 48, ${x - 8} 36, ${x} 26 Z" fill="#ffb84d"/>
            <path d="M${x} 33 C${x + 4} 39, ${x + 3.5} 46, ${x} 46 C${x - 3.5} 46, ${x - 4} 39, ${x} 33 Z" fill="#fff3a1"/>
          </g>
          <g class="candle-smoke">
            <circle cx="${x - 2}" cy="40" r="4" fill="#d9c6d1"/>
            <circle cx="${x + 3}" cy="31" r="5.5" fill="#e6d6e0"/>
            <circle cx="${x}" cy="22" r="4" fill="#efe4eb"/>
          </g>
        </g>
      `;
    }

    return `
      <svg viewBox="0 0 380 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cute pink two-tier strawberry birthday cake with interactive candles">
        <!-- Plate -->
        <ellipse cx="190" cy="252" rx="148" ry="18" fill="#ffffff" stroke="#f0b6d1" stroke-width="3"/>
        <ellipse cx="190" cy="249" rx="124" ry="11" fill="#fff1f7"/>

        <!-- Bottom Cake Tier -->
        <rect x="68" y="162" width="244" height="84" rx="22" fill="#ffb5d7" stroke="#d85f96" stroke-width="3"/>
        <path d="M68 182 Q92 200 116 182 Q140 202 164 182 Q190 202 216 182 Q240 202 264 182 Q288 200 312 182 L312 166 Q312 162 308 162 L72 162 Q68 162 68 166 Z" fill="#fff9fc"/>

        <!-- Top Cake Tier -->
        <rect x="102" y="92" width="176" height="74" rx="20" fill="#ffd2e7" stroke="#d85f96" stroke-width="3"/>
        <path d="M102 112 Q122 128 142 112 Q166 130 190 112 Q214 130 238 112 Q258 128 278 112 L278 96 Q278 92 274 92 L106 92 Q102 92 102 96 Z" fill="#ffffff"/>

        <!-- Cute Kawaii Face on Bottom Tier -->
        <circle cx="166" cy="214" r="3.6" fill="#4f293b"/>
        <circle cx="214" cy="214" r="3.6" fill="#4f293b"/>
        <ellipse cx="155" cy="220" rx="5.5" ry="3.2" fill="#ff84b5" opacity="0.75"/>
        <ellipse cx="225" cy="220" rx="5.5" ry="3.2" fill="#ff84b5" opacity="0.75"/>
        <path d="M183 217 Q190 225 197 217" fill="none" stroke="#4f293b" stroke-width="2.4" stroke-linecap="round"/>

        <!-- Sprinkles -->
        <circle cx="132" cy="144" r="3.5" fill="#ff7cb5"/>
        <circle cx="168" cy="148" r="3.5" fill="#ffe074"/>
        <circle cx="212" cy="146" r="3.5" fill="#9de5ff"/>
        <circle cx="246" cy="143" r="3.5" fill="#c7a4ff"/>
        <circle cx="110" cy="216" r="4" fill="#fff3b0"/>
        <circle cx="270" cy="214" r="4" fill="#fff3b0"/>

        <!-- Candles -->
        ${candlesMarkup}
      </svg>
    `;
  }

  window.RithuIllustrations = {
    lockedSceneSVG: lockedSceneSVG,
    heroKittensSVG: heroKittensSVG,
    catAvatarSVG: catAvatarSVG,
    giftBoxSVG: giftBoxSVG,
    giftCatRevealSVG: giftCatRevealSVG,
    birthdayCakeSVG: birthdayCakeSVG
  };
})();
