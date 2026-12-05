
import { Link } from "react-router-dom";

function ServicesHero() {
  return (
    <section className="services-hero">
      <h1>
        Transform your vision into
        <br />
        reality with our expertise.
      </h1>

      <div className="services-hero-buttons">
        <Link to="/contact" className="services-contact-button">
          Book intro call
        </Link>

        <Link to="/ourpeople" className="services-people-link">
          Meet Adborn Solutions
          <span>→</span>
        </Link>
      </div>

      <style>{`
        .services-hero {
          min-height: 540px;
          width: 100%;
          padding: 120px 20px 80px;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          text-align: center;

          background:
            radial-gradient(
              circle at 50% 78%,
              rgba(102, 0, 255, 0.95) 0%,
              rgba(35, 20, 150, 0.85) 25%,
              rgba(5, 8, 105, 0.95) 55%,
              rgba(0, 0, 0, 1) 100%
            ),
            linear-gradient(
              120deg,
              #02066b 0%,
              #080b78 45%,
              #ff9bd0 100%
            );

          background-blend-mode: screen;
        }

        .services-hero h1 {
          max-width: 900px;
          margin: 0;

          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(44px, 5vw, 68px);
          line-height: 1.12;
          font-weight: 400;
          letter-spacing: -1px;
        }

        .services-hero-buttons {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 25px;
          margin-top: 50px;
        }

        .services-contact-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          border: none;
          outline: none;

          background: #5630d5;
          color: #ffffff;

          padding: 14px 62px;

          font-size: 20px;
          font-family: Arial, Helvetica, sans-serif;

          text-decoration: none;
          cursor: pointer;
        }

        .services-people-link {
          display: flex;
          align-items: center;

          color: #ffffff;
          text-decoration: none;

          font-size: 20px;
          font-family: Arial, Helvetica, sans-serif;
        }

        .services-people-link span {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          width: 36px;
          height: 36px;

          margin-left: 7px;

          border-radius: 50%;

          background: #ffffff;
          color: #000000;

          font-size: 20px;
        }

        @media (max-width: 768px) {
          .services-hero {
            min-height: 500px;
            padding: 110px 20px 70px;
          }

          .services-hero h1 {
            font-size: 42px;
            line-height: 1.15;
          }

          .services-hero-buttons {
            flex-direction: column;
            gap: 20px;
            margin-top: 40px;
          }

          .services-contact-button {
            padding: 13px 45px;
            font-size: 18px;
          }

          .services-people-link {
            font-size: 18px;
          }
        }

        @media (max-width: 480px) {
          .services-hero h1 {
            font-size: 36px;
          }
        }
      `}</style>
    </section>
  );
}

export default ServicesHero;
