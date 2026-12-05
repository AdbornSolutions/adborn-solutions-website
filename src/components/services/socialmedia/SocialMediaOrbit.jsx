
import { useEffect, useState } from "react";

const socialIcons = [
  { name: "linkedin", position: "linkedin-top", color: "#0878b9" },
  { name: "facebook", position: "facebook-top", color: "#4267a9" },
  { name: "twitter", position: "twitter", color: "#65a9e8" },
  { name: "youtube", position: "youtube", color: "#f00000" },
  { name: "pinterest", position: "pinterest", color: "#bd081c" },
  { name: "linkedin", position: "linkedin-right", color: "#0878b9" },
  { name: "skype", position: "skype", color: "#00aff0" },
  { name: "instagram", position: "instagram", color: "#d34b83" },
  { name: "facebook", position: "facebook-bottom", color: "#4267a9" },
];

const particles = [
  [10, 35, 12, "#ffb900"],
  [18, 17, 18, "#00c853"],
  [25, 8, 8, "#ec407a"],
  [31, 13, 14, "#ff5722"],
  [39, 5, 10, "#2196f3"],
  [47, 8, 20, "#ff9800"],
  [55, 5, 13, "#e91e63"],
  [65, 10, 17, "#00c853"],
  [74, 6, 11, "#ff5722"],
  [85, 20, 9, "#ffb300"],
  [92, 38, 14, "#e91e63"],
  [95, 54, 18, "#ff9800"],
  [86, 70, 11, "#00c853"],
  [76, 85, 9, "#ff5722"],
  [65, 94, 14, "#2196f3"],
  [53, 91, 18, "#e91e63"],
  [42, 96, 10, "#ff9800"],
  [30, 88, 19, "#9c27b0"],
  [18, 75, 13, "#2196f3"],
  [7, 61, 20, "#ff5722"],
  [4, 48, 10, "#00bcd4"],
  [14, 44, 8, "#e91e63"],
  [24, 30, 13, "#ffeb3b"],
  [35, 24, 18, "#00bcd4"],
  [44, 31, 12, "#ff5722"],
  [57, 27, 17, "#e91e63"],
  [68, 34, 11, "#ffb300"],
  [78, 44, 20, "#00c853"],
  [84, 55, 12, "#2196f3"],
  [72, 63, 16, "#ff5722"],
  [60, 72, 12, "#e91e63"],
  [48, 79, 18, "#ff9800"],
  [36, 70, 11, "#00c853"],
  [26, 59, 16, "#2196f3"],
  [17, 51, 12, "#ffeb3b"],
  [31, 42, 9, "#9c27b0"],
  [43, 48, 17, "#00bcd4"],
  [55, 55, 11, "#ff5722"],
  [65, 45, 15, "#e91e63"],
  [75, 76, 9, "#ffb300"],
  [12, 25, 8, "#f44336"],
  [22, 91, 10, "#e91e63"],
  [39, 86, 13, "#00bcd4"],
  [90, 31, 8, "#2196f3"],
  [7, 72, 11, "#ff9800"],
  [51, 17, 9, "#ffeb3b"],
  [61, 19, 13, "#00c853"],
  [80, 28, 10, "#f44336"],
  [33, 55, 8, "#ff9800"],
  [47, 64, 10, "#9c27b0"],
];

function SocialLogo({ name, color }) {
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 40 40">
        <rect width="40" height="40" rx="4" fill={color} />
        <path
          fill="#fff"
          d="M8 15h5v17H8zm2.5-7a3 3 0 1 1 0 6 3 3 0 0 1 0-6M17 15h5v2.3c1-1.7 2.6-2.8 5.1-2.8 5.2 0 6.2 3.4 6.2 7.8V32h-5.2v-8.6c0-2.1-.1-4.8-3-4.8s-3.4 2.3-3.4 4.6V32H17z"
        />
      </svg>
    );
  }

  if (name === "facebook") {
    return (
      <svg viewBox="0 0 40 40">
        <rect width="40" height="40" rx="4" fill={color} />
        <path
          fill="#fff"
          d="M23 35V22h4.4l.7-5H23v-3.2c0-1.5.5-2.5 2.6-2.5h2.7V6.8c-.5-.1-2.1-.2-4-.2-4 0-6.7 2.4-6.7 6.9V17h-4.5v5h4.5v13z"
        />
      </svg>
    );
  }

  if (name === "twitter") {
    return (
      <svg viewBox="0 0 40 40">
        <path
          fill={color}
          d="M35 10.5a13 13 0 0 1-3.8 1 6.6 6.6 0 0 0 2.9-3.6 13 13 0 0 1-4.2 1.6 6.6 6.6 0 0 0-11.3 6c-5.4-.3-10.2-2.9-13.4-6.9a6.6 6.6 0 0 0 2 8.8 6.5 6.5 0 0 1-3-.8v.1a6.6 6.6 0 0 0 5.3 6.5 6.6 6.6 0 0 1-3 .1 6.6 6.6 0 0 0 6.2 4.6A13.2 13.2 0 0 1 4 30.6a18.6 18.6 0 0 0 28.7-15.7v-.8a13.2 13.2 0 0 0 3.3-3.6z"
        />
      </svg>
    );
  }

  if (name === "youtube") {
    return (
      <svg viewBox="0 0 40 40">
        <rect x="3" y="9" width="34" height="23" rx="6" fill={color} />
        <path fill="#fff" d="M17 14.5 27 20l-10 5.5z" />
      </svg>
    );
  }

  if (name === "pinterest") {
    return (
      <svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="18" fill={color} />
        <path
          fill="#fff"
          d="M17 28c-.8 3.5-1.8 6.8-4.8 8.5.8-5.4 2.5-10.4 3.7-15.6-.7-1.3-.9-3.4-.2-5.1 1.5-3.6 6.8-3.1 7.9-.4 1.4 3.3-1.2 9.4-4.5 9.1-1.3-.1-1.8-.8-2.5-1.5z"
        />
      </svg>
    );
  }

  if (name === "skype") {
    return (
      <svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="19" fill={color} />
        <path
          fill="#fff"
          d="M28.5 23.5c0-4.5-3.4-6.1-7.7-7.1-2.6-.6-3.3-1-3.3-1.8 0-.7.8-1.3 2.3-1.3 1.8 0 3.2.6 4.6 1.8l2.6-3.1c-1.8-1.6-4.1-2.5-7.1-2.5-4.2 0-7.2 2.4-7.2 6 0 4 3.2 5.2 7.5 6.2 2.5.6 3.4 1.1 3.4 2 0 .9-.9 1.5-2.6 1.5-2.3 0-4.1-.8-5.8-2.3l-2.9 2.9c2.1 2 5 3.1 8.4 3.1 4.6 0 7.8-2.2 7.8-6.1z"
        />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg viewBox="0 0 40 40">
        <defs>
          <linearGradient id="social-insta-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#feda75" />
            <stop offset="45%" stopColor="#fa7e1e" />
            <stop offset="75%" stopColor="#d62976" />
            <stop offset="100%" stopColor="#962fbf" />
          </linearGradient>
        </defs>
        <rect
          x="5" y="5" width="30" height="30" rx="9"
          fill="none"
          stroke="url(#social-insta-gradient)"
          strokeWidth="4"
        />
        <circle cx="20" cy="20" r="7" fill="none" stroke="#d62976" strokeWidth="3" />
        <circle cx="29" cy="11" r="2.5" fill="#fa7e1e" />
      </svg>
    );
  }

  return null;
}

function SocialMediaOrbit() {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let frame;
    let previousTime = 0;

    const animate = (time) => {
      if (time - previousTime > 30) {
        setRotation((current) => (current + 0.12) % 360);
        previousTime = time;
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="social-orbit-wrapper">

      {/* ROTATING BALLS ONLY */}
      <div
        className="social-particle-orbit"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {particles.map(([x, y, size, color], index) => (
          <span
            key={index}
            className="social-particle"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: color,
              "--spark-delay": `${(index % 12) * -0.35}s`,
              "--spark-speed": `${1.5 + (index % 5) * 0.45}s`,
            }}
          />
        ))}
      </div>

      {/* FIXED SOCIAL ICONS */}
      <div className="social-icons-layer">
        {socialIcons.map((icon, index) => (
          <div
            className={`social-platform ${icon.position}`}
            key={`${icon.name}-${index}`}
          >
            <SocialLogo name={icon.name} color={icon.color} />
          </div>
        ))}
      </div>

      <style>{`

        .social-orbit-wrapper {
          position: relative;
          width: 100%;
          max-width: 480px;
          aspect-ratio: 1 / 1;
          margin: auto;
          isolation: isolate;
        }

        /* ONLY THIS LAYER ROTATES */

        .social-particle-orbit {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          transform-origin: center;
          will-change: transform;
        }

        /* COLOURFUL BALLS */

        .social-particle {
          position: absolute;
          display: block;
          border-radius: 50%;
          opacity: .9;

          box-shadow:
            0 0 5px currentColor,
            0 0 12px currentColor,
            0 0 20px rgba(255,255,255,.12);

          animation:
            ballSparkle var(--spark-speed) ease-in-out infinite alternate;

          animation-delay: var(--spark-delay);
          will-change: opacity, filter, scale;
        }

        @keyframes ballSparkle {
          0% {
            opacity: .55;
            scale: .72;
            filter: brightness(.85);
            box-shadow: 0 0 3px currentColor;
          }

          45% {
            opacity: 1;
            scale: 1.22;
            filter: brightness(1.7);
            box-shadow:
              0 0 8px currentColor,
              0 0 18px currentColor,
              0 0 28px currentColor;
          }

          100% {
            opacity: .8;
            scale: .9;
            filter: brightness(1.2);
            box-shadow:
              0 0 5px currentColor,
              0 0 14px currentColor;
          }
        }

        /* FIXED ICON LAYER */

        .social-icons-layer {
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
        }

        .social-platform {
          position: absolute;
          width: 68px;
          height: 68px;
          padding: 10px;
          border-radius: 13px;
          background: #fff;

          display: flex;
          align-items: center;
          justify-content: center;

          box-shadow:
            0 0 0 1px rgba(255,255,255,.7),
            0 0 12px rgba(255,255,255,.2);

          animation: iconGlow 3s ease-in-out infinite alternate;

          transition: box-shadow .3s ease;
        }

        .social-platform svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        /* ICONS GLOW IN THEIR OWN FIXED POSITIONS */

        @keyframes iconGlow {
          0% {
            box-shadow:
              0 0 0 1px rgba(255,255,255,.65),
              0 0 8px rgba(255,255,255,.15),
              0 0 15px rgba(255,255,255,.08);
          }

          100% {
            box-shadow:
              0 0 0 1px rgba(255,255,255,1),
              0 0 16px rgba(255,255,255,.45),
              0 0 30px rgba(135,100,255,.25);
          }
        }

        /* ICON POSITIONS - DO NOT CHANGE */

        .linkedin-top {
          top: 18%;
          left: 25%;
          animation-delay: -.5s;
        }

        .facebook-top {
          top: 9%;
          left: 48%;
          animation-delay: -1.2s;
        }

        .twitter {
          top: 20%;
          right: 16%;
          animation-delay: -.8s;
        }

        .youtube {
          top: 43%;
          left: 20%;
          animation-delay: -1.6s;
        }

        .pinterest {
          top: 42%;
          left: 48%;
          animation-delay: -.3s;
        }

        .linkedin-right {
          top: 53%;
          right: 14%;
          animation-delay: -1.9s;
        }

        .skype {
          top: 68%;
          left: 14%;
          animation-delay: -.9s;
        }

        .instagram {
          bottom: 15%;
          left: 34%;
          animation-delay: -1.4s;
        }

        .facebook-bottom {
          bottom: 9%;
          left: 53%;
          animation-delay: -.7s;
        }

        /* TABLET */

        @media(max-width: 850px) {
          .social-orbit-wrapper {
            max-width: 420px;
          }
        }

        /* MOBILE */

        @media(max-width: 600px) {
          .social-orbit-wrapper {
            max-width: 340px;
          }

          .social-platform {
            width: 55px;
            height: 55px;
            padding: 8px;
            border-radius: 11px;
          }
        }

        /* ACCESSIBILITY */

        @media(prefers-reduced-motion: reduce) {
          .social-particle,
          .social-platform {
            animation: none !important;
          }
        }

      `}</style>
    </div>
  );
}

export default SocialMediaOrbit;
