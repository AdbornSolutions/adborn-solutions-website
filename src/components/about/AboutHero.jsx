import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero-content">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          The smartest digital
          <br />
          expertise, serving you.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          Established in 2015, Adborn Solutions is a global digital
          marketing agency that helps brands build meaningful connections
          with their customers. In a world driven by technology, we bring
          a human touch to digital strategies—and that’s why most of our
          clients stay with us.
          <br />
          Our key to success? We make digital feel personal.
        </motion.p>

        <motion.div
          className="about-hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Link
            to="/contact"
            className="about-book-btn"
          >
            Book Your First Call
          </Link>

          <Link
            to="/OurPeople"
            className="about-meet-btn"
          >
            Meet Adborn Solution
            <span className="about-arrow">→</span>
          </Link>
        </motion.div>

      </div>

      <style>{`
        .about-hero {
          width: 100%;
          min-height: 610px;
          background:
            radial-gradient(
              circle at 50% 50%,
              rgba(91, 32, 255, 0.8) 0%,
              rgba(31, 25, 155, 0.9) 35%,
              rgba(4, 10, 91, 1) 75%
            );
          position: relative;
          overflow: hidden;
          color: #fff;
        }

        .about-hero::before {
          content: "";
          position: absolute;
          top: -180px;
          right: -120px;
          width: 430px;
          height: 430px;
          border-radius: 50%;
          background: rgba(255, 133, 205, 0.75);
          filter: blur(100px);
          pointer-events: none;
        }

        .about-hero::after {
          content: "";
          position: absolute;
          left: -180px;
          bottom: -180px;
          width: 500px;
          height: 350px;
          border-radius: 50%;
          background: rgba(255, 100, 190, 0.55);
          filter: blur(100px);
          pointer-events: none;
        }

        .about-hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 160px 40px 100px;
          box-sizing: border-box;
          text-align: center;
        }

        .about-hero-content h1 {
          margin: 0 auto 30px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 60px;
          line-height: 1.18;
          font-weight: 400;
          letter-spacing: -1.5px;
        }

        .about-hero-content p {
          max-width: 1000px;
          margin: 0 auto;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          line-height: 1.65;
          font-weight: 400;
        }

        .about-hero-buttons {
          margin-top: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 25px;
        }

        .about-book-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 280px;
          height: 64px;
          padding: 0 30px;
          box-sizing: border-box;
          background: rgba(100, 35, 220, 0.65);
          color: #fff;
          text-decoration: none;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 25px;
          font-weight: 400;
          transition:
            background 0.3s ease,
            transform 0.3s ease;
        }

        .about-book-btn:hover {
          background: rgba(120, 50, 240, 0.85);
          transform: translateY(-2px);
        }

        .about-meet-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #fff;
          text-decoration: none;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 20px;
          font-weight: 500;
          transition: opacity 0.3s ease;
        }

        .about-meet-btn:hover {
          opacity: 0.8;
        }

        .about-arrow {
          width: 32px;
          height: 32px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #fff;
          color: #000;
          font-size: 21px;
          line-height: 1;
        }

        @media (max-width: 900px) {
          .about-hero-content {
            padding: 140px 30px 80px;
          }

          .about-hero-content h1 {
            font-size: 48px;
          }

          .about-hero-content p {
            font-size: 16px;
          }
        }

        @media (max-width: 600px) {
          .about-hero {
            min-height: auto;
          }

          .about-hero-content {
            padding: 120px 22px 70px;
          }

          .about-hero-content h1 {
            font-size: 38px;
            line-height: 1.15;
          }

          .about-hero-content p {
            font-size: 15px;
            line-height: 1.6;
          }

          .about-hero-buttons {
            flex-direction: column;
            gap: 20px;
          }

          .about-book-btn {
            width: 100%;
            min-width: 0;
            font-size: 20px;
          }

          .about-meet-btn {
            font-size: 18px;
          }
        }
      `}</style>
    </section>
  );
}

export default AboutHero;