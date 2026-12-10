
import { motion } from "framer-motion";
import heroBg from "../../assets/images/hero-bg.png";

const HeroSection = () => {
  return (
    <section className="hero-section">

      {/* MAIN BACKGROUND IMAGE */}
      <div className="hero-visual">
        <img src={heroBg} alt="Adborn Innovation" />
      </div>

      <div className="hero-content">

        {/* LEFT TITLE */}
        <motion.div
          className="hero-title"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>
            Impact through
            <br />
            innovation.
          </h1>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <p>
            “Design, development, content, and ads — everything
            <br className="desktop-break" />
            your brand needs in one powerful package, delivered
            <br className="desktop-break" />
            by a global leader committed to driving real Impact
            <br className="desktop-break" />
            through Innovation.”
          </p>
        </motion.div>

        {/* BOTTOM LINE + BUTTON */}
        <div className="hero-bottom">

          {/* HALF WHITE LINE — NO ARROW */}
          <div className="hero-line"></div>

          {/* CONSULTATION BUTTON */}
          <motion.a
            href="/contact"
            className="consultation-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            BOOK A CONSULTATION
            <span></span>
          </motion.a>

        </div>

      </div>

      <style>{`

        /* =========================================
           HERO SECTION
        ========================================= */

        .hero-section {
          position: relative;
          width: 100%;
          min-height: 680px;

          background: #000;
          overflow: hidden;

          color: #fff;
        }


        /* =========================================
           MAIN IMAGE
        ========================================= */

        .hero-visual {
          position: absolute;

          top: 0;
          left: 50%;

          transform: translateX(-50%);

          width: 900px;
          height: 650px;

          z-index: 0;

          overflow: hidden;
        }

        .hero-visual img {
          width: 100%;
          height: 100%;

          object-fit: cover;
          object-position: center;

          display: block;
        }

        @media (min-width: 1101px) {
          .hero-visual {
            width: 1150px;
            height: 720px;
          }

          .hero-visual img {
            animation: hero-background-motion 9s ease-in-out infinite;
          }

          @keyframes hero-background-motion {
            0%, 100% {
              transform: scale(1) translateY(0);
            }

            50% {
              transform: scale(1.035) translateY(-6px);
            }
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-visual img {
            animation: none !important;
          }
        }


        /* =========================================
           CONTENT WRAPPER
        ========================================= */

        .hero-content {
          position: relative;
          z-index: 2;

          width: 100%;
          max-width: 1280px;

          min-height: 680px;

          margin: 0 auto;

          padding: 120px 45px 80px;

          display: grid;

          grid-template-columns: 48% 52%;
          grid-template-rows: auto 1fr auto;

          align-items: start;
        }


        /* =========================================
           LEFT TITLE
        ========================================= */

        .hero-title {
          grid-column: 1;
          grid-row: 1 / 3;

          align-self: start;

          padding-top: 70px;
        }

        .hero-title h1 {
          margin: 0;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 58px;
          font-weight: 500;

          line-height: 1.12;

          letter-spacing: -1.5px;

          max-width: 520px;
        }


        /* =========================================
           RIGHT TEXT
        ========================================= */

        .hero-right {
          grid-column: 2;
          grid-row: 1;

          padding-top: 135px;
          padding-left: 20px;
        }

        .hero-right p {
          margin: 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 25px;

          font-weight: 400;

          line-height: 1.55;

          letter-spacing: -0.3px;

          max-width: 620px;
        }


        /* =========================================
           BOTTOM LINE + BUTTON
        ========================================= */

        .hero-bottom {
          grid-column: 1 / 3;
          grid-row: 3;

          width: 100%;

          display: flex;
          align-items: center;

          margin-top: 30px;
        }


        /* =========================================
           LEFT HALF WHITE LINE
        ========================================= */

        .hero-line {
          position: relative;

          height: 2px;

          /*
            Line will take the remaining space
            before the button.
          */
          flex: 1;

          background: #fff;

          display: block;
        }


        /* =========================================
           CONSULTATION BUTTON
        ========================================= */

        .consultation-btn {
          flex-shrink: 0;

          width: 610px;
          height: 70px;

          margin-left: 25px;

          border-radius: 40px;

          border: 2px solid rgba(255, 255, 255, 0.65);

          background:
            linear-gradient(
              100deg,
              rgba(194, 201, 238, 0.72),
              rgba(100, 105, 181, 0.85)
            );

          box-shadow:
            0 0 22px rgba(122, 139, 255, 0.35),
            inset 0 0 20px rgba(255, 255, 255, 0.12);

          color: #fff;

          text-decoration: none;

          display: flex;

          align-items: center;
          justify-content: center;

          gap: 12px;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 27px;

          font-weight: 700;

          letter-spacing: 0;

          white-space: nowrap;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }


        /* BUTTON ARROW ONLY */
        .consultation-btn span {
          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 31px;

          font-weight: 400;

          line-height: 1;
        }


        .consultation-btn:hover {
          box-shadow:
            0 0 30px rgba(122, 139, 255, 0.55),
            inset 0 0 25px rgba(255, 255, 255, 0.15);
        }


        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 1100px) {

          .hero-content {
            padding-left: 35px;
            padding-right: 35px;
          }

          .hero-visual {
            width: 820px;
          }

          .hero-title h1 {
            font-size: 50px;
          }

          .hero-right p {
            font-size: 21px;
          }

          .consultation-btn {
            width: 500px;
            font-size: 23px;
          }

        }


        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 768px) {

          .hero-section {
            min-height: 760px;
          }

          .hero-visual {
            width: 100%;
            height: 650px;

            left: 50%;
            top: 20px;

            transform: translateX(-50%);
          }

          .hero-content {
            min-height: 760px;

            display: flex;
            flex-direction: column;

            padding: 90px 25px 50px;
          }

          .hero-title {
            padding-top: 20px;

            width: 100%;
          }

          .hero-title h1 {
            font-size: 42px;

            line-height: 1.1;

            letter-spacing: -1px;
          }

          .hero-right {
            padding: 60px 0 0 0;

            width: 100%;
          }

          .hero-right p {
            font-size: 18px;

            line-height: 1.5;

            max-width: 100%;
          }

          .desktop-break {
            display: none;
          }


          /* MOBILE LINE */
          .hero-bottom {
            width: 100%;

            margin-top: 50px;

            flex-direction: column;

            align-items: stretch;
          }

          .hero-line {
            width: 100%;

            flex: none;

            height: 2px;
          }


          /* MOBILE BUTTON */
          .consultation-btn {
            width: 100%;

            height: 62px;

            margin-left: 0;

            margin-top: 28px;

            font-size: 20px;
          }

          .consultation-btn span {
            font-size: 26px;
          }

        }


        /* =========================================
           SMALL MOBILE
        ========================================= */

        @media (max-width: 480px) {

          .hero-section {
            min-height: 720px;
          }

          .hero-content {
            padding: 75px 20px 40px;
          }

          .hero-title h1 {
            font-size: 36px;
          }

          .hero-right {
            padding-top: 45px;
          }

          .hero-right p {
            font-size: 16px;
          }

          .consultation-btn {
            height: 58px;

            font-size: 17px;
          }

          .consultation-btn span {
            font-size: 23px;
          }

        }

      `}</style>
    </section>
  );
};

export default HeroSection;