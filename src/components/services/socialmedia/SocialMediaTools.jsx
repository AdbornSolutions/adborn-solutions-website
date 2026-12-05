import { motion } from "framer-motion";

import instagramIcon from "../../../assets/images/services/instagram.png";
import facebookIcon from "../../../assets/images/services/facebook.png";

import pinterestIcon from "../../../assets/images/services/youtube.png";

import sanjanaImg from "../../../assets/images/sanjana-shah.jpg";
import saurabhImg from "../../../assets/images/saurabh-limje.jpg";
import sayaliImg from "../../../assets/images/sayali-kohad.jpg";
import subhodImg from "../../../assets/images/subhod-manjarkhede.jpg";

function SocialMediaTools() {
  return (
    <section className="social-tools-section">
      <div className="social-tools-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="social-tools-content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2>
            Your Dedicated Subscription-Based
            <br />
            SMM Team
          </h2>

          <p>
            Access a full-service, subscription-based social media team
            delivering strategic direction, seamless execution, and
            measurable global impact all in one monthly subscription.
          </p>

          <a href="#contact" className="social-tools-button">
            Get Expert Advice
          </a>
        </motion.div>

        {/* RIGHT ORBIT */}
        <motion.div
          className="social-tools-orbit-area"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >

          {/* OUTER CIRCLE */}
          <div className="orbit orbit-outer">

            {/* TOP INSTAGRAM */}
            <div className="orbit-icon instagram">
              <img src={instagramIcon} alt="Instagram" />
            </div>

            {/* LEFT TOP PERSON */}
            <div className="person person-1">
              <img src={saurabhImg} alt="Team member" />
            </div>

            {/* RIGHT TOP PERSON */}
            <div className="person person-2">
              <img src={sanjanaImg} alt="Team member" />
            </div>

            {/* LEFT BOTTOM PERSON */}
            <div className="person person-3">
              <img src={sayaliImg} alt="Team member" />
            </div>

            {/* RIGHT BOTTOM PERSON */}
            <div className="person person-4">
              <img src={subhodImg} alt="Team member" />
            </div>

            {/* BOTTOM PINTEREST */}
            <div className="orbit-icon pinterest">
              <img src={pinterestIcon} alt="Pinterest" />
            </div>

          </div>

          {/* INNER CIRCLE */}
          <div className="orbit orbit-inner">

            {/* FACEBOOK */}
            <div className="orbit-icon facebook">
              <img src={facebookIcon} alt="Facebook" />
            </div>

            {/* LINKEDIN */}
            <div className="orbit-icon linkedin">
              <span>in</span>
            </div>

            {/* CENTER TEXT */}
            <div className="orbit-center-text">
              Tools
              <br />
              we
              <br />
              used
            </div>

          </div>

        </motion.div>

      </div>

      <style>{`
        .social-tools-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 100px 0 110px;
          overflow: hidden;
        }

        .social-tools-container {
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;

          display: grid;
          grid-template-columns: 1fr 1fr;

          align-items: center;

          gap: 50px;

          padding: 0 20px;

          box-sizing: border-box;
        }

        /* =========================
           LEFT CONTENT
        ========================= */

        .social-tools-content {
          max-width: 540px;
        }

        .social-tools-content h2 {
          margin: 0 0 12px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 34px;
          line-height: 1.12;

          font-weight: 400;

          letter-spacing: -0.3px;
        }

        .social-tools-content p {
          max-width: 520px;

          margin: 0 0 22px;

          color: #666;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          line-height: 1.5;

          font-weight: 400;
        }

        /* BUTTON */

        .social-tools-button {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          min-width: 176px;
          height: 40px;

          padding: 0 24px;

          border-radius: 999px;

          background:
            linear-gradient(
              90deg,
              #6138d9 0%,
              #8f5cff 100%
            );

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 14px;

          text-decoration: none;

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .social-tools-button:hover {
          transform: translateY(-2px);

          box-shadow:
            0 8px 25px rgba(112, 70, 255, 0.35);
        }

        /* =========================
           ORBIT AREA
        ========================= */

        .social-tools-orbit-area {
          position: relative;

          width: 390px;
          height: 390px;

          margin: 0 auto;
        }

        /* CIRCLES */

        .orbit {
          position: absolute;

          border: 1px solid rgba(255, 255, 255, 0.75);

          border-radius: 50%;
        }

        .orbit-outer {
          width: 335px;
          height: 335px;

          top: 27px;
          left: 27px;
        }

        .orbit-inner {
          width: 220px;
          height: 220px;

          top: 84px;
          left: 84px;
        }

        /* =========================
           ICONS
        ========================= */

        .orbit-icon {
          position: absolute;

          width: 58px;
          height: 58px;

          border-radius: 50%;

          background: #000;

          border: 2px solid #fff;

          display: flex;

          align-items: center;
          justify-content: center;

          box-sizing: border-box;

          z-index: 5;
        }

        .orbit-icon img {
          width: 100%;
          height: 100%;

          object-fit: contain;

          display: block;
        }

        /* INSTAGRAM */

        .instagram {
          top: -22px;
          left: 50%;

          transform: translateX(-50%);
        }

        /* FACEBOOK */

        .facebook {
          top: -18px;
          left: 50%;

          transform: translateX(-50%);
        }

        /* PINTEREST */

        .pinterest {
          bottom: -20px;
          left: 27%;

          transform: translateX(-50%);
        }

        /* LINKEDIN */

        .linkedin {
          bottom: -18px;
          left: 50%;

          transform: translateX(-50%);
        }

        .linkedin span {
          color: #fff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 29px;

          font-weight: 700;

          line-height: 1;
        }

        /* =========================
           CENTER TEXT
        ========================= */

        .orbit-center-text {
          position: absolute;

          top: 50%;
          left: 50%;

          transform: translate(-50%, -50%);

          color: #fff;

          text-align: center;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 25px;

          line-height: 1.12;

          font-weight: 700;

          z-index: 4;
        }

        /* =========================
           TEAM PEOPLE
        ========================= */

        .person {
          position: absolute;

          width: 58px;
          height: 58px;

          border-radius: 50%;

          overflow: hidden;

          background: #222;

          border: 0;

          z-index: 3;
        }

        .person img {
          width: 100%;
          height: 100%;

          object-fit: cover;

          display: block;
        }

        /* LEFT TOP */

        .person-1 {
          top: 87px;
          left: -27px;
        }

        /* RIGHT TOP */

        .person-2 {
          top: 87px;
          right: -27px;
        }

        /* LEFT BOTTOM */

        .person-3 {
          bottom: 82px;
          left: 8px;
        }

        /* RIGHT BOTTOM */

        .person-4 {
          bottom: 82px;
          right: 8px;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 900px) {
          .social-tools-container {
            grid-template-columns: 1fr;

            text-align: center;

            gap: 60px;
          }

          .social-tools-content {
            max-width: 650px;

            margin: 0 auto;
          }

          .social-tools-content p {
            margin-left: auto;
            margin-right: auto;
          }

          .social-tools-orbit-area {
            margin: 0 auto;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {
          .social-tools-section {
            padding: 75px 0 90px;
          }

          .social-tools-container {
            padding: 0 18px;

            gap: 45px;
          }

          .social-tools-content h2 {
            font-size: 28px;
          }

          .social-tools-content p {
            font-size: 14px;
          }

          .social-tools-orbit-area {
            width: 310px;
            height: 310px;
          }

          .orbit-outer {
            width: 270px;
            height: 270px;

            top: 20px;
            left: 20px;
          }

          .orbit-inner {
            width: 178px;
            height: 178px;

            top: 66px;
            left: 66px;
          }

          .orbit-icon {
            width: 48px;
            height: 48px;
          }

          .person {
            width: 48px;
            height: 48px;
          }

          .person-1 {
            top: 70px;
            left: -22px;
          }

          .person-2 {
            top: 70px;
            right: -22px;
          }

          .person-3 {
            bottom: 65px;
            left: 2px;
          }

          .person-4 {
            bottom: 65px;
            right: 2px;
          }

          .orbit-center-text {
            font-size: 20px;
          }

          .linkedin span {
            font-size: 24px;
          }

          .pinterest {
            bottom: -17px;
          }
        }
      `}</style>
    </section>
  );
}

export default SocialMediaTools;