
import { Link } from "react-router-dom";

import subhodh from "../../../assets/images/team/subhodh-manjarkhede.jpg";
import samad from "../../../assets/images/team/samad-p1.webp";

function UIUXSubscription() {
  return (
    <>
      <section className="uiux-subscription">
        <div className="uiux-subscription-container">

          {/* LEFT CONTENT */}
          <div className="uiux-subscription-content">
            <h2>
              Your on-demand, subscription-based
              <br />
              UI/UX team.
            </h2>

            <p>
              A tailored schedule of specialist hours, seamlessly
              covered under the ₹2000/month plan.
            </p>

            <Link to="/contact" className="uiux-subscription-btn">
              Book Consultancy free
            </Link>
          </div>

          {/* RIGHT ORBIT */}
          <div className="uiux-orbit-wrapper">
            <div className="uiux-orbit-scene">

              {/* OUTER ROTATING RING */}
              <div className="uiux-outer-ring"></div>

              {/* INNER ROTATING RING */}
              <div className="uiux-inner-ring"></div>

              {/* CENTER TEXT */}
              <div className="uiux-orbit-center">
                <span>Tools</span>
                <span>we</span>
                <span>used</span>
              </div>

              {/* TEAM IMAGES - FIXED */}
              <div className="uiux-team-member member-one">
                <img src={subhodh} alt="UI UX team member" />
              </div>

              <div className="uiux-team-member member-two">
                <img src={samad} alt="UI UX team member" />
              </div>

              <div className="uiux-team-member member-three">
                <img src={subhodh} alt="UI UX team member" />
              </div>

              <div className="uiux-team-member member-four">
                <img src={samad} alt="UI UX team member" />
              </div>

              {/* FIGMA ICON */}
              <div className="uiux-tool-icon figma-tool">
                <svg viewBox="0 0 40 40" fill="none">
                  <path
                    d="M20 5H12C8 5 6 8 6 11C6 14 8 17 12 17H20V5Z"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    d="M20 5H28C32 5 34 8 34 11C34 14 32 17 28 17H20V5Z"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    d="M20 17H12C8 17 6 20 6 23C6 26 8 29 12 29H20V17Z"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    d="M20 17H28C32 17 34 20 34 23C34 26 32 29 28 29C24 29 20 26 20 23V17Z"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    d="M12 29C8 29 6 32 6 35C6 38 8 40 12 40C16 40 20 37 20 33V29H12Z"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                </svg>
              </div>

              {/* AI ICON */}
              <div className="uiux-tool-icon ai-tool">
                <span>Ai</span>
              </div>

              {/* FRAMER ICON */}
              <div className="uiux-tool-icon framer-tool">
                <svg viewBox="0 0 40 40" fill="none">
                  <path
                    d="M10 5H30V15H20L30 25H10V15H20L10 5Z"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M20 25V35L30 25"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

            </div>
          </div>

        </div>
      </section>

      <style>{`
        /* MAIN SECTION */
        .uiux-subscription {
          width: 100%;
          min-height: 650px;
          background: #000 !important;
          color: #fff;
          padding: 80px 4.5% 140px;
          margin: 0;
          overflow: hidden;
          box-sizing: border-box;
          position: relative;
        }

        .uiux-subscription-container {
          max-width: 1320px;
          width: 100%;
          min-height: 430px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 40px;
        }

        /* LEFT CONTENT */
        .uiux-subscription-content {
          max-width: 650px;
        }

        .uiux-subscription-content h2 {
          color: #fff;
          font-size: clamp(30px, 3vw, 40px);
          font-weight: 400;
          line-height: 1.25;
          margin: 0 0 12px;
        }

        .uiux-subscription-content p {
          color: #777;
          font-size: 19px;
          line-height: 1.55;
          max-width: 620px;
          margin: 0 0 18px;
        }

        /* CONTACT BUTTON */
        .uiux-subscription-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 30px;
          min-width: 260px;
          border-radius: 50px;
          background: linear-gradient(100deg, #5434c2, #9576c5);
          color: #fff !important;
          -webkit-text-fill-color: #fff;
          font-size: 17px;
          font-weight: 500;
          text-decoration: none !important;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .uiux-subscription-btn:hover,
        .uiux-subscription-btn:focus,
        .uiux-subscription-btn:visited {
          color: #fff !important;
          -webkit-text-fill-color: #fff;
          text-decoration: none !important;
        }

        .uiux-subscription-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(117, 76, 220, 0.3);
        }

        /* ORBIT WRAPPER */
        .uiux-orbit-wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        /* FIXED SCENE */
        .uiux-orbit-scene {
          position: relative;
          width: 420px;
          height: 420px;
          flex-shrink: 0;
        }

        /* OUTER RING */
        .uiux-outer-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          border: 1.5px solid #aaa;
          border-radius: 50%;
          animation: uiux-ring-rotate 35s linear infinite;
        }

        /* INNER RING */
        .uiux-inner-ring {
          position: absolute;
          width: 280px;
          height: 280px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 1.5px solid #aaa;
          border-radius: 50%;
          animation: uiux-inner-ring-rotate 28s linear infinite;
        }

        @keyframes uiux-ring-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes uiux-inner-ring-rotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        /* CENTER TEXT */
        .uiux-orbit-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #fff;
          font-family: Arial, sans-serif;
          font-size: 32px;
          font-weight: 600;
          line-height: 1.25;
          text-align: center;
          z-index: 3;
        }

        /* TEAM MEMBER IMAGES */
        .uiux-team-member {
          position: absolute;
          width: 76px;
          height: 76px;
          border-radius: 50%;
          overflow: hidden;
          background: #777;
          border: 2px solid #555;
          z-index: 4;
        }

        .uiux-team-member img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: grayscale(100%);
        }

        /* FIXED TEAM POSITIONS */
        .member-one {
          top: 27%;
          left: -30px;
        }

        .member-two {
          top: 27%;
          right: -30px;
        }

        .member-three {
          bottom: 2%;
          left: 17%;
        }

        .member-four {
          bottom: 2%;
          right: 17%;
        }

        /* TOOL ICONS */
        .uiux-tool-icon {
          position: absolute;
          width: 74px;
          height: 74px;
          background: #fff;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #000;
          z-index: 5;
        }

        .uiux-tool-icon svg {
          width: 36px;
          height: 36px;
        }

        /* FIXED TOOL POSITIONS */
        .figma-tool {
          top: -25px;
          left: 65%;
        }

        .ai-tool {
          top: 20%;
          left: 29%;
          font-family: Arial, sans-serif;
          font-size: 24px;
          font-weight: 700;
        }

        .ai-tool span {
          border: 2px solid #000;
          border-radius: 9px;
          padding: 3px 5px;
        }

        .framer-tool {
          bottom: 12%;
          left: 52%;
        }

        /* TABLET */
        @media (max-width: 992px) {
          .uiux-subscription {
            min-height: 850px;
            padding: 65px 5% 150px;
          }

          .uiux-subscription-container {
            grid-template-columns: 1fr;
            gap: 65px;
          }

          .uiux-subscription-content {
            max-width: 700px;
          }

          .uiux-orbit-scene {
            width: 380px;
            height: 380px;
          }

          .uiux-inner-ring {
            width: 250px;
            height: 250px;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .uiux-subscription {
            min-height: 800px;
            padding: 50px 6% 120px;
          }

          .uiux-subscription-container {
            gap: 65px;
          }

          .uiux-subscription-content h2 {
            font-size: 29px;
          }

          .uiux-subscription-content h2 br {
            display: none;
          }

          .uiux-subscription-content p {
            font-size: 16px;
          }

          .uiux-subscription-btn {
            min-width: 0;
            font-size: 15px;
            padding: 13px 25px;
          }

          .uiux-orbit-scene {
            width: min(290px, 82vw);
            height: min(290px, 82vw);
          }

          .uiux-inner-ring {
            width: 67%;
            height: 67%;
          }

          .uiux-orbit-center {
            font-size: 25px;
          }

          .uiux-tool-icon {
            width: 55px;
            height: 55px;
          }

          .uiux-tool-icon svg {
            width: 28px;
            height: 28px;
          }

          .uiux-team-member {
            width: 55px;
            height: 55px;
          }

          .member-one {
            left: -18px;
          }

          .member-two {
            right: -18px;
          }
        }

        /* REDUCED MOTION */
        @media (prefers-reduced-motion: reduce) {
          .uiux-outer-ring,
          .uiux-inner-ring {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

export default UIUXSubscription;
