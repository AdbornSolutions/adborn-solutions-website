
import missionImage from "../../assets/images/about/mission-img.webp";

const AboutMissionSection = () => {
  return (
    <section className="about-mission-section">
      <div className="about-mission-container">

        {/* LEFT CONTENT */}
        <div className="about-mission-content">

          <h2>
            What sets us apart? We add the
            <br />
            personal touch to digital.
          </h2>

          <h3>Our Mission and Values</h3>

          <p>
            We strive to deliver innovation with excellence, guided by
            integrity and agility. Our mission is to create meaningful
            impact, fostering growth for clients, communities, and people
            through powerful digital solutions.
          </p>

          <p>
            We believe in innovation, strive for excellence, uphold
            integrity, encourage growth, embrace agility, and create
            lasting impact—driving meaningful change for our clients,
            people, and communities worldwide.
          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div className="about-mission-visual">
          <img
            src={missionImage}
            alt="Our Mission and Values"
          />
        </div>

      </div>

      <style>{`
        .about-mission-section {
          width: 100%;
          min-height: 610px;
          background: #000;
          color: #fff;
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          padding: 85px 0 90px;
        }

        .about-mission-container {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          box-sizing: border-box;
        }

        /* LEFT SIDE */

        .about-mission-content {
          position: relative;
          z-index: 2;
          max-width: 610px;
        }

        .about-mission-content h2 {
          margin: 0 0 30px;
          color: #fff;
          font-family:
            Georgia,
            "Times New Roman",
            serif;
          font-size: 36px;
          line-height: 1.22;
          font-weight: 400;
          letter-spacing: -0.4px;
        }

        .about-mission-content h3 {
          margin: 0 0 12px;
          color: #fff;
          font-family:
            Georgia,
            "Times New Roman",
            serif;
          font-size: 29px;
          line-height: 1.25;
          font-weight: 400;
        }

        .about-mission-content p {
          margin: 0 0 24px;
          max-width: 590px;
          color: #777;
          font-family:
            Arial,
            Helvetica,
            sans-serif;
          font-size: 16px;
          line-height: 1.65;
          font-weight: 400;
        }

        .about-mission-content p:last-child {
          margin-bottom: 0;
        }

        /* RIGHT SIDE */

        .about-mission-visual {
          width: 100%;
          min-height: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .about-mission-visual img {
          width: 100%;
          max-width: 610px;
          height: auto;
          display: block;
          object-fit: contain;
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .about-mission-section {
            padding: 75px 0 80px;
          }

          .about-mission-container {
            grid-template-columns: 1fr;
            gap: 35px;
            max-width: 850px;
          }

          .about-mission-content {
            max-width: 100%;
          }

          .about-mission-content h2 {
            font-size: 34px;
          }

          .about-mission-content h3 {
            font-size: 27px;
          }

          .about-mission-visual {
            min-height: auto;
          }

          .about-mission-visual img {
            max-width: 600px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .about-mission-section {
            padding: 60px 0 65px;
          }

          .about-mission-container {
            padding: 0 22px;
            gap: 30px;
          }

          .about-mission-content h2 {
            font-size: 29px;
            line-height: 1.25;
            margin-bottom: 25px;
          }

          .about-mission-content h3 {
            font-size: 24px;
            margin-bottom: 12px;
          }

          .about-mission-content p {
            font-size: 15px;
            line-height: 1.65;
            margin-bottom: 20px;
          }

          .about-mission-visual {
            min-height: auto;
          }

          .about-mission-visual img {
            width: 100%;
            max-width: 500px;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutMissionSection;