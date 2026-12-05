
import { Link } from "react-router-dom";

import sanjayFlorist from "../../assets/images/ourpeople/client-logos/sanjay-florist.jpg";
import hackers from "../../assets/images/ourpeople/client-logos/hackers.jpg";
import artiAgencies from "../../assets/images/ourpeople/client-logos/arti-agencies.jpg";
import formFunction from "../../assets/images/ourpeople/client-logos/form-and-function.jpg";
import homiance from "../../assets/images/ourpeople/client-logos/homiance.jpg";
import miniMiracles from "../../assets/images/ourpeople/client-logos/mini-miracles.jpg";

import beyondEmployee from "../../assets/images/ourpeople/client-logos/beyond-employee.jpg";
import vastuvann from "../../assets/images/ourpeople/client-logos/vastuvann.jpg";
import raSolution from "../../assets/images/ourpeople/client-logos/ra-solution.jpg";
import chandrika from "../../assets/images/ourpeople/client-logos/chandrika-ceramics.jpg";
import humThreads from "../../assets/images/ourpeople/client-logos/hum-threads.png";

import bansalClasses from "../../assets/images/ourpeople/client-logos/bansal-classes.png";
import supremeDecor from "../../assets/images/ourpeople/client-logos/supreme-decor.png";
import keautyBeauty from "../../assets/images/ourpeople/client-logos/keauty-beauty.png";
import crl from "../../assets/images/ourpeople/client-logos/crl.png";

function OurPeopleSection() {
  const logoRows = [
    [
      { image: sanjayFlorist, name: "Sanjay Florist" },
      { image: hackers, name: "Hackers" },
      { image: artiAgencies, name: "Arti Agencies" },
      { image: formFunction, name: "Form & Function" },
      { image: homiance, name: "Homiance" },
      { image: miniMiracles, name: "Mini Miracles" },
    ],
    [
      { image: beyondEmployee, name: "Beyond Employee" },
      { image: vastuvann, name: "Vastuvann" },
      { image: raSolution, name: "RA Solution" },
      { image: chandrika, name: "Chandrika Ceramics" },
      { image: humThreads, name: "Hum Threads" },
      { image: hackers, name: "Hackers" },
    ],
    [
      { image: bansalClasses, name: "Bansal Classes" },
      { image: supremeDecor, name: "The Supreme Decor" },
      { image: keautyBeauty, name: "Keauty Beauty" },
      { image: crl, name: "CRL" },
      { image: hackers, name: "Hackers" },
      { image: artiAgencies, name: "Arti Agencies" },
    ],
  ];

  return (
    <section className="our-people-content">

      {/* CONTENT CARDS */}
      <div className="people-story-container">

        <article className="people-story-card people-card-one">
          <h2>Our Work Speaks Our Passion</h2>

          <p>
            We’re a vibrant collective of creators, strategists,
            and innovators united by a relentless passion for
            delivering extraordinary work that resonates deeply.
            Driven by gratitude for our exceptional team, valued
            clients, and boundless creative freedom, we transform
            every project into a masterpiece of unparalleled
            excellence.
          </p>

          <Link to="/contact" className="people-story-link">
            Discover Our Services:
            <span>→</span>
          </Link>
        </article>

        <article className="people-story-card people-card-two">
          <h2>Consistency in Quality, Without Exception</h2>

          <p>
            Crafting impactful assets our clients trust is our
            utmost priority. We invest time to strategize,
            innovate, and refine, never rushing the process.
            Our goal is to deliver flawless, attention-grabbing
            visuals that inspire action. Embracing every challenge,
            we relentlessly pursue excellence, ready to conquer
            any obstacle in our quest for perfection.
          </p>

          <Link to="/contact" className="people-story-link">
            Discover Our Services:
            <span>→</span>
          </Link>
        </article>

        <article className="people-story-card people-card-three">
          <h2>Our Curiosity Fuels Excellence</h2>

          <p>
            At Adborn Solutions, we never settle for past
            achievements. Constantly pushing boundaries and
            experimenting, we strive to be the ultimate partner
            for our clients. Learning is woven into our DNA,
            essential in an industry where technology evolves
            daily. To captivate and inspire, we stay ahead of
            trends, diving deep into our clients’ businesses and
            their audiences’ desires. From uncovering core value
            propositions to crafting compelling brand narratives,
            our work delivers impact with precision.
          </p>

          <Link to="/contact" className="people-story-link">
            Unveiling the Latest
            <span>→</span>
          </Link>
        </article>

        {/* SPRING DECORATION */}
        <div className="people-spring-decoration" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        {/* SMILEY ILLUSTRATION */}
        <div className="people-smile-illustration" aria-hidden="true">
          <div className="smile-circle circle-one" />
          <div className="smile-circle circle-two" />

          <div className="smile-face">
            <span className="smile-eye eye-one" />
            <span className="smile-eye eye-two" />
            <span className="smile-mouth" />
          </div>

          <div className="smile-circle circle-four" />
        </div>

        <article className="people-story-card people-card-four">
          <h2>We Value People First and Uplift Our Team</h2>

          <p>
            We deliver forward-thinking digital experiences for
            our clients. By empowering our people, we drive
            innovation and shape the future. More than any process
            or tool, our people-first approach defines how we work.
          </p>

          <Link to="/contact" className="people-story-link people-welcome-link">
            Welcome Aboard
            <span>→</span>
          </Link>
        </article>

      </div>

      {/* CLIENT LOGOS */}
      <section className="people-clients-section">
        <div className="people-clients-container">

          <h2 className="people-clients-heading">
            Become a part of our satisfied client family.
          </h2>

          <div className="people-clients-rows">
            {logoRows.map((row, rowIndex) => (
              <div className="people-clients-row" key={rowIndex}>
                {row.map((logo, index) => (
                  <div
                    className="people-client-logo"
                    key={`${logo.name}-${rowIndex}-${index}`}
                  >
                    <img
                      src={logo.image}
                      alt={logo.name}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>

        </div>
      </section>

      <style>{`
        .our-people-content,
        .our-people-content * {
          box-sizing: border-box;
        }

        .our-people-content {
          width: 100%;
          background: #fff;
          color: #111;
          overflow: hidden;
          padding-top: 85px;
        }

        /* STORY CARDS */

        .people-story-container {
          position: relative;
          width: 100%;
          max-width: 1100px;
          min-height: 650px;
          margin: 0 auto;
          padding: 0 30px;
        }

        .people-story-card {
          position: relative;
          z-index: 2;
          padding: 30px;
        }

        .people-story-card h2 {
          margin: 0 0 10px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 27px;
          line-height: 1.25;
          font-weight: 400;
          color: #111;
        }

        .people-story-card p {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15.5px;
          line-height: 1.57;
          font-weight: 400;
          color: #171717;
        }

        .people-card-one {
          position: relative;
          width: 42%;
          min-height: 318px;
          margin-left: 0;
          background: #e1dcf2;
          border-radius: 12px 0 12px 0;
        }

        .people-card-two {
          width: 57%;
          min-height: 270px;
          margin: -240px 0 0 auto;
          background: #fff;
          border: 1px solid #111;
          border-radius: 13px 0 13px 0;
        }

        .people-card-three {
          width: 72%;
          min-height: 225px;
          margin: 45px 0 0 6%;
          background: #e1dcf2;
          border-radius: 12px 0 12px 0;
        }

        .people-card-four {
          width: 35%;
          min-height: 275px;
          margin: -185px 0 0 auto;
          background: #fff;
          border: 1px solid #111;
          border-radius: 13px 0 13px 0;
        }

        .people-story-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: 17px;
          color: #111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          font-weight: 700;
          text-decoration: none;
        }

        .people-story-link span {
          width: 30px;
          height: 30px;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          border-radius: 50%;
          background: #5427bd;
          color: #fff;
          font-size: 23px;
          font-weight: 400;
          transition: transform .3s ease, background .3s ease;
        }

        .people-story-link:hover span {
          transform: translateX(5px);
          background: #7a4ce4;
        }

        .people-welcome-link {
          justify-content: flex-end;
          width: 100%;
          margin-top: 22px;
        }

        .people-welcome-link span {
          width: 42px;
          height: 42px;
          font-size: 28px;
        }

        /* SPRING */

        .people-spring-decoration {
          position: absolute;
          z-index: 3;
          top: 390px;
          right: 7%;
          width: 190px;
          height: 100px;
          pointer-events: none;
        }

        .people-spring-decoration span {
          position: absolute;
          left: 0;
          width: 100%;
          height: 35px;
          border: 1.5px solid #555;
          border-radius: 50%;
        }

        .people-spring-decoration span:nth-child(1) {
          top: 0;
        }

        .people-spring-decoration span:nth-child(2) {
          top: 15px;
        }

        .people-spring-decoration span:nth-child(3) {
          top: 30px;
        }

        .people-spring-decoration span:nth-child(4) {
          top: 45px;
        }

        /* SMILE */

        .people-smile-illustration {
          position: relative;
          width: 58%;
          height: 250px;
          margin: 25px 0 0 0;
        }

        .smile-circle {
          position: absolute;
          top: 25px;
          width: 185px;
          height: 185px;
          border: 2px solid #111;
          border-radius: 50%;
        }

        .circle-one {
          left: 0;
        }

        .circle-two {
          left: 130px;
        }

        .circle-four {
          left: 390px;
        }

        .smile-face {
          position: absolute;
          z-index: 2;
          top: 25px;
          left: 260px;
          width: 185px;
          height: 185px;
          border: 2px solid #111;
          border-radius: 50%;
          background: #fff;
        }

        .smile-eye {
          position: absolute;
          top: 34px;
          width: 27px;
          height: 54px;
          border-radius: 50%;
          background: #000;
        }

        .eye-one {
          left: 45px;
        }

        .eye-two {
          right: 45px;
        }

        .smile-mouth {
          position: absolute;
          left: 36px;
          bottom: 27px;
          width: 110px;
          height: 55px;
          border-bottom: 2px solid #111;
          border-radius: 0 0 70px 70px;
        }

        /* CLIENT LOGOS */

        .people-clients-section {
          width: 100%;
          padding: 85px 0 75px;
          background: #fff;
        }

        .people-clients-container {
          width: 100%;
          max-width: 1160px;
          margin: 0 auto;
          padding: 0 35px;
        }

        .people-clients-heading {
          margin: 0 0 55px;
          text-align: center;
          color: #111;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 30px;
          line-height: 1.3;
          font-weight: 700;
        }

        .people-clients-rows {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        .people-clients-row {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          align-items: center;
          justify-items: center;
          gap: 25px;
        }

        .people-client-logo {
          width: 100%;
          height: 95px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform .3s ease;
        }

        .people-client-logo img {
          display: block;
          width: 100%;
          max-width: 150px;
          height: 85px;
          object-fit: contain;
          object-position: center;
          transition: transform .3s ease;
        }

        .people-client-logo:hover {
          transform: translateY(-5px);
        }

        .people-client-logo:hover img {
          transform: scale(1.07);
        }

        /* TABLET */

        @media (max-width: 900px) {
          .people-story-container {
            min-height: auto;
            padding: 0 35px 60px;
          }

          .people-card-one {
            width: 48%;
          }

          .people-card-two {
            width: 58%;
            margin-top: -170px;
          }

          .people-card-three {
            width: 75%;
          }

          .people-card-four {
            width: 43%;
            margin-top: -130px;
          }

          .people-smile-illustration {
            transform: scale(.75);
            transform-origin: top left;
            margin-bottom: -45px;
          }

          .people-spring-decoration {
            right: 5%;
          }

          .people-clients-row {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .our-people-content {
            padding-top: 45px;
          }

          .people-story-container {
            display: flex;
            flex-direction: column;
            gap: 22px;
            padding: 0 20px 30px;
          }

          .people-story-card,
          .people-card-one,
          .people-card-two,
          .people-card-three,
          .people-card-four {
            width: 100%;
            min-height: auto;
            margin: 0;
            padding: 24px;
            border-radius: 10px;
          }

          .people-story-card h2 {
            font-size: 23px;
          }

          .people-story-card p {
            font-size: 14px;
            line-height: 1.6;
          }

          .people-story-link {
            font-size: 15px;
          }

          .people-spring-decoration {
            display: none;
          }

          .people-smile-illustration {
            width: 100%;
            height: 180px;
            margin: 5px 0;
            transform: scale(.55);
            transform-origin: top left;
          }

          .people-clients-section {
            padding: 45px 0 55px;
          }

          .people-clients-container {
            padding: 0 18px;
          }

          .people-clients-heading {
            margin-bottom: 30px;
            font-size: 23px;
          }

          .people-clients-rows {
            gap: 18px;
          }

          .people-clients-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 15px;
          }

          .people-client-logo {
            height: 75px;
          }

          .people-client-logo img {
            max-width: 135px;
            height: 70px;
          }
        }
      `}</style>

    </section>
  );
}

export default OurPeopleSection;
