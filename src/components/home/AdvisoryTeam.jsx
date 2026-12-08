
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
      <h2 className="advisory-title">Our Advisory Team</h2>

      <div className="org-chart">
        {/* DESKTOP TREE CONNECTORS */}
        <svg
          className="connector-svg"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M600 115 L600 150 C600 185 540 185 500 185 L300 185 C265 185 250 205 250 235" />

          <path d="M600 115 L600 150 C600 185 660 185 700 185 L900 185 C935 185 950 205 950 235" />

          <path d="M250 235 L250 285 C250 320 290 330 330 330 L600 330" />

          <path d="M950 235 L950 285 C950 320 910 330 870 330 L600 330" />

          <path d="M600 385 L600 420 C600 455 550 455 510 455 L180 455 C145 455 130 475 130 505" />

          <path d="M600 420 C600 455 550 455 510 455 L380 455 C345 455 330 475 330 505" />

          <path d="M600 420 C600 455 650 455 690 455 L820 455 C855 455 870 475 870 505" />

          <path d="M600 420 C600 455 650 455 690 455 L1020 455 C1055 455 1070 475 1070 505" />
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

        {/* CENTER CEO */}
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

        /* ==============================
           MAIN SECTION
        ============================== */

        .advisory-section {
          width: 100%;
          min-height: 700px;
          background: #000;
          color: #fff;
          padding: 0 0 70px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .advisory-section *,
        .advisory-section *::before,
        .advisory-section *::after {
          box-sizing: border-box;
        }

        .advisory-title {
          margin: 0;
          padding-top: 0;
          text-align: center;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 42px;
          line-height: 1.1;
          font-weight: 700;
          text-shadow:
            0 0 10px rgba(147, 76, 255, 0.35),
            0 0 25px rgba(78, 201, 255, 0.15);
        }

        /* ==============================
           DESKTOP TREE
        ============================== */

        .org-chart {
          position: relative;
          width: min(1200px, 100%);
          height: 610px;
          margin: 0 auto;
        }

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
          stroke: #777;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;

          filter:
            drop-shadow(0 0 3px rgba(147, 76, 255, 0.65))
            drop-shadow(0 0 6px rgba(78, 201, 255, 0.25));
        }

        /* ==============================
           TREE NODES
        ============================== */

        .node {
          position: absolute;
          z-index: 5;
          transform: translate(-50%, -50%);
          text-align: center;
        }

        .node-saurabh {
          left: 50%;
          top: 70px;
        }

        .node-dayal {
          left: 20.8%;
          top: 235px;
        }

        .node-subhod {
          left: 79.2%;
          top: 235px;
        }

        .node-vibha {
          left: 50%;
          top: 330px;
        }

        .node-sanjana {
          left: 10.8%;
          top: 505px;
        }

        .node-manas {
          left: 27.5%;
          top: 505px;
        }

        .node-sayali {
          left: 72.5%;
          top: 505px;
        }

        .node-wasudeo {
          left: 89.2%;
          top: 505px;
        }

        /* ==============================
           PERSON
        ============================== */

        .person {
          width: 105px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 10;
        }

        .person-image-wrap {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          overflow: hidden;
          background: #999;
          position: relative;
          z-index: 20;
          flex-shrink: 0;

          border: 1px solid rgba(255, 255, 255, 0.18);

          box-shadow:
            0 0 8px rgba(111, 80, 255, 0.35),
            0 0 18px rgba(78, 201, 255, 0.18);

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

        .person-info {
          margin-top: 6px;
          position: relative;
          z-index: 20;
          white-space: nowrap;
        }

        .person-name {
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
          line-height: 1.3;
          font-weight: 500;
        }

        .person-role {
          margin-top: 3px;
          color: #888;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 9px;
          line-height: 1.3;
        }

        /* ==============================
           PROFILE HOVER GLOW
        ============================== */

        .person:hover .person-image-wrap {
          transform: scale(1.08);

          box-shadow:
            0 0 12px rgba(147, 76, 255, 0.75),
            0 0 25px rgba(111, 80, 255, 0.55),
            0 0 40px rgba(78, 201, 255, 0.3);
        }

        /* ==============================
           CENTER CEO
        ============================== */

        .person-center {
          width: 110px;
        }

        .person-center .person-image-wrap {
          width: 96px;
          height: 96px;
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
          background: #aaa;
        }

        .person-center .person-info {
          margin-top: 5px;
        }

        .person-center .person-name {
          font-size: 11px;
          font-weight: 700;
        }

        .person-center .person-role {
          color: #fff;
          font-size: 9px;
        }

        /* CEO ANIMATED GLOW */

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

        /* ==============================
           TABLET RESPONSIVE
        ============================== */

        @media (min-width: 601px) and (max-width: 900px) {

          .advisory-section {
            min-height: 620px;
            padding-bottom: 50px;
          }

          .advisory-title {
            font-size: 36px;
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
            width: 58px;
            height: 58px;
          }

          .person-center .person-image-wrap {
            width: 90px;
            height: 90px;
          }

          .person-name {
            font-size: 12px;
          }

          .person-role {
            font-size: 10px;
          }
        }

        /* ==============================
           MOBILE TREE LAYOUT
        ============================== */

        @media (max-width: 600px) {

          .advisory-section {
            min-height: auto;
            padding: 45px 16px 55px;
            overflow: hidden;
          }

          .advisory-title {
            font-size: clamp(27px, 7vw, 34px);
            line-height: 1.2;
            margin-bottom: 35px;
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

          /* Hide desktop SVG on mobile */
          .connector-svg {
            display: none;
          }

          /* Reset desktop positioning */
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

          /* Mobile hierarchy */

          .node-saurabh {
            grid-area: manager;
            margin-bottom: 38px;
          }

          .node-dayal {
            grid-area: dayal;
            margin-bottom: 30px;
          }

          .node-subhod {
            grid-area: subhod;
            margin-bottom: 30px;
          }

          .node-vibha {
            grid-area: ceo;
            margin-bottom: 38px;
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

          /* Mobile profiles */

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
            width: 100%;
            white-space: normal;
            min-height: 34px;
          }

          /* Manager */

          .node-saurabh .person-image-wrap {
            width: 76px;
            height: 76px;
          }

          /* CEO */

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

        /* ==============================
           SMALL MOBILE
        ============================== */

        @media (max-width: 380px) {

          .advisory-section {
            padding-left: 12px;
            padding-right: 12px;
          }

          .advisory-title {
            font-size: 27px;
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

        /* ==============================
           TOUCH DEVICES
        ============================== */

        @media (hover: none) {
          .person:hover .person-image-wrap {
            transform: none;
          }
        }

        /* ==============================
           REDUCED MOTION
        ============================== */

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
