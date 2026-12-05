
import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

function SadFace({ variant = "one" }) {
  return (
    <div className={`software-sad-face face-${variant}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="60"
          cy="60"
          r="51"
          stroke="url(#faceGradient)"
          strokeWidth="1.2"
        />

        {variant === "one" ? (
          <>
            <path
              d="M32 48 L40 53 M40 48 L32 53"
              stroke="#9C8CE8"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M80 48 L88 53 M88 48 L80 53"
              stroke="#9C8CE8"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M44 77 Q60 63 76 77"
              stroke="#9C8CE8"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <path
              d="M29 55 Q35 61 41 55"
              stroke="#B18A9F"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M79 55 Q85 61 91 55"
              stroke="#B18A9F"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M34 88 Q60 58 86 88"
              stroke="#B18A9F"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </>
        )}

        <defs>
          <linearGradient
            id="faceGradient"
            x1="10"
            y1="10"
            x2="110"
            y2="110"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#B18A9F" />
            <stop offset="1" stopColor="#6354B9" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function SoftwareChallengesSection() {
  const challengePages = [
    [
      "We struggle to build a strong digital presence.",
      "Our website traffic keeps falling, and we can't figure out the reason.",
      "We're struggling to launch our new product and generate buzz.",
      "Our social presence feels weak, and we need a smarter approach.",
      "We lack the right leads to scale our business effectively.",
      "Our paid ad campaigns aren't delivering the results we expected.",
    ],
    [
      "Our brand needs stronger visibility in competitive markets.",
      "We're not converting enough website visitors into customers.",
      "Our marketing strategy needs a clearer direction.",
      "We struggle to maintain consistent social engagement.",
      "Finding quality leads has become increasingly difficult.",
      "We need better returns from our marketing investments.",
    ],
  ];

  const [activePage, setActivePage] = useState(0);

  const challenges = challengePages[activePage];

  const goPrevious = () => {
    setActivePage((prev) =>
      (prev - 1 + challengePages.length) % challengePages.length
    );
  };

  const goNext = () => {
    setActivePage((prev) =>
      (prev + 1) % challengePages.length
    );
  };

  return (
    <section className="software-challenges-section">
      <div className="software-challenges-container">

        {/* Navigation Arrows */}
        <div className="software-challenges-navigation">
          <button
            type="button"
            onClick={goPrevious}
            aria-label="Previous challenges"
          >
            <ChevronLeft size={21} strokeWidth={2.5} />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next challenges"
          >
            <ChevronRight size={21} strokeWidth={2.5} />
          </button>
        </div>

        {/* Heading */}
        <div className="software-challenges-heading">
          <h2>
            Real Challenges
            <br />
            We Empower Businesses to Conquer
          </h2>

          <p>
            Elevate your brand, drive traffic, and generate leads with
            Adborn Solutions. As a full-
            <br className="desktop-break" />
            service digital marketing agency, we deliver tailored strategies
            to scale your global presence and maximize ROI.
          </p>
        </div>

        {/* Challenge Grid */}
        <div className="software-challenges-grid" key={activePage}>

          {/* First Row */}
          <div className="software-challenge-item challenge-one">
            <span className="challenge-quote">“</span>
            <p>{challenges[0]}</p>
          </div>

          <div className="software-challenge-item challenge-two">
            <span className="challenge-quote">“</span>
            <p>{challenges[1]}</p>
          </div>

          <div className="software-challenge-item challenge-three">
            <span className="challenge-quote">“</span>
            <p>{challenges[2]}</p>
          </div>

          <div className="software-challenge-face challenge-face-one">
            <SadFace variant="one" />
          </div>

          {/* Second Row */}
          <div className="software-challenge-face challenge-face-two">
            <SadFace variant="two" />
          </div>

          <div className="software-challenge-item challenge-four">
            <span className="challenge-quote">“</span>
            <p>{challenges[3]}</p>
          </div>

          <div className="software-challenge-item challenge-five">
            <span className="challenge-quote">“</span>
            <p>{challenges[4]}</p>
          </div>

          <div className="software-challenge-item challenge-six">
            <span className="challenge-quote">“</span>
            <p>{challenges[5]}</p>
          </div>

        </div>

        {/* CTA */}
        <div className="software-challenges-cta">
          <Link to="/contact">
            Book a call
          </Link>
        </div>

      </div>

      <style>{`

        .software-challenges-section {
          width: 100%;
          background: #000000;
          color: #ffffff;
          padding: 65px 4.5% 55px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .software-challenges-container {
          position: relative;
          width: 100%;
          max-width: 1310px;
          margin: 0 auto;
        }

        /* NAVIGATION */

        .software-challenges-navigation {
          position: absolute;
          top: -18px;
          right: 5px;
          display: flex;
          align-items: center;
          gap: 18px;
          z-index: 3;
        }

        .software-challenges-navigation button {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: #ffffff;
          cursor: pointer;
          transition: transform 0.25s ease, color 0.25s ease;
        }

        .software-challenges-navigation button:hover {
          color: #a18aff;
          transform: scale(1.2);
        }

        /* HEADING */

        .software-challenges-heading {
          text-align: center;
        }

        .software-challenges-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 38px;
          line-height: 1.28;
          font-weight: 400;
        }

        .software-challenges-heading p {
          margin: 48px auto 0;
          max-width: 950px;
          color: #999999;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* GRID */

        .software-challenges-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          grid-template-rows: 125px 125px;
          column-gap: 24px;
          row-gap: 12px;
          align-items: center;
          width: 100%;
          margin-top: 38px;
          animation: challengeGridEnter 0.45s ease both;
        }

        @keyframes challengeGridEnter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* CHALLENGE ITEMS */

        .software-challenge-item {
          width: 100%;
          max-width: 260px;
          align-self: center;
        }

        .software-challenge-item .challenge-quote {
          display: block;
          height: 37px;
          color: #a5a5a5;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 55px;
          line-height: 1;
          font-weight: 700;
        }

        .software-challenge-item p {
          margin: 0;
          color: #f5f5f5;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.5;
          font-weight: 700;
        }

        /* GRID POSITIONING */

        .challenge-one {
          grid-column: 1;
          grid-row: 1;
        }

        .challenge-two {
          grid-column: 2;
          grid-row: 1;
        }

        .challenge-three {
          grid-column: 3;
          grid-row: 1;
        }

        .challenge-face-one {
          grid-column: 4;
          grid-row: 1;
        }

        .challenge-face-two {
          grid-column: 1;
          grid-row: 2;
        }

        .challenge-four {
          grid-column: 2;
          grid-row: 2;
        }

        .challenge-five {
          grid-column: 3;
          grid-row: 2;
        }

        .challenge-six {
          grid-column: 4;
          grid-row: 2;
        }

        /* SAD FACES */

        .software-challenge-face {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }

        .software-sad-face {
          width: 110px;
          height: 110px;
          animation: sadFaceFloat 4s ease-in-out infinite;
          transition: filter 0.3s ease;
        }

        .software-sad-face svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .software-sad-face:hover {
          filter: drop-shadow(0 0 12px rgba(143, 110, 255, 0.35));
        }

        .face-two {
          animation-delay: 1s;
        }

        @keyframes sadFaceFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-7px);
          }
        }

        /* CTA */

        .software-challenges-cta {
          display: flex;
          justify-content: center;
          margin-top: 12px;
        }

        .software-challenges-cta a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 137px;
          min-height: 54px;
          padding: 0 22px;
          border-radius: 19px;
          background: linear-gradient(110deg, #7900ec, #4923b9);
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          font-weight: 400;
          text-decoration: none;
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .software-challenges-cta a:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 28px rgba(110, 30, 255, 0.4);
        }

        /* TABLET */

        @media (max-width: 900px) {
          .software-challenges-section {
            padding: 65px 35px;
          }

          .software-challenges-heading h2 {
            font-size: 34px;
          }

          .software-challenges-heading p {
            margin-top: 32px;
          }

          .software-challenges-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            grid-template-rows: auto;
            gap: 35px 25px;
          }

          .challenge-one,
          .challenge-two,
          .challenge-three,
          .challenge-four,
          .challenge-five,
          .challenge-six {
            grid-column: auto;
            grid-row: auto;
          }

          .challenge-face-one,
          .challenge-face-two {
            display: none;
          }

          .software-challenge-item {
            min-height: 115px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .software-challenges-section {
            padding: 55px 22px 55px;
          }

          .software-challenges-navigation {
            top: -30px;
            right: 0;
          }

          .software-challenges-heading h2 {
            font-size: 28px;
            line-height: 1.3;
          }

          .software-challenges-heading p {
            margin-top: 25px;
            font-size: 14px;
          }

          .desktop-break {
            display: none;
          }

          .software-challenges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 28px 18px;
            margin-top: 35px;
          }

          .software-challenge-item {
            min-height: 120px;
          }

          .software-challenge-item .challenge-quote {
            font-size: 46px;
            height: 32px;
          }

          .software-challenge-item p {
            font-size: 14px;
            line-height: 1.5;
          }

          .software-challenges-cta {
            margin-top: 28px;
          }

          .software-challenges-cta a {
            min-height: 49px;
            font-size: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .software-challenges-grid,
          .software-sad-face {
            animation: none;
          }
        }

      `}</style>
    </section>
  );
}

export default SoftwareChallengesSection;
