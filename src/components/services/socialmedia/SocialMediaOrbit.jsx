
import { memo, useEffect, useId, useMemo, useRef } from "react";

/* ================================
   SOCIAL MEDIA LOGOS
================================ */

const FacebookLogo = (props) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
    <path
      fill="#3B5998"
      d="M25.638 48H2.65A2.65 2.65 0 0 1 0 45.35V2.65A2.65 2.65 0 0 1 2.65 0h42.7A2.65 2.65 0 0 1 48 2.65v42.7A2.65 2.65 0 0 1 45.35 48H33.119V29.412h6.24l.934-7.244h-7.174v-4.625c0-2.098.583-3.527 3.59-3.527l3.836-.002V7.535c-.663-.088-2.94-.285-5.59-.285-5.53 0-9.317 3.376-9.317 9.575v5.343h-6.255v7.244h6.255V48z"
    />
  </svg>
);

const LinkedInLogo = (props) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
    <rect width="48" height="48" rx="4" fill="#0A77B5" />
    <rect x="8.5" y="18.5" width="6.4" height="21" fill="#fff" />
    <circle cx="11.7" cy="11.6" r="3.8" fill="#fff" />
    <path
      fill="#fff"
      d="M19.6 18.5h6.1v2.9c.9-1.7 3.1-3.4 6.4-3.4 6.5 0 7.7 4.3 7.7 9.9v11.6h-6.4V29.2c0-2.4 0-5.4-3.3-5.4s-3.8 2.6-3.8 5.2v10.5h-6.7z"
    />
  </svg>
);

const TwitterLogo = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      fill="#55ACEE"
      d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 24 4.59z"
    />
  </svg>
);

const YouTubeLogo = (props) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
    <rect x="2" y="9" width="44" height="30" rx="9" fill="#E8281A" />
    <path fill="#fff" d="M19.5 16.8v14.4L32 24z" />
  </svg>
);

const PinterestLogo = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      fill="#A8101F"
      d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"
    />
  </svg>
);

const SkypeLogo = (props) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
    <path
      fill="#00AFF0"
      d="M24.4 3.5c-11.3 0-20.4 9.1-20.4 20.4 0 1.6.2 3.2.6 4.7-.3 1.4-.4 2.8-.4 4.2 0 6.1 4.9 11 11 11 1.4 0 2.8-.2 4.1-.7 1.5.4 3.1.6 4.7.6 11.3 0 20.4-9.1 20.4-20.4S35.7 3.5 24.4 3.5z"
    />
    <path
      fill="none"
      stroke="#fff"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M32.2 17.6c-.9-3-3.9-4.8-8-4.8-4.2 0-7.3 1.9-7.3 5 0 2.7 2.1 3.8 5.5 4.7l3.8.9c3.2.8 5 1.8 5 4.1 0 2.9-3.3 4.7-7.3 4.7-4.4 0-7-1.9-8-4.9"
    />
  </svg>
);

const InstagramLogo = (props) => {
  const id = `smo-ig-${useId().replace(/:/g, "")}`;

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <defs>
        <linearGradient
          id={id}
          x1="4"
          y1="44"
          x2="44"
          y2="4"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FEC053" />
          <stop offset="0.28" stopColor="#F2203E" />
          <stop offset="0.62" stopColor="#B729A8" />
          <stop offset="1" stopColor="#5342D6" />
        </linearGradient>
      </defs>

      <rect
        x="5"
        y="5"
        width="38"
        height="38"
        rx="11"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="4"
      />

      <circle
        cx="24"
        cy="24"
        r="8.6"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="4"
      />

      <circle cx="35.3" cy="12.7" r="2.5" fill={`url(#${id})`} />
    </svg>
  );
};

/* ================================
   ICON DATA
================================ */

const ICONS = [
  {
    id: "linkedin-a",
    name: "LinkedIn",
    Logo: LinkedInLogo,
    x: -0.4,
    y: -0.61,
    href: "https://www.linkedin.com/",
  },
  {
    id: "facebook-a",
    name: "Facebook",
    Logo: FacebookLogo,
    x: 0.05,
    y: -0.74,
    href: "https://www.facebook.com/",
  },
  {
    id: "twitter",
    name: "Twitter",
    Logo: TwitterLogo,
    x: 0.5,
    y: -0.55,
    href: "https://twitter.com/",
  },
  {
    id: "youtube",
    name: "YouTube",
    Logo: YouTubeLogo,
    x: -0.42,
    y: -0.05,
    href: "https://www.youtube.com/",
  },
  {
    id: "pinterest",
    name: "Pinterest",
    Logo: PinterestLogo,
    x: 0.17,
    y: -0.08,
    href: "https://www.pinterest.com/",
  },
  {
    id: "linkedin-b",
    name: "LinkedIn",
    Logo: LinkedInLogo,
    x: 0.62,
    y: 0.08,
    href: "https://www.linkedin.com/",
  },
  {
    id: "skype",
    name: "Skype",
    tip: "Coming Soon",
    Logo: SkypeLogo,
    x: -0.58,
    y: 0.34,
    href: null,
  },
  {
    id: "instagram",
    name: "Instagram",
    Logo: InstagramLogo,
    x: -0.18,
    y: 0.56,
    href: "https://www.instagram.com/",
  },
  {
    id: "facebook-b",
    name: "Facebook",
    Logo: FacebookLogo,
    x: 0.15,
    y: 0.71,
    href: "https://www.facebook.com/",
  },
];

/* ================================
   PARTICLE CONFIGURATION
================================ */

const TAU = Math.PI * 2;
const OVERSCAN = 1.12;
const ORBIT_SPEED = 0.03;

const PALETTE = [
  ["#ff2b2b", 12],
  ["#f45a5a", 6],
  ["#ff8a00", 10],
  ["#ffc400", 10],
  ["#00e676", 8],
  ["#27ae60", 4],
  ["#1de2b0", 7],
  ["#1e8bf0", 9],
  ["#2f6df5", 4],
  ["#27b4f0", 4],
  ["#ee22cf", 4],
  ["#a41fe6", 4],
  ["#ffffff", 3],
  ["#e4e4e4", 1.5],
];

const PALETTE_TOTAL = PALETTE.reduce((s, [, w]) => s + w, 0);

const hexToRgb = (h) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const mix = (c, t, a) =>
  c.map((v, i) => Math.round(v + (t[i] - v) * a));

const rgb = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;

const WHITE = [255, 255, 255];
const BLACK = [0, 0, 0];

function mulberry32(seed) {
  let a = seed >>> 0;

  return () => {
    let t;

    a = (a + 0x6d2b79f5) | 0;
    t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildParticles(count, seed = 20261209) {
  const rnd = mulberry32(seed);

  const pickColor = () => {
    let n = rnd() * PALETTE_TOTAL;

    for (const [hex, w] of PALETTE) {
      if ((n -= w) <= 0) return hex;
    }

    return PALETTE[0][0];
  };

  return Array.from({ length: count }, () => {
    const s = rnd();

    const r =
      s < 0.38
        ? 0.011 + rnd() * 0.014
        : s < 0.82
        ? 0.028 + rnd() * 0.018
        : 0.048 + rnd() * 0.016;

    const amp = 0.05 + rnd() * 0.11;
    const ratio = 0.9 + rnd() * 0.2;
    const dir = rnd() < 0.5 ? -1 : 1;
    const w = (0.35 + rnd() * 0.5) * dir;
    const maxA = Math.max(0.05, 1 - amp * 1.1 - r);
    const a = (0.04 + 0.96 * Math.pow(rnd(), 0.42)) * maxA;
    const hex = pickColor();

    return {
      r,
      amp,
      ratio,
      w,
      a,
      phi: rnd() * TAU,
      p1: rnd() * TAU,
      p2: rnd() * TAU,
      hex,
      base: hexToRgb(hex),
      sparkle: rnd() < 0.18,
      sw: 0.8 + rnd() * 1.6,
      sp: rnd() * TAU,
    };
  });
}

/* ================================
   PARTICLE SPRITE
================================ */

function makeSprite(p, unit, dpr) {
  const r = p.r * unit;
  const pad = Math.ceil(r * 0.7 + 2);
  const size = Math.ceil((r + pad) * 2 * dpr);

  const c = document.createElement("canvas");
  c.width = c.height = size;

  const g = c.getContext("2d");
  const m = size / 2;
  const R = r * dpr;

  const [br, bg, bb] = p.base;

  g.shadowColor = `rgba(${br},${bg},${bb},0.6)`;
  g.shadowBlur = R * 0.8;
  g.fillStyle = rgb(p.base);

  g.beginPath();
  g.arc(m, m, R, 0, TAU);
  g.fill();

  g.shadowBlur = 0;
  g.shadowColor = "transparent";

  const body = g.createRadialGradient(
    m - R * 0.35,
    m - R * 0.4,
    R * 0.05,
    m,
    m,
    R
  );

  body.addColorStop(0, rgb(mix(p.base, WHITE, 0.65)));
  body.addColorStop(0.35, rgb(mix(p.base, WHITE, 0.12)));
  body.addColorStop(0.75, rgb(p.base));
  body.addColorStop(1, rgb(mix(p.base, BLACK, 0.5)));

  g.fillStyle = body;
  g.beginPath();
  g.arc(m, m, R, 0, TAU);
  g.fill();

  g.save();
  g.beginPath();
  g.arc(m, m, R, 0, TAU);
  g.clip();

  const rim = g.createRadialGradient(
    m + R * 0.5,
    m + R * 0.55,
    R * 0.05,
    m + R * 0.5,
    m + R * 0.55,
    R * 0.75
  );

  rim.addColorStop(0, "rgba(255,255,255,0.22)");
  rim.addColorStop(1, "rgba(255,255,255,0)");

  g.fillStyle = rim;
  g.fillRect(0, 0, size, size);
  g.restore();

  const hx = m - R * 0.38;
  const hy = m - R * 0.42;

  const spec = g.createRadialGradient(hx, hy, 0, hx, hy, R * 0.34);

  spec.addColorStop(0, "rgba(255,255,255,0.95)");
  spec.addColorStop(1, "rgba(255,255,255,0)");

  g.fillStyle = spec;
  g.beginPath();
  g.arc(hx, hy, R * 0.34, 0, TAU);
  g.fill();

  return { canvas: c, half: size / 2 / dpr };
}

/* ================================
   COMPONENT CSS
================================ */

const CSS = `
.smo-root {
  position: relative;
  min-width: 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
  overflow: hidden;
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.smo-root--full {
  min-height: 100vh;
  min-height: 100svh;
}

.smo-root--fit {
  height: 100%;
  min-height: 0;
}

.smo-stage {
  position: relative;
  aspect-ratio: 1 / 1;
  /* Keep the entire canvas, including its glow, inside the hero column. */
  max-width: calc(100% / ${OVERSCAN});
  width: min(82vw, 82vh, 640px);
  width: min(82vw, 82svh, 640px);
  flex: none;
}

.smo-canvas {
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${OVERSCAN * 100}%;
  height: ${OVERSCAN * 100}%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  display: block;
}

.smo-icon {
  position: absolute;
  width: 13.4%;
  aspect-ratio: 1 / 1;
  transform: translate(-50%, -50%);
  display: block;
  z-index: 2;
  text-decoration: none;
  color: inherit;
  outline: none;
}

.smo-icon:hover,
.smo-icon:focus-visible {
  z-index: 6;
}

.smo-tile {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 14%;
  background: #fff;
  border-radius: 22%;
  box-shadow: 0 0 12px rgba(255,255,255,.16), 0 3px 10px rgba(0,0,0,.5);
  transition: transform .28s cubic-bezier(.2,.8,.2,1), box-shadow .28s ease;
}

.smo-logo {
  display: block;
  width: 100%;
  height: 100%;
}

.smo-icon:hover .smo-tile,
.smo-icon:focus-visible .smo-tile {
  transform: scale(1.16);
  box-shadow: 0 0 24px rgba(255,255,255,.45), 0 6px 16px rgba(0,0,0,.55);
}

.smo-icon[href] {
  cursor: pointer;
}

.smo-tip {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 8px);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px 5px 9px;
  border-radius: 999px;
  background: rgba(44,44,44,.78);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.08);
  color: #fff;
  font: 500 clamp(10px,1.9vmin,13px)/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  white-space: nowrap;
  opacity: 0;
  transform: translate(-50%,6px);
  pointer-events: none;
  transition: opacity .2s ease, transform .2s ease;
  z-index: 7;
}

.smo-tip svg {
  width: 1.05em;
  height: 1.05em;
  flex: none;
  opacity: .85;
}

.smo-icon:hover .smo-tip,
.smo-icon:focus-visible .smo-tip {
  opacity: 1;
  transform: translate(-50%,0);
}

@media (min-width: 1101px) {
  /* Size the hero row to the orbit and its glow instead of a full viewport. */
  .social-media-animation .smo-root--full {
    min-height: 0;
  }

  .social-media-animation .smo-root--full .smo-stage {
    margin-block: calc((${OVERSCAN} - 1) * 50%);
  }
}

/* MOBILE SIZE */
@media(max-width:600px) {
  /* REMOVE EXTRA TOP AND BOTTOM SPACE */
  .smo-root--full {
    min-height: 0;
    height: auto;
    padding: 0;
    align-items: flex-start;
  }

  .smo-root--fit {
    height: auto;
    min-height: 0;
  }

  .smo-stage {
    width: min(78vw, 82vh, 340px);
    width: min(78vw, 82svh, 340px);
    margin: calc((${OVERSCAN} - 1) * 50%) auto;
  }
}

@media(prefers-reduced-motion:reduce) {
  .smo-tile {
    transition: none;
  }
}
`;

/* ================================
   TOOLTIP ICON
================================ */

const LinkGlyph = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

/* ================================
   ICON TILE
================================ */

const IconTile = memo(function IconTile({ item }) {
  const { Logo, name, tip, href, x, y } = item;

  const style = {
    left: `${50 + x * 50}%`,
    top: `${50 + y * 50}%`,
  };

  const body = (
    <>
      <span className="smo-tile">
        <Logo className="smo-logo" />
      </span>

      <span className="smo-tip" role="tooltip">
        <LinkGlyph />
        {tip || name}
      </span>
    </>
  );

  return href ? (
    <a
      className="smo-icon"
      style={style}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
    >
      {body}
    </a>
  ) : (
    <div
      className="smo-icon"
      style={style}
      tabIndex={0}
      role="img"
      aria-label={`${name} (${(tip || "").toLowerCase()})`}
    >
      {body}
    </div>
  );
});

/* ================================
   MAIN COMPONENT
================================ */

export default function SocialMediaOrbit({
  glossy = false,
  particleCount = 170,
  speed = 1,
  fullScreen = true,
  className = "",
}) {
  const canvasRef = useRef(null);

  const particles = useMemo(
    () => buildParticles(particleCount),
    [particleCount]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rate = speed * (reduceMotion ? 0.3 : 1);

    let raf = 0;
    let last = 0;
    let t = 0;
    let dpr = 1;
    let cssW = 0;
    let cssH = 0;
    let unit = 1;
    let sprites = null;
    let visible = true;

    const stage = canvas.parentElement;
    const offsets = particles.map(() => ({ x: 0, y: 0 }));
    let pointer = null;

    let releaseTimer;

    const updatePosition = (event) => {
      clearTimeout(releaseTimer);
      const rect = stage.getBoundingClientRect();
      pointer = {
        x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
      };
    };

    const clearPointer = () => {
      clearTimeout(releaseTimer);
      pointer = null;
    };

    const trackPointer = (event) => {
      if (event.pointerType !== "touch") updatePosition(event);
    };

    const leavePointer = (event) => {
      if (event.pointerType !== "touch") clearPointer();
    };

    // Passive touch events keep following the finger during native scrolling.
    const trackTouch = (event) => {
      if (event.targetTouches.length) {
        updatePosition(event.targetTouches[0]);
      } else {
        // Let a quick tap move the balls before they ease back.
        releaseTimer = setTimeout(clearPointer, 140);
      }
    };

    stage.addEventListener("touchstart", trackTouch, { passive: true });
    stage.addEventListener("touchmove", trackTouch, { passive: true });
    stage.addEventListener("touchend", trackTouch, { passive: true });
    stage.addEventListener("touchcancel", clearPointer, { passive: true });

    stage.addEventListener("pointermove", trackPointer);
    stage.addEventListener("pointerleave", leavePointer);
    stage.addEventListener("pointercancel", leavePointer);
    window.addEventListener("blur", clearPointer);

    const resize = () => {
      cssW = canvas.clientWidth;
      cssH = canvas.clientHeight;

      if (!cssW || !cssH) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      unit = cssW / OVERSCAN / 2;

      sprites = glossy
        ? particles.map((p) => makeSprite(p, unit, dpr))
        : null;

      draw();
    };

    const draw = (dt = 0) => {
      ctx.clearRect(0, 0, cssW, cssH);

      const cx = cssW / 2;
      const cy = cssH / 2;
      const spin = -ORBIT_SPEED * t;
      const ease = 1 - Math.exp(-dt * (pointer ? 18 : 7));

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const ang = p.phi + spin;

        const orbitX = Math.cos(ang) * p.a + Math.cos(p.w * t + p.p1) * p.amp;
        const orbitY = Math.sin(ang) * p.a +
          Math.sin(p.w * p.ratio * t + p.p2) * p.amp * p.ratio;

        // Keep the orbit intact and ease only the cursor displacement.
        const offset = offsets[i];
        let targetX = 0;
        let targetY = 0;
        if (pointer) {
          const dx = orbitX - pointer.x;
          const dy = orbitY - pointer.y;
          const distance = Math.hypot(dx, dy);
          const reach = 0.29 + p.r;
          if (distance < reach) {
            const push = (reach - distance) * (reduceMotion ? 0.35 : 0.9);
            targetX = push * (distance ? dx / distance : Math.cos(ang));
            targetY = push * (distance ? dy / distance : Math.sin(ang));
          }
        }

        offset.x += (targetX - offset.x) * ease;
        offset.y += (targetY - offset.y) * ease;
        const px = orbitX + offset.x;
        const py = orbitY + offset.y;
        const limit = 1 - p.r;
        const scale = limit / Math.max(limit, Math.hypot(px, py));
        const x = cx + px * scale * unit;
        const y = cy + py * scale * unit;
        const r = p.r * unit;

        if (sprites) {
          const s = sprites[i];

          ctx.drawImage(
            s.canvas,
            x - s.half,
            y - s.half,
            s.half * 2,
            s.half * 2
          );

          if (p.sparkle) {
            const k = Math.max(0, Math.sin(t * p.sw + p.sp));
            const a = k * k * k * k * k * k;

            if (a > 0.03) {
              const hx = x - r * 0.38;
              const hy = y - r * 0.42;
              const L = r * (0.5 + 0.5 * a);

              ctx.globalAlpha = a;
              ctx.strokeStyle = "#fff";
              ctx.lineWidth = Math.max(1, r * 0.08);
              ctx.lineCap = "round";

              ctx.beginPath();
              ctx.moveTo(hx - L, hy);
              ctx.lineTo(hx + L, hy);
              ctx.moveTo(hx, hy - L);
              ctx.lineTo(hx, hy + L);
              ctx.stroke();

              ctx.globalAlpha = 1;
            }
          }
        } else {
          ctx.fillStyle = p.hex;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, TAU);
          ctx.fill();
        }
      }
    };

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);

      last = now;
      t += dt * rate;

      draw(dt);

      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf || !visible || document.hidden) return;

      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? start() : stop();
    });

    io.observe(canvas);

    const onVisibility = () =>
      document.hidden ? stop() : start();

    document.addEventListener("visibilitychange", onVisibility);

    resize();
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      clearTimeout(releaseTimer);
      stage.removeEventListener("touchstart", trackTouch);
      stage.removeEventListener("touchmove", trackTouch);
      stage.removeEventListener("touchend", trackTouch);
      stage.removeEventListener("touchcancel", clearPointer);
      stage.removeEventListener("pointermove", trackPointer);
      stage.removeEventListener("pointerleave", leavePointer);
      stage.removeEventListener("pointercancel", leavePointer);
      window.removeEventListener("blur", clearPointer);

      document.removeEventListener(
        "visibilitychange",
        onVisibility
      );
    };
  }, [particles, glossy, speed]);

  return (
    <div
      className={`smo-root ${
        fullScreen ? "smo-root--full" : "smo-root--fit"
      } ${className}`.trim()}
    >
      <style>{CSS}</style>

      <div className="smo-stage">
        <canvas
          ref={canvasRef}
          className="smo-canvas"
          aria-hidden="true"
        />

        {ICONS.map((item) => (
          <IconTile key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
