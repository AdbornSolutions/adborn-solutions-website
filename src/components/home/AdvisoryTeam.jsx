
import saurabhImg from "../../assets/images/saurabh-limje.jpg";
import dayalImg from "../../assets/images/dayal-shere.jpg";
import subhodImg from "../../assets/images/subhod-manjarkhede.jpg";
import vibhaImg from "../../assets/images/vibha-singh.jpg";
import sanjanaImg from "../../assets/images/sanjana-shah.jpg";
import manasImg from "../../assets/images/manas-patni.jpg";
import sayaliImg from "../../assets/images/sayali-kohad.jpg";
import wasudeoImg from "../../assets/images/wasudeo-lakhamapure.jpg";

const people = {
  saurabh: {
    image: saurabhImg,
    name: "Saurabh Limje",
    role: "Manager",
  },
  dayal: {
    image: dayalImg,
    name: "Dayal Shere",
    role: "SEO Specialist",
  },
  subhod: {
    image: subhodImg,
    name: "Subhod Manjarkhede",
    role: "Graphic Designer",
  },
  vibha: {
    image: vibhaImg,
    name: "Vibha Singh",
    role: "CEO & Founder",
  },
  sanjana: {
    image: sanjanaImg,
    name: "Sanjana Shah",
    role: "HR",
  },
  manas: {
    image: manasImg,
    name: "Manas Patni",
    role: "UX/UI Designer",
  },
  sayali: {
    image: sayaliImg,
    name: "Sayali Kohad",
    role: "Web Developer",
  },
  wasudeo: {
    image: wasudeoImg,
    name: "Wasudeo Lakhamapure",
    role: "Video Editor",
  },
};

function Person({ person, type = "normal" }) {
  const p = people[person];

  return (
    <div className={`person person-${type}`}>
      <div className="person-image-wrap">
        <img src={p.image} alt={p.name} loading="lazy" />
      </div>

      <div className="person-info">
        <div className="person-name">{p.name}</div>
        <div className="person-role">{p.role}</div>
      </div>
    </div>
  );
}

function AdvisoryTeam() {
  return (
    <section className="advisory-section">
      <h2 className="advisory-title">
        Our Advisory Team
      </h2>

      <div className="org-chart">
        {/* CONNECTING TREE LINES */}
        <svg
          className="connector-svg"
          viewBox="0 0 1200 650"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* MANAGER TO LEFT MEMBER */}
          <path
            d="
              M600 74
              L600 130
              C600 155 570 160 540 160
              L255 160
              C225 160 220 185 220 201
            "
          />

          {/* MANAGER TO RIGHT MEMBER */}
          <path
            d="
              M600 74
              L600 130
              C600 155 630 160 660 160
              L945 160
              C975 160 980 185 980 201
            "
          />

          {/* DAYAL TO CEO */}
          <path
            d="
              M220 259
              L220 290
              C220 320 260 330 300 330
              L546 330
            "
          />

          {/* SUBHOD TO CEO */}
          <path
            d="
              M980 259
              L980 290
              C980 320 940 330 900 330
              L654 330
            "
          />

          {/* CEO TO LOWER TEAM */}
          <path
            d="
              M600 389
              L600 420
              C600 450 555 455 515 455
              L195 455
              C165 455 165 480 165 506
            "
          />

          {/* CEO TO MANAS */}
          <path
            d="
              M600 420
              C600 450 555 455 515 455
              L435 455
              C405 455 405 480 405 506
            "
          />

          {/* CEO TO SAYALI */}
          <path
            d="
              M600 420
              C600 450 645 455 685 455
              L765 455
              C795 455 795 480 795 506
            "
          />

          {/* CEO TO WASUDEO */}
          <path
            d="
              M600 420
              C600 450 645 455 685 455
              L1005 455
              C1035 455 1035 480 1035 506
            "
          />
        </svg>

        {/* TOP MANAGER */}
        <div className="node node-saurabh">
          <Person person="saurabh" />
        </div>

        {/* MIDDLE TEAM */}
        <div className="node node-dayal">
          <Person person="dayal" />
        </div>

        <div className="node node-subhod">
          <Person person="subhod" />
        </div>

        {/* CENTRAL CEO */}
        <div className="node node-vibha">
          <Person person="vibha" type="center" />
        </div>

        {/* LOWER TEAM */}
        <div className="node node-sanjana">
          <Person person="sanjana" />
        </div>

        <div className="node node-manas">
          <Person person="manas" />
        </div>

        <div className="node node-sayali">
          <Person person="sayali" />
        </div>

        <div className="node node-wasudeo">
          <Person person="wasudeo" />
        </div>
      </div>

      <style>{`
        /* =====================================
           MAIN SECTION
        ===================================== */

        .advisory-section {
          width: 100%;
          min-height: 650px;
          padding: 45px 0 55px;
          background: #000000;
          color: #ffffff;
          overflow: hidden;
          box-sizing: border-box;
          position: relative;
        }

        .advisory-section *,
        .advisory-section *::before,
        .advisory-section *::after {
          box-sizing: border-box;
        }

        /* =====================================
           SECTION HEADING
        ===================================== */

        .advisory-title {
          width: 100%;
          margin: 0 0 48px;
          padding: 0 15px;
          text-align: center;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 38px;
          font-weight: 700;
          line-height: 1.2;
          text-shadow: 0 0 10px rgba(147, 76, 255, 0.25);
          position: relative;
          z-index: 5;
        }

        /* =====================================
           DESKTOP ORGANIZATION CHART
        ===================================== */

        .org-chart {
          position: relative;
          width: 100%;
          max-width: 1200px;
          height: 610px;
          margin: 0 auto;
        }

        /* =====================================
           SVG CONNECTORS
        ===================================== */

        .connector-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          overflow: visible;
          pointer-events: none;
        }

        .connector-svg path {
          fill: none;
          stroke: #686868;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
          filter:
            drop-shadow(0 0 3px rgba(147, 76, 255, 0.35))
            drop-shadow(0 0 5px rgba(78, 201, 255, 0.12));
        }

        /* =====================================
           PROFILE NODE POSITIONING
        ===================================== */

        .node {
          position: absolute;
          z-index: 5;
          transform: translate(-50%, -50%);
          text-align: center;
        }

        .node-saurabh {
          left: 50%;
          top: 45px;
        }

        .node-dayal {
          left: 18.33%;
          top: 230px;
        }

        .node-subhod {
          left: 81.67%;
          top: 230px;
        }

        .node-vibha {
          left: 50%;
          top: 335px;
        }

        .node-sanjana {
          left: 13.75%;
          top: 535px;
        }

        .node-manas {
          left: 33.75%;
          top: 535px;
        }

        .node-sayali {
          left: 66.25%;
          top: 535px;
        }

        .node-wasudeo {
          left: 86.25%;
          top: 535px;
        }

        /* =====================================
           PERSON PROFILE
        ===================================== */

        .person {
          width: 120px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 10;
        }

        .person-image-wrap {
          width: 58px;
          height: 58px;
          border-radius: 50%;
          overflow: hidden;
          background: #999999;
          position: relative;
          z-index: 20;
          flex-shrink: 0;
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow:
            0 0 8px rgba(111, 80, 255, 0.18),
            0 0 15px rgba(78, 201, 255, 0.10);
          transition:
            transform 0.35s ease,
            box-shadow 0.35s ease;
        }

        .person-image-wrap img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
          border-radius: 50%;
        }

        /* =====================================
           PROFILE TEXT
           HIDE LINES BEHIND NAMES
        ===================================== */

        .person-info {
          width: max-content;
          max-width: 150px;
          margin-top: 6px;
          padding: 0 5px 2px;
          position: relative;
          z-index: 30;
          text-align: center;
          white-space: nowrap;
          background: #000000;
        }

        .person-name {
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
          line-height: 1.3;
          font-weight: 500;
          background: #000000;
        }

        .person-role {
          margin-top: 3px;
          padding: 0 2px;
          color: #888888;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 9px;
          line-height: 1.3;
          background: #000000;
        }

        /* =====================================
           PROFILE HOVER EFFECT
        ===================================== */

        .person:hover .person-image-wrap {
          transform: scale(1.08);
          box-shadow:
            0 0 12px rgba(147, 76, 255, 0.75),
            0 0 25px rgba(111, 80, 255, 0.55),
            0 0 40px rgba(78, 201, 255, 0.3);
        }

        /* =====================================
           CEO PROFILE
        ===================================== */

        .person-center {
          width: 130px;
        }

        .person-center .person-image-wrap {
          width: 108px;
          height: 108px;
          padding: 6px;
          background: linear-gradient(
            135deg,
            #934cff 0%,
            #6f50ff 45%,
            #4ec9ff 100%
          );
          box-shadow:
            0 0 10px rgba(147, 76, 255, 0.9),
            0 0 25px rgba(111, 80, 255, 0.75),
            0 0 45px rgba(78, 201, 255, 0.45);
          animation: ceoGlow 3s ease-in-out infinite alternate;
        }

        .person-center .person-image-wrap img {
          background: #aaaaaa;
        }

        .person-center .person-info {
          margin-top: 5px;
          background: #000000;
        }

        .person-center .person-name {
          font-size: 12px;
          font-weight: 700;
        }

        .person-center .person-role {
          color: #ffffff;
          font-size: 10px;
        }

        /* =====================================
           CEO GLOW ANIMATION
        ===================================== */

        @keyframes ceoGlow {
          from {
            box-shadow:
              0 0 10px rgba(147, 76, 255, 0.6),
              0 0 22px rgba(111, 80, 255, 0.45);
          }

          to {
            box-shadow:
              0 0 18px rgba(147, 76, 255, 1),
              0 0 35px rgba(111, 80, 255, 0.8),
              0 0 55px rgba(78, 201, 255, 0.5);
          }
        }

        /* =====================================
           LAPTOP RESPONSIVE
        ===================================== */

        @media (min-width: 901px) and (max-width: 1250px) {
          .org-chart {
            width: 100%;
            height: 610px;
          }

          .person {
            width: 115px;
          }

          .node-sanjana {
            left: 13.75%;
          }

          .node-wasudeo {
            left: 86.25%;
          }
        }

        /* =====================================
           TABLET RESPONSIVE
        ===================================== */

        @media (min-width: 601px) and (max-width: 900px) {
          .advisory-section {
            min-height: 580px;
            padding: 35px 0 45px;
          }

          .advisory-title {
            font-size: 34px;
            margin-bottom: 35px;
          }

          .org-chart {
            width: 100%;
            height: 560px;
            transform: scale(0.88);
            transform-origin: top center;
            margin-bottom: -65px;
          }

          .person {
            width: 110px;
          }

          .person-image-wrap {
            width: 55px;
            height: 55px;
          }

          .person-center .person-image-wrap {
            width: 95px;
            height: 95px;
          }

          .person-name {
            font-size: 11px;
          }

          .person-role {
            font-size: 9px;
          }
        }

        /* =====================================
           MOBILE RESPONSIVE
        ===================================== */

        @media (max-width: 600px) {
          .advisory-section {
            min-height: auto;
            padding: 40px 16px 55px;
            overflow: hidden;
          }

          .advisory-title {
            font-size: 29px;
            line-height: 1.2;
            margin-bottom: 35px;
            padding: 0 5px;
          }

          .org-chart {
            width: 100%;
            max-width: 430px;
            height: auto;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-areas:
              "manager manager"
              "dayal subhod"
              "ceo ceo"
              "sanjana manas"
              "sayali wasudeo";
            align-items: start;
            justify-items: center;
            column-gap: 10px;
            row-gap: 0;
            transform: none;
          }

          .connector-svg {
            display: none;
          }

          .node {
            position: relative;
            top: auto;
            left: auto;
            transform: none;
            width: 100%;
            min-width: 0;
            display: flex;
            justify-content: center;
            text-align: center;
          }

          .node-saurabh {
            grid-area: manager;
            margin-bottom: 38px;
          }

          .node-dayal {
            grid-area: dayal;
            margin-bottom: 32px;
          }

          .node-subhod {
            grid-area: subhod;
            margin-bottom: 32px;
          }

          .node-vibha {
            grid-area: ceo;
            margin-bottom: 40px;
          }

          .node-sanjana {
            grid-area: sanjana;
            margin-bottom: 30px;
          }

          .node-manas {
            grid-area: manas;
            margin-bottom: 30px;
          }

          .node-sayali {
            grid-area: sayali;
          }

          .node-wasudeo {
            grid-area: wasudeo;
          }

          .person {
            width: 100%;
            max-width: 150px;
          }

          .person-image-wrap {
            width: 64px;
            height: 64px;
          }

          .person-name {
            font-size: 12px;
            line-height: 1.35;
            white-space: normal;
          }

          .person-role {
            font-size: 10px;
            line-height: 1.4;
          }

          .person-info {
            width: max-content;
            max-width: 150px;
            min-height: 34px;
            padding: 0 5px 2px;
            white-space: normal;
            text-align: center;
            background: #000000;
            position: relative;
            z-index: 30;
          }

          .person-name,
          .person-role {
            background: #000000;
          }

          .node-saurabh .person-image-wrap {
            width: 76px;
            height: 76px;
          }

          .person-center {
            width: 130px;
          }

          .person-center .person-image-wrap {
            width: 112px;
            height: 112px;
            padding: 6px;
          }

          .person-center .person-name {
            font-size: 13px;
          }

          .person-center .person-role {
            font-size: 11px;
          }

          .person-center .person-info {
            margin-top: 8px;
          }
        }

        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {
          .advisory-section {
            padding-left: 12px;
            padding-right: 12px;
          }

          .advisory-title {
            font-size: 27px;
            margin-bottom: 30px;
          }

          .org-chart {
            column-gap: 4px;
          }

          .person-image-wrap {
            width: 58px;
            height: 58px;
          }

          .person-name {
            font-size: 11px;
          }

          .person-role {
            font-size: 9px;
          }

          .person-center .person-image-wrap {
            width: 104px;
            height: 104px;
          }
        }

        /* =====================================
           TOUCH DEVICES
        ===================================== */

        @media (hover: none) {
          .person:hover .person-image-wrap {
            transform: none;
          }
        }

        /* =====================================
           REDUCED MOTION
        ===================================== */

        @media (prefers-reduced-motion: reduce) {
          .person-center .person-image-wrap {
            animation: none;
          }

          .person-image-wrap {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default AdvisoryTeam;
