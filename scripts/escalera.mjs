// Original Spanish-suited cards. Keep the corner indices independent of system fonts.
const ink = "#161d26";
const red = "#d92e1d";
const gold = "#ffc122";
const light = "#ffe16a";
const blue = "#165599";
const ranks = [
  "M-7 11V9L-3 8V-6L-7 -5V-8L1 -12H3V8L7 9V11Z",
  "M-8 -5C-7 -14 8 -14 8 -6C8 -1 3 2 -4 6H5L7 3H9L8 11H-8V8C-5 4 2 -1 2 -6C2 -10 -3 -11 -4 -7C-1 -3 -7 -1 -8 -5Z",
  "M-8 -6Q-6 -12 1 -12C9 -12 10 -4 3 -1C13 0 9 12 -1 12C-8 12 -11 5 -6 5C-2 5 -5 10 -1 10C4 10 5 0 -3 1V-2C6 -3 2 -15 -6 -5Z",
  "M1 -12H6V2H9V5H6V8L9 9V11H-3V9L1 8V5H-9V2ZM1 -6L-5 2H1Z",
  "M-6 -11H5L8 -12L7 -7H-4L-5 -3C11 -8 13 12 0 12C-8 12 -11 5 -6 5C-2 5 -4 10 0 10C5 10 5 -3 -5 0L-7 -1Z",
  "M6 -12V-10Q-2 -8 -3 -2C11 -9 13 12 0 12C-13 12 -11 -11 6 -12ZM0 0C-4 0 -4 10 0 10C4 10 4 0 0 0Z",
  "M-8 -12H-6L-5 -11H9V-9C3 0 3 3 2 9C1 14 -5 13 -4 8Q-3 3 5 -6H-5L-7 -3H-9Z",
];

// A profile in relief on the larger coins, and a small two-colour crest on the rest.
const portrait = `<g id="profile">
  <circle r="30" fill="${gold}" stroke="${ink}" stroke-width="2.6"/>
  <circle r="26" fill="none" stroke="#923c15" stroke-width="3" stroke-dasharray="2 3.1"/>
  <circle r="22.5" fill="${light}" stroke="${ink}" stroke-width="1.5"/>
  <path fill="${gold}" stroke="#682d13" stroke-width="1.7" stroke-linejoin="round"
    d="M-14 14Q-4 9 -7 4L-12 3L-11 0L-15 -1L-10 -7Q-9 -17 3 -16C17 -16 17 -2 9 4L8 9L15 14Q1 24 -14 14Z"/>
  <path fill="#9d490f" d="M-11 -7C-8 -21 19 -21 14 -2L8 7L5 2Q7 -4 3 -2L0 0L-2 -7Z"/>
  <path d="M-7 -10Q-2 -14 7 -13M-3 -8Q5 -12 11 -9M3 -6Q9 -8 11 -5M8 -2L10 -3" fill="none" stroke="${light}" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M-10 -5L-5 -4L-9 -2M-11 1H-8L-11 2M-7 5L0 3L-6 7" fill="${ink}"/>
</g>`;

// The ace has a ribboned profile flanked by standards and laurel branches.
const ace = `<g id="bust">
  <use xlink:href="#profile"/>
  <g stroke="${ink}" stroke-width="1.25" fill="${red}" stroke-linejoin="round">
    <path d="M-2 -15Q10 -12 7 3L4 5Q6 -8 -5 -14Z"/>
    <path d="M-15 14L7 7L16 13Q3 25 -15 14Z"/>
    <path d="M-8 15L10 11M-4 17L13 13" fill="none" stroke="#81220e"/>
  </g>
</g>
<g id="standard" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
  <path d="M14 37L43 92L16 100Z" fill="#57abe1"/>
  <path d="M15 66L41 95L16 113Z" fill="${red}"/>
  <path d="M15 35L18 112" fill="none" stroke="${ink}" stroke-width="3"/>
  <path d="M12 37L15 30L19 37L15 42Z" fill="${gold}"/>
  <path d="M45 115Q16 113 12 86Q20 88 23 95Q22 88 28 86Q28 99 35 103Q35 99 40 97Z" fill="#70aa30"/>
  <path d="M17 93Q25 105 45 115" fill="none"/>
</g>
<g id="ace">
  <use xlink:href="#standard"/>
  <use xlink:href="#standard" transform="translate(102 0) scale(-1 1)"/>
  <use xlink:href="#bust" transform="translate(49 71) scale(1.05)"/>
  <g fill="${red}" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round">
    <path d="M29 22Q60 8 89 21L83 34Q56 24 31 36Z"/>
    <path d="M12 112H90V132H12Z" fill="${gold}"/>
    <path d="M17 115H85V129H17Z"/>
    <path d="M21 133L40 133L31 141L18 141Z" fill="${blue}"/>
    <path d="M41 133L63 133L51 145Z" fill="${gold}"/>
  </g>
  <path d="M35 28Q57 17 81 26M23 122H78" fill="none" stroke="#fff1ba" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/>
</g>`;

const rosette = `<g id="oro">
  <circle r="15" fill="${gold}" stroke="${ink}" stroke-width="1.9"/>
  <circle r="11.8" fill="${red}" stroke="#772e0e" stroke-width="1"/>
  <circle r="10.6" fill="none" stroke="${light}" stroke-width="3.3" stroke-dasharray="0.6 6.06" stroke-linecap="round"/>
  <circle r="7.5" fill="${light}" stroke="${ink}" stroke-width="1.1"/>
  <path d="M-5 -4Q0 -6 5 -4V0Q5 4 0 6Q-5 4 -5 0Z" fill="${red}"/>
  <path d="M-5 -4H0V0H5Q5 4 0 6V0H-5Z" fill="${blue}"/>
</g>`;

const scroll = `<g id="scroll" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round">
  <path d="M0 0C4 -15 20 -18 13 -9C25 -17 27 -6 13 -4L0 2Z" fill="${blue}"/>
  <path d="M0 0C-4 -15 -20 -18 -13 -9C-25 -17 -27 -6 -13 -4L0 2Z" fill="#14834a"/>
  <path d="M0 3Q-12 -8 0 -17Q12 -8 0 3Z" fill="${red}"/>
  <path d="M-32 4Q0 -10 32 4L29 10Q0 0 -29 10Z" fill="${gold}"/>
</g>`;

const stamp = (id, x, y, scale = 1, angle = 0) =>
  `<use xlink:href="#${id}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"/>`;
const pair = (y, scale = 1) =>
  stamp("oro", 33, y, scale) + stamp("oro", 69, y, scale);
const faces = [
  stamp("ace", 0, 0),
  stamp("profile", 51, 49, 0.86) + stamp("profile", 51, 113, 0.86, 180),
  stamp("profile", 40, 46, 0.6) +
    stamp("profile", 62, 81, 0.6, 180) +
    stamp("profile", 40, 116, 0.6),
  pair(48, 1.03) + stamp("scroll", 51, 84, 0.82) + pair(114, 1.03),
  pair(47) + stamp("profile", 51, 81, 0.64) + pair(115),
  pair(47, 0.95) + pair(81) + pair(115, 0.95),
  pair(41, 0.8) + stamp("oro", 51, 61, 0.8) + pair(81, 0.8) + pair(121, 0.8),
];

const hand = ranks
  .map((path, i) => {
    const number = `<path d="${path}" fill="${ink}" fill-rule="evenodd"/>`;
    return `<g transform="rotate(${(i - 3) * 12} 250 468) translate(${i === 0 ? 181 : 199} 153)">
    <rect y="3" width="102" height="162" rx="10" fill="${ink}" stroke="${ink}" stroke-width="3.6"/>
    <rect width="102" height="162" rx="10" fill="#fffdf3" stroke="${ink}" stroke-width="3.6"/>
    <rect x="7" y="7" width="88" height="148" rx="2" fill="none" stroke="${ink}" stroke-width="1.65"/>
    <g transform="translate(18.5 20.5) scale(.9)">${number}</g>
    <g transform="translate(83.5 141.5) rotate(180) scale(.9)">${number}</g>
    ${faces[i]}
  </g>`;
  })
  .join("");

export default `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="500" height="400" viewBox="0 0 500 400">
  <defs>${portrait}${ace}${rosette}${scroll}</defs><g transform="translate(7 10)">${hand}</g>
</svg>`;

// Larger indices and plain gold pips survive downscaling better on the launcher.
const iconCoin = `<g id="coin">
  <circle r="14" fill="${gold}" stroke="${ink}" stroke-width="2.6"/>
  <circle r="9" fill="${red}"/>
  <path d="M0 -8Q1 -1 8 0Q1 1 0 8Q-1 1 -8 0Q-1 -1 0 -8" fill="${light}"/>
</g>`;
const iconPair = (y, scale = 1) =>
  stamp("coin", 26, y, scale) + stamp("coin", 76, y, scale);
const iconFaces = [
  stamp("bust", 39, 86, 0.96) +
    `<path d="M11 128L18 121H60V137H18Z" stroke="${ink}" stroke-width="3" fill="${gold}"/>
     <path d="M19 129H60" stroke="${red}" stroke-width="9"/>`,
  stamp("coin", 35, 75, 1.42) + stamp("coin", 35, 124, 1.42),
  stamp("coin", 27, 71, 1.17) +
    stamp("coin", 61, 100, 1.17) +
    stamp("coin", 27, 129, 1.17),
  iconPair(75, 1.25) + iconPair(124, 1.25),
  iconPair(71, 1.08) + stamp("coin", 51, 100, 1.08) + iconPair(129, 1.08),
  iconPair(67) + iconPair(103) + iconPair(139),
  iconPair(67, 0.93) +
    stamp("coin", 51, 85, 0.93) +
    iconPair(103, 0.93) +
    iconPair(139, 0.93),
];
const iconHand = ranks
  .map((path, i) => {
    return `<g transform="rotate(${(i - 3) * 12} 250 468) translate(199 153)">
    <rect y="4" width="102" height="162" rx="12" fill="${ink}" stroke="${ink}" stroke-width="6"/>
    <rect width="102" height="162" rx="12" fill="#fff9e9" stroke="${ink}" stroke-width="6"/>
    <path transform="translate(29 28) scale(1.55)" d="${path}" fill="${ink}" fill-rule="evenodd"/>
    ${iconFaces[i]}
  </g>`;
  })
  .join("");

export const iconCards = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="500" height="232" viewBox="0 148 500 232">
  <defs>${portrait}${ace}${iconCoin}</defs>${iconHand}
</svg>`;
