import bansalClasses from "../../assets/images/bansal-classes-white.png";
import chandrika from "../../assets/images/chandrika-white.png";
import hackers from "../../assets/images/hackers-white.png";
import humThreads from "../../assets/images/humthreads-white.png";
import supremeDecore from "../../assets/images/supreme-decore-white.png";
import vastuvann from "../../assets/images/vastuvan-white.png";
import artiAgencies from "../../assets/images/adbornbgremovelogo.png";

function OurPeopleLogoSection() {
  const logos = [
    {
      src: bansalClasses,
      alt: "Bansal Classes",
    },
    {
      src: chandrika,
      alt: "Chandrika Ceramics",
    },
    {
      src: hackers,
      alt: "Hackers",
    },
    {
      src: humThreads,
      alt: "Hum Threads",
    },
    {
      src: supremeDecore,
      alt: "The Supreme Decore",
    },
    {
      src: vastuvann,
      alt: "Vastuvann",
    },
    {
      src: artiAgencies,
      alt: "Arti Agencies",
    },
  ];

  /*
    Duplicate the logos so the animation can move continuously
    without any visible empty space.
  */
  const firstRow = [...logos, ...logos];
  const secondRow = [...logos, ...logos];

  return (
    <section className="ourpeople-logo-section">

      {/* ROW 1 */}
      <div className="logo-marquee">
        <div className="logo-track logo-track-forward">
          {firstRow.map((logo, index) => (
            <div className="logo-item" key={`row1-${index}`}>
              <img
                src={logo.src}
                alt={logo.alt}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ROW 2 */}
      <div className="logo-marquee">
        <div className="logo-track logo-track-reverse">
          {secondRow.map((logo, index) => (
            <div className="logo-item" key={`row2-${index}`}>
              <img
                src={logo.src}
                alt={logo.alt}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`

        /* ==============================
           MAIN SECTION
        ============================== */

        .ourpeople-logo-section {
          width: 100%;
          height: 340px;

          background: #000;

          overflow: hidden;

          display: flex;
          flex-direction: column;
          justify-content: center;

          box-sizing: border-box;

          position: relative;
        }


        /* ==============================
           MARQUEE
        ============================== */

        .logo-marquee {
          width: 100%;
          overflow: hidden;

          position: relative;

          margin: 0;
          padding: 0;
        }


        /* ==============================
           MOVING TRACK
        ============================== */

        .logo-track {
          display: flex;

          width: max-content;

          align-items: center;

          will-change: transform;
        }


        /*
          IMPORTANT:
          Each logo gets a fixed width area.
          This keeps spacing identical like screenshot.
        */

        .logo-item {
          width: 190px;
          min-width: 190px;

          height: 125px;

          display: flex;
          align-items: center;
          justify-content: center;

          box-sizing: border-box;

          padding: 20px 25px;
        }


        /* ==============================
           LOGO IMAGE
        ============================== */

        .logo-item img {
          display: block;

          width: auto;
          max-width: 145px;

          height: auto;
          max-height: 72px;

          object-fit: contain;

          filter: none;

          opacity: 1;

          user-select: none;
          -webkit-user-drag: none;
        }


        /* ==============================
           ROW 1
           LEFT → RIGHT
        ============================== */

        .logo-track-forward {
          animation: logoForward 32s linear infinite;
        }


        /* ==============================
           ROW 2
           RIGHT → LEFT
        ============================== */

        .logo-track-reverse {
          animation: logoReverse 32s linear infinite;
        }


        /*
          Move exactly one set of logos.

          Since the second half is an exact duplicate,
          when the first set leaves the viewport,
          the duplicate is already in the same position.
          
          This creates a seamless infinite loop.
        */

        @keyframes logoForward {
          from {
            transform: translateX(-50%);
          }

          to {
            transform: translateX(0);
          }
        }


        @keyframes logoReverse {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }


        /* ==============================
           DESKTOP
        ============================== */

        @media (min-width: 1200px) {

          .ourpeople-logo-section {
            height: 350px;
          }

          .logo-item {
            width: 210px;
            min-width: 210px;

            height: 145px;

            padding: 20px 30px;
          }

          .logo-item img {
            max-width: 155px;
            max-height: 78px;
          }

          .logo-track-forward,
          .logo-track-reverse {
            animation-duration: 34s;
          }
        }


        /* ==============================
           TABLET
        ============================== */

        @media (max-width: 900px) {

          .ourpeople-logo-section {
            height: 300px;
          }

          .logo-item {
            width: 170px;
            min-width: 170px;

            height: 120px;

            padding: 18px 20px;
          }

          .logo-item img {
            max-width: 130px;
            max-height: 65px;
          }

          .logo-track-forward,
          .logo-track-reverse {
            animation-duration: 28s;
          }
        }


        /* ==============================
           MOBILE
        ============================== */

        @media (max-width: 600px) {

          .ourpeople-logo-section {
            height: 250px;
          }

          .logo-item {
            width: 145px;
            min-width: 145px;

            height: 100px;

            padding: 15px;
          }

          .logo-item img {
            max-width: 115px;
            max-height: 55px;
          }

          .logo-track-forward,
          .logo-track-reverse {
            animation-duration: 24s;
          }
        }

      `}</style>
    </section>
  );
}

export default OurPeopleLogoSection;