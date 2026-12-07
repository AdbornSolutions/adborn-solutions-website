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
        <img src={p.image} alt={p.name} />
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

        {/* =========================
            CONNECTOR LINES
        ========================= */}
        <svg
          className="connector-svg"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
        >
          {/* TOP MANAGER → LEFT/RIGHT */}
          <path
            d="
              M600 115
              L600 150
              C600 185 540 185 500 185
              L300 185
              C265 185 250 205 250 235
            "
          />

          <path
            d="
              M600 115
              L600 150
              C600 185 660 185 700 185
              L900 185
              C935 185 950 205 950 235
            "
          />

          {/* DAYAL → VIBHA */}
          <path
            d="
              M250 235
              L250 285
              C250 320 290 330 330 330
              L600 330
            "
          />

          {/* SUBHOD → VIBHA */}
          <path
            d="
              M950 235
              L950 285
              C950 320 910 330 870 330
              L600 330
            "
          />

          {/* VIBHA → LOWER BRANCH */}
          <path
            d="
              M600 385
              L600 420
              C600 455 550 455 510 455
              L180 455
              C145 455 130 475 130 505
            "
          />

          <path
            d="
              M600 420
              C600 455 550 455 510 455
              L380 455
              C345 455 330 475 330 505
            "
          />

          <path
            d="
              M600 420
              C600 455 650 455 690 455
              L820 455
              C855 455 870 475 870 505
            "
          />

          <path
            d="
              M600 420
              C600 455 650 455 690 455
              L1020 455
              C1055 455 1070 475 1070 505
            "
          />
        </svg>

        {/* =========================
            TOP PERSON
        ========================= */}
        <div className="node node-saurabh">
          <Person person="saurabh" />
        </div>

        {/* =========================
            MIDDLE LEFT
        ========================= */}
        <div className="node node-dayal">
          <Person person="dayal" />
        </div>

        {/* =========================
            MIDDLE RIGHT
        ========================= */}
        <div className="node node-subhod">
          <Person person="subhod" />
        </div>

        {/* =========================
            CENTER CEO
        ========================= */}
        <div className="node node-vibha">
          <Person person="vibha" type="center" />
        </div>

        {/* =========================
            BOTTOM PEOPLE
        ========================= */}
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
        .advisory-section {
          width: 100%;
          min-height: 700px;
          background: #000;
          color: #fff;
          padding: 0 0 70px;
          overflow: hidden;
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
        }

        .org-chart {
          position: relative;
          width: min(1200px, 100%);
          height: 610px;
          margin: 0 auto;
        }

        /* =========================
           SVG LINES
        ========================= */

        .connector-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          overflow: visible;
        }

        .connector-svg path {
          fill: none;
          stroke: #777;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        /* =========================
           NODES
        ========================= */

        .node {
          position: absolute;
          z-index: 5;
          transform: translate(-50%, -50%);
          text-align: center;
        }

        /* TOP */
        .node-saurabh {
          left: 50%;
          top: 70px;
        }

        /* MIDDLE */
        .node-dayal {
          left: 20.8%;
          top: 235px;
        }

        .node-subhod {
          left: 79.2%;
          top: 235px;
        }

        /* CENTER */
        .node-vibha {
          left: 50%;
          top: 330px;
        }

        /* BOTTOM */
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

        /* =========================
           PERSON
        ========================= */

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
        }

        .person-image-wrap img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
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
          line-height: 1.2;
          font-weight: 500;
        }

        .person-role {
          margin-top: 2px;
          color: #777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 9px;
          line-height: 1.2;
        }

        /* =========================
           CENTER CEO
        ========================= */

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
          box-shadow: 0 0 0 1px rgba(255,255,255,0.08);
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

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 900px) {
          .advisory-section {
            min-height: 600px;
          }

          .advisory-title {
            font-size: 34px;
          }

          .org-chart {
            height: 540px;
            min-width: 900px;
            transform: scale(0.85);
            transform-origin: top center;
            margin-bottom: -80px;
          }
        }

        @media (max-width: 600px) {
          .advisory-title {
            font-size: 28px;
          }

          .org-chart {
            transform: scale(0.7);
            margin-bottom: -180px;
          }
        }
      `}</style>
    </section>
  );
}

export default AdvisoryTeam;