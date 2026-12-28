/* ============================================================
   SayStep — mascot.js
   "Zizo": our own coral-red speech-bubble buddy, drawn as inline
   SVG so it stays sharp at any size, weighs nothing, and works
   offline. Three poses: hello (idle), celebrate (correct answer),
   gentle (try again, never scolding).

   Original artwork for SayStep. No external files, no images.
   ============================================================ */

const RED = '#F0446B';
const RED_DARK = '#D22B52';
const RED_LIGHT = '#FF6F8D';
const INK = '#3A2A2E';
const CHEEK = '#FF9EB5';

/* shared pieces -------------------------------------------------- */
function body(extraClass = '') {
  return `
  <g class="mz-body ${extraClass}">
    <ellipse cx="84" cy="158" rx="14" ry="8.5" fill="${RED_DARK}"/>
    <ellipse cx="118" cy="158" rx="14" ry="8.5" fill="${RED_DARK}"/>
    <path d="M66 130 C60 140 56 148 54 156 C68 154 78 146 86 136 Z" fill="${RED_DARK}" stroke="${RED_DARK}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
    <ellipse cx="100" cy="96" rx="62" ry="58" fill="${RED}"/>
    <ellipse cx="100" cy="84" rx="44" ry="30" fill="${RED_LIGHT}" opacity=".26"/>
  </g>`;
}

function eyesOpen(dx = 0, dy = 0) {
  return `
  <g class="mz-eyes">
    <ellipse cx="${78 + dx}" cy="${92 + dy}" rx="17" ry="19" fill="#fff"/>
    <ellipse cx="${122 + dx}" cy="${92 + dy}" rx="17" ry="19" fill="#fff"/>
    <circle cx="${81 + dx}" cy="${94 + dy}" r="9.5" fill="${INK}"/>
    <circle cx="${125 + dx}" cy="${94 + dy}" r="9.5" fill="${INK}"/>
    <circle cx="${85 + dx}" cy="${88 + dy}" r="3.4" fill="#fff"/>
    <circle cx="${129 + dx}" cy="${88 + dy}" r="3.4" fill="#fff"/>
  </g>`;
}

function eyesHappy() {
  return `
  <g class="mz-eyes" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round">
    <path d="M64 96 Q78 76 92 96"/>
    <path d="M108 96 Q122 76 136 96"/>
  </g>`;
}

function eyesSoft() {
  return `
  <g class="mz-eyes">
    <ellipse cx="78" cy="94" rx="16" ry="15" fill="#fff"/>
    <ellipse cx="122" cy="94" rx="16" ry="15" fill="#fff"/>
    <circle cx="78" cy="99" r="8.6" fill="${INK}"/>
    <circle cx="122" cy="99" r="8.6" fill="${INK}"/>
    <circle cx="81" cy="95" r="2.8" fill="#fff"/>
    <circle cx="125" cy="95" r="2.8" fill="#fff"/>
  </g>`;
}

function cheeks(opacity = 0.55) {
  return `<g fill="${CHEEK}" opacity="${opacity}">
    <ellipse cx="52" cy="116" rx="11" ry="7"/>
    <ellipse cx="148" cy="116" rx="11" ry="7"/>
  </g>`;
}

function arm(d, hand = null) {
  const h = hand ? `<circle cx="${hand[0]}" cy="${hand[1]}" r="8" fill="${RED}"/>` : '';
  return `<path d="${d}" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>${h}`;
}

/* poses ---------------------------------------------------------- */
const POSES = {
  /* idle / hello — one arm up waving */
  hello: `
    ${arm('M44 104 C34 96 28 86 30 74', [30, 72])}
    ${arm('M156 106 C166 116 168 128 162 138', [162, 140])}
    ${body()}
    ${eyesOpen()}
    ${cheeks()}
    <path d="M82 120 Q100 138 118 120" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <path d="M96 132 Q100 136 104 132" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".35"/>
  `,

  /* celebrate — both arms up, happy eyes, open smile, sparkles */
  celebrate: `
    ${arm('M46 96 C30 84 24 66 30 52', [30, 50])}
    ${arm('M154 96 C170 84 176 66 170 52', [170, 50])}
    ${body()}
    ${eyesHappy()}
    ${cheeks(0.7)}
    <path d="M78 112 Q100 142 122 112 Z" fill="#8C1436"/>
    <ellipse cx="100" cy="128" rx="11" ry="7" fill="#FF7A93"/>
    <g fill="#FFC24B">
      <path d="M34 38 l3.2 7.2 7.2 3.2 -7.2 3.2 -3.2 7.2 -3.2 -7.2 -7.2 -3.2 7.2 -3.2 z"/>
      <path d="M166 34 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4 z"/>
      <path d="M152 16 l1.9 4.3 4.3 1.9 -4.3 1.9 -1.9 4.3 -1.9 -4.3 -4.3 -1.9 4.3 -1.9 z"/>
    </g>
  `,

  /* gentle — try again: soft eyes, small smile, hand near cheek */
  gentle: `
    <g transform="rotate(-4 100 100)">
    ${arm('M56 118 C42 118 34 110 34 100', [36, 98])}
    ${arm('M158 112 C166 124 164 136 156 144', [156, 146])}
    ${body()}
    ${eyesSoft()}
    ${cheeks(0.8)}
    <path d="M88 124 Q100 132 112 124" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    </g>
  `,
};

/** Inline SVG markup for one pose. */
export function mascotSvg(pose = 'hello', { size = 140, className = '', label = '' } = {}) {
  const inner = POSES[pose] || POSES.hello;
  return `<svg class="mascot-svg ${className}" viewBox="0 0 200 200" width="${size}" height="${size}"
    ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

/** A positioned mascot node for the DOM. */
export function mascot(pose = 'hello', { size = 140, className = '', label = '' } = {}) {
  const wrap = document.createElement('div');
  wrap.className = `mascot mascot-${pose}${className ? ' ' + className : ''}`;
  wrap.innerHTML = mascotSvg(pose, { size, className, label });
  return wrap;
}

export const MASCOT_POSES = Object.keys(POSES);
