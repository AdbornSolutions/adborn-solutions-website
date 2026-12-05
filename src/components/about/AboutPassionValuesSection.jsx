
import smileImage from "../../assets/images/about/smile.png";
import springImage from "../../assets/images/about/spring.png";

function PassionSection() {
  return (
    <section className="passion-section">
      <div className="passion-container">

        {/* TOP ROW */}
        <div className="passion-top">

          {/* LEFT PURPLE CARD */}
          <div className="passion-card passion-card-purple">
            <h2>
              We Are Passionate About Our Work
            </h2>

            <p>
              Some of us are quiet thinkers, others are bold
              strategists—but what unites us is a shared passion
              for creating work that truly connects. Adborn
              Solutions is the ideal space for creatives, tech
              enthusiasts, and marketing experts to hone their
              skills and unlock their full potential. We’re grateful
              for the freedom to grow, for the strength of our
              team, and for the trust of our clients. We love what
              we do—and we’re exceptional at it.
            </p>
          </div>

          {/* RIGHT WHITE CARD */}
          <div className="passion-card passion-card-white">
            <h2>
              Unwavering Quality, No Exceptions.
            </h2>

            <p>
              Creating impactful assets that our clients trust and
              appreciate is our top priority. That’s why we invest
              the time to think deeply, strategize thoughtfully, and
              experiment boldly. We don’t cut corners or rush the
              process. Our goal is to deliver pixel-perfect visuals
              that capture attention and inspire action. Challenges
              don’t scare us—in our pursuit of excellence, we’re
              ready to move mountains.
            </p>
          </div>

        </div>

        {/* SPRING DECORATION */}
        <div className="spring-wrapper">
          <img
            src={springImage}
            alt=""
            className="spring-image"
          />
        </div>

        {/* BOTTOM ROW */}
        <div className="passion-middle">

          {/* PURPLE CARD */}
          <div className="passion-card passion-card-purple curiosity-card">
            <h2>
              Endless Curiosity, Limitless Possibilities.
            </h2>

            <p>
              We never settle for past achievements. We constantly
              push boundaries and explore new ideas to be the best
              partner our clients can trust. Learning is at the core
              of who we are—it’s essential in our industry. With
              technology evolving every day, staying ahead is the key
              to surprising and delighting our clients. Our process
              begins by deeply understanding our clients’ businesses
              and their audiences’ needs. From there, we uncover
              unique value propositions and craft compelling brand
              stories that make an impact.
            </p>
          </div>

        </div>

        {/* FINAL ROW */}
        <div className="passion-bottom">

          {/* SMILE IMAGE */}
          <div className="smile-area">
            <img
              src={smileImage}
              alt=""
              className="smile-image"
            />
          </div>

          {/* EMPOWER CARD */}
          <div className="empower-card">
            <h2>
              We Believe in Empowering Our Team and Putting People First.
            </h2>

            <p>
              We challenge ourselves to deliver cutting-edge digital
              experiences that set our clients apart. At our core,
              we believe that empowering our people is the key to
              shaping the future. Any process or tool, this belief
              drives everything we do at Adborn Solutions.
            </p>

            <a href="/career">
              Join Us on This Journey!
            </a>
          </div>

        </div>

      </div>

      <style>{`
        .passion-section {
          width: 100%;
          background: #ffffff;
          position: relative;
          height: auto;
          min-height: 900px;
          padding: 80px 0 120px;
          box-sizing: border-box;
          overflow: visible;
        }

        .passion-container {
          width: 100%;
          max-width: 1150px;
          margin: 0 auto;
          padding: 0 40px;
          box-sizing: border-box;
          position: relative;
        }

        /* =========================
           TOP ROW
        ========================= */

        .passion-top {
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          align-items: start;
        }

        .passion-card {
          box-sizing: border-box;
        }

        .passion-card-purple {
          background: #ded9f4;
        }

        .passion-card-white {
          background: #ffffff;
          border: 1px solid #222222;
        }

        .passion-card h2 {
          margin: 0 0 12px;
          color: #111111;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 27px;
          line-height: 1.15;
          font-weight: 400;
        }

        .passion-card p {
          margin: 0;
          color: #111111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.55;
          font-weight: 400;
        }

        .passion-top .passion-card {
          min-height: 315px;
          padding: 28px;
        }

        /* =========================
           SPRING
        ========================= */

        .spring-wrapper {
          position: absolute;
          top: 360px;
          right: 90px;
          width: 180px;
          z-index: 5;
          pointer-events: none;
        }

        .spring-image {
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
        }

        /* =========================
           CURIOSITY CARD
        ========================= */

        .passion-middle {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-top: 45px;
        }

        .curiosity-card {
          width: 700px;
          max-width: 100%;
          min-height: 195px;
          padding: 28px;
          box-sizing: border-box;
        }

        /* =========================
           BOTTOM ROW
        ========================= */

        .passion-bottom {
          width: 100%;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 50px;
          align-items: center;
          margin-top: 38px;
        }

        /* =========================
           SMILE IMAGE
        ========================= */

        .smile-area {
          width: 100%;
          min-height: 260px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .smile-image {
          width: 100%;
          max-width: 530px;
          height: auto;
          display: block;
          object-fit: contain;
        }

        /* =========================
           EMPOWER CARD
        ========================= */

        .empower-card {
          width: 100%;
          min-height: 305px;
          padding: 27px;
          background: #ffffff;
          border: 1px solid #222222;
          box-sizing: border-box;
        }

        .empower-card h2 {
          margin: 0 0 14px;
          color: #111111;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 27px;
          line-height: 1.15;
          font-weight: 400;
        }

        .empower-card p {
          margin: 0;
          color: #111111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.55;
          font-weight: 400;
        }

        .empower-card a {
          display: inline-block;
          margin-top: 18px;
          color: #1769aa;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          text-decoration: underline;
        }

        .empower-card a:hover {
          color: #0b4f82;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 900px) {
          .passion-section {
            min-height: auto;
            padding: 70px 0 100px;
          }

          .passion-container {
            padding: 0 30px;
          }

          .passion-top {
            grid-template-columns: 1fr;
          }

          .passion-top .passion-card {
            min-height: auto;
          }

          .spring-wrapper {
            position: relative;
            top: auto;
            right: auto;
            width: 150px;
            margin: -20px 70px 0 auto;
          }

          .passion-middle {
            margin-top: 25px;
          }

          .passion-bottom {
            grid-template-columns: 1fr;
            gap: 30px;
            margin-top: 40px;
          }

          .smile-area {
            min-height: auto;
          }

          .smile-image {
            max-width: 500px;
          }

          .empower-card {
            min-height: auto;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {
          .passion-section {
            padding: 55px 0 80px;
          }

          .passion-container {
            padding: 0 20px;
          }

          .passion-top {
            gap: 18px;
          }

          .passion-top .passion-card {
            padding: 22px;
          }

          .passion-card h2,
          .empower-card h2 {
            font-size: 23px;
          }

          .passion-card p,
          .empower-card p {
            font-size: 14px;
            line-height: 1.5;
          }

          .spring-wrapper {
            width: 120px;
            margin: -10px 25px 0 auto;
          }

          .passion-middle {
            margin-top: 20px;
          }

          .curiosity-card {
            padding: 22px;
          }

          .passion-bottom {
            margin-top: 30px;
            gap: 25px;
          }

          .smile-area {
            min-height: 180px;
          }

          .smile-image {
            max-width: 400px;
          }

          .empower-card {
            padding: 22px;
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
}

export default PassionSection;
