import { Link } from "react-router-dom";

import dayalShere from "../../assets/images/team/dayal-shere.jpg";
import samad from "../../assets/images/team/samad-p1.webp";
import saurabh from "../../assets/images/team/saurabh-limje.jpg";
import subhodh from "../../assets/images/team/subhodh-manjarkhede.jpg";
import vedanti from "../../assets/images/team/vedanti-mam-p1.webp";
import vibha from "../../assets/images/team/vibha-singh.jpg";

function OurPeopleHero() {
  return (
    <section className="our-people-hero">

      {/* Role Labels */}
      <div className="people-role role-analyst">
        Analyst
      </div>

      <div className="people-role role-developer">
        Web developer
      </div>

      <div className="people-role role-strategist">
        Strategist
      </div>

      {/* Top Left */}
      <div className="people-image image-top-left">
        <img src={dayalShere} alt="Team member" />
      </div>

      {/* Top Right */}
      <div className="people-image image-top-right">
        <img src={vibha} alt="Team member" />
      </div>

      {/* Left */}
      <div className="people-image image-left">
        <img src={samad} alt="Team member" />
      </div>

      {/* Right */}
      <div className="people-image image-right">
        <img src={saurabh} alt="Team member" />
      </div>

      {/* Bottom Left */}
      <div className="people-image image-bottom-left">
        <img src={subhodh} alt="Team member" />
      </div>

      {/* Bottom Right */}
      <div className="people-image image-bottom-right">
        <img src={vedanti} alt="Team member" />
      </div>

      {/* Center */}
      <div className="people-center-content">

        <h1>
          <span>world-class talent</span>
          <br />
          for a borderless market
        </h1>

        <Link
          to="/contact"
          className="people-demo-button"
        >
          Book a demo
        </Link>

      </div>

      <style>{`

        .our-people-hero {
          position: relative;
          width: 100%;
          min-height: 760px;
          background: #000;
          overflow: hidden;
          box-sizing: border-box;
          padding-top: 100px;
        }

        /* CENTER */

        .people-center-content {
          position: absolute;
          top: 330px;
          left: 50%;
          transform: translateX(-50%);
          width: 700px;
          max-width: 80%;
          text-align: center;
          z-index: 5;
        }

        .people-center-content h1 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 58px;
          line-height: 1.05;
          font-weight: 400;
          letter-spacing: -1px;
        }

        .people-center-content h1 span {
          color: #5d3eea;
        }

        /* BOOK DEMO */

        .people-demo-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          margin-top: 120px;

          padding: 12px 22px;

          border-radius: 30px;

          background: linear-gradient(
            135deg,
            #7555f5,
            #5d3eea
          );

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 20px;
          font-weight: 400;

          text-decoration: none;

          cursor: pointer;

          box-shadow:
            0 8px 25px rgba(91, 60, 230, 0.35);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .people-demo-button:hover {
          transform: translateY(-3px);

          box-shadow:
            0 12px 30px rgba(91, 60, 230, 0.5);
        }

        /* IMAGES */

        .people-image {
          position: absolute;

          overflow: hidden;

          border-radius: 20px;

          background: #222;

          z-index: 3;
        }

        .people-image img {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;

          filter: grayscale(100%);
        }

        /* TOP LEFT */

        .image-top-left {
          width: 135px;
          height: 128px;

          top: 180px;
          left: 18.5%;
        }

        /* TOP RIGHT */

        .image-top-right {
          width: 135px;
          height: 128px;

          top: 180px;
          right: 23%;
        }

        /* LEFT */

        .image-left {
          width: 200px;
          height: 218px;

          top: 395px;
          left: 9%;
        }

        /* RIGHT */

        .image-right {
          width: 200px;
          height: 218px;

          top: 395px;
          right: 10%;
        }

        /* BOTTOM LEFT */

        .image-bottom-left {
          width: 225px;
          height: 215px;

          top: 515px;
          left: 26.5%;
        }

        /* BOTTOM RIGHT */

        .image-bottom-right {
          width: 225px;
          height: 215px;

          top: 515px;
          right: 28%;
        }

        /* ROLE LABELS */

        .people-role {
          position: absolute;

          z-index: 6;

          padding: 10px 20px;

          border-radius: 16px;

          background: transparent;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          font-weight: 400;

          white-space: nowrap;
        }

        .role-analyst {
          left: 8.5%;
          top: 307px;

          color: #ff2020;

          border: 2px solid #ff2020;
        }

        .role-developer {
          right: 10%;
          top: 307px;

          color: #a89a9f;

          border: 2px solid #8d7c82;
        }

        .role-strategist {
          right: 15%;
          top: 635px;

          color: #6142e8;

          border: 2px solid #6142e8;
        }

        /* RESPONSIVE */

        @media (max-width: 1200px) {

          .people-center-content h1 {
            font-size: 50px;
          }

          .image-left,
          .image-right {
            width: 180px;
            height: 200px;
          }

          .image-bottom-left,
          .image-bottom-right {
            width: 200px;
            height: 195px;
          }
        }

        @media (max-width: 900px) {

          .our-people-hero {
            min-height: 900px;
          }

          .people-center-content {
            top: 350px;
          }

          .people-center-content h1 {
            font-size: 42px;
          }

          .image-top-left {
            left: 10%;
          }

          .image-top-right {
            right: 10%;
          }

          .image-left {
            left: 5%;
          }

          .image-right {
            right: 5%;
          }

          .image-bottom-left {
            left: 15%;
          }

          .image-bottom-right {
            right: 15%;
          }

          .role-analyst {
            left: 4%;
          }

          .role-developer {
            right: 4%;
          }

          .role-strategist {
            right: 8%;
          }
        }

        @media (max-width: 650px) {

          .our-people-hero {
            min-height: 1000px;
            padding-top: 80px;
          }

          .people-center-content {
            top: 360px;
            width: 90%;
            max-width: 90%;
          }

          .people-center-content h1 {
            font-size: 34px;
            line-height: 1.1;
          }

          .people-demo-button {
            margin-top: 100px;
            font-size: 17px;
          }

          .people-image {
            border-radius: 15px;
          }

          .image-top-left {
            width: 100px;
            height: 100px;
            top: 150px;
            left: 7%;
          }

          .image-top-right {
            width: 100px;
            height: 100px;
            top: 150px;
            right: 7%;
          }

          .image-left {
            width: 135px;
            height: 155px;
            top: 500px;
            left: 4%;
          }

          .image-right {
            width: 135px;
            height: 155px;
            top: 500px;
            right: 4%;
          }

          .image-bottom-left {
            width: 150px;
            height: 150px;
            top: 700px;
            left: 8%;
          }

          .image-bottom-right {
            width: 150px;
            height: 150px;
            top: 700px;
            right: 8%;
          }

          .people-role {
            font-size: 12px;
            padding: 7px 12px;
          }

          .role-analyst {
            left: 3%;
            top: 280px;
          }

          .role-developer {
            right: 3%;
            top: 280px;
          }

          .role-strategist {
            right: 5%;
            top: 870px;
          }
        }

      `}</style>

    </section>
  );
}

export default OurPeopleHero;