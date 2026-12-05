import SocialMediaOrbit from "./SocialMediaOrbit";

function SocialMediaHero() {
  return (
    <section className="social-media-hero">
      <div className="social-media-hero-container">

        {/* LEFT CONTENT */}
        <div className="social-media-content">

          <h1>
            Strategic Social Media
            <br />
            Marketing &
          </h1>

          <h2>Management Agency</h2>

          <div className="subscription-text">
            With one simple{" "}
            <a href="#subscription">
              Subscription
            </a>
          </div>

          <p className="hero-description">
            Turn Engagement into Revenue with Strategic Social Media Marketing.
            We specialize in Instagram, LinkedIn,Facebook, YouTube & beyond.
          </p>

          <div className="hero-bottom">

            <a
              href="#free-audit"
              className="audit-button"
            >
              Unlock Your Free Audit
            </a>

            <p className="performance-text">
              Data-powered campaigns, bold creativity, and end-to-end
              <br />
              funnel strategy that’s how we turn social media into performance.
            </p>

          </div>

        </div>

        {/* RIGHT ANIMATION */}
        <div className="social-media-animation">
          <SocialMediaOrbit />
        </div>

      </div>

      <style>{`
        .social-media-hero {
          width: 100%;
          min-height: 650px;

          background: #000;

          color: #fff;

          overflow: hidden;

          position: relative;
        }

        .social-media-hero-container {
          width: 100%;
          max-width: 1440px;

          min-height: 650px;

          margin: 0 auto;

          padding:
            105px 64px
            70px;

          display: grid;

          grid-template-columns:
            minmax(0, 1.05fr)
            minmax(480px, 0.95fr);

          align-items: center;

          gap: 20px;

          box-sizing: border-box;
        }

        /* =========================
           LEFT SIDE
        ========================= */

        .social-media-content {
          max-width: 680px;

          position: relative;

          z-index: 5;
        }

        .social-media-content h1 {
          margin: 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 42px;

          line-height: 1.18;

          font-weight: 400;

          letter-spacing: -0.7px;
        }

        .social-media-content h2 {
          margin:
            22px
            0
            46px;

          color: #19b982;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 42px;

          line-height: 1.15;

          font-weight: 400;

          letter-spacing: -0.5px;
        }

        .subscription-text {
          margin-bottom: 12px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 21px;

          line-height: 1.4;
        }

        .subscription-text a {
          color: #19b982;

          text-decoration: underline;

          text-underline-offset: 2px;

          transition:
            color 0.2s ease;
        }

        .subscription-text a:hover {
          color: #42dca4;
        }

        .hero-description {
          width: 100%;
          max-width: 640px;

          margin:
            0
            0
            34px;

          color: #606060;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 17px;

          line-height: 1.55;

          font-weight: 400;
        }

        .hero-bottom {
          display: flex;

          align-items: center;

          gap: 20px;

          width: 100%;
        }

        .audit-button {
          flex-shrink: 0;

          display: inline-flex;

          align-items: center;

          justify-content: center;

          min-height: 54px;

          padding:
            0
            21px;

          border-radius: 30px;

          background:
            linear-gradient(
              90deg,
              #5c2bda 0%,
              #9876e8 100%
            );

          border: 0;

          color: #fff;

          text-decoration: none;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 18px;

          font-weight: 500;

          white-space: nowrap;

          box-shadow:
            0 0 0 1px rgba(255, 255, 255, 0.08),
            0 8px 25px rgba(89, 42, 218, 0.16);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .audit-button:hover {
          transform: translateY(-2px);

          box-shadow:
            0 10px 30px rgba(110, 70, 255, 0.35);
        }

        .performance-text {
          margin: 0;

          color: #555;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          line-height: 1.5;

          font-weight: 400;
        }

        /* =========================
           RIGHT SIDE
        ========================= */

        .social-media-animation {
          min-height: 520px;

          display: flex;

          align-items: center;

          justify-content: center;

          position: relative;

          transform: translateX(10px);
        }

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 1100px) {
          .social-media-hero-container {
            grid-template-columns:
              minmax(0, 1fr)
              minmax(400px, 0.9fr);

            padding:
              100px 45px
              60px;
          }

          .social-media-content h1,
          .social-media-content h2 {
            font-size: 36px;
          }

          .hero-bottom {
            align-items: flex-start;
          }

          .performance-text {
            font-size: 14px;
          }
        }

        @media (max-width: 850px) {
          .social-media-hero {
            min-height: auto;
          }

          .social-media-hero-container {
            grid-template-columns: 1fr;

            min-height: auto;

            padding:
              100px 30px
              50px;

            gap: 20px;
          }

          .social-media-content {
            max-width: 100%;
          }

          .social-media-animation {
            min-height: 430px;

            transform: none;

            margin-top: -10px;
          }
        }

        @media (max-width: 600px) {
          .social-media-hero-container {
            padding:
              90px 22px
              40px;
          }

          .social-media-content h1,
          .social-media-content h2 {
            font-size: 32px;
          }

          .social-media-content h2 {
            margin-bottom: 35px;
          }

          .subscription-text {
            font-size: 19px;
          }

          .hero-description {
            font-size: 15px;
          }

          .hero-bottom {
            flex-direction: column;

            align-items: flex-start;

            gap: 18px;
          }

          .audit-button {
            font-size: 16px;

            min-height: 50px;
          }

          .social-media-animation {
            min-height: 380px;
          }
        }
      `}</style>
    </section>
  );
}

export default SocialMediaHero;