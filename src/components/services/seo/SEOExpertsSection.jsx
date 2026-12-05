
import { Link } from "react-router-dom";
import { Search, Network } from "lucide-react";

import sanjana from "../../../assets/images/sanjana-shah.jpg";
import saurabh from "../../../assets/images/saurabh-limje.jpg";
import sayali from "../../../assets/images/sayali-kohad.jpg";

function SEOExpertsSection() {
  return (
    <section className="seo-experts-section">

      <div className="seo-experts-container">

        {/* LEFT CONTENT */}
        <div className="seo-experts-content">

          <h2>
            SEO Specialists Aligned to Your Growth
          </h2>

          <p>
            A full roster of SEO experts, strategically allocated
            for maximum impact, included in a transparent monthly
            plan — engineered to drive measurable growth without
            the overhead of in-house hiring.
          </p>

          <Link to="/contact" className="seo-experts-button">
            Get free consultancy
          </Link>

        </div>


        {/* RIGHT ORBIT GRAPHIC */}
        <div className="seo-orbit-area">

          {/* OUTER ORBIT */}
          <div className="seo-orbit seo-orbit-outer">

            {/* TOP TOOL LOGO */}
            <div className="seo-orbit-node seo-tool-node seo-tool-one">
              <Search size={39} strokeWidth={2.5} />
            </div>

            {/* LEFT TEAM MEMBER */}
            <div className="seo-orbit-node seo-profile-node seo-profile-one">
              <img src={saurabh} alt="SEO specialist" />
            </div>

            {/* RIGHT UPPER TEAM MEMBER */}
            <div className="seo-orbit-node seo-profile-node seo-profile-two">
              <img src={sanjana} alt="SEO specialist" />
            </div>

            {/* RIGHT LOWER TEAM MEMBER */}
            <div className="seo-orbit-node seo-profile-node seo-profile-three">
              <img src={sayali} alt="SEO specialist" />
            </div>

            {/* BOTTOM LEFT TOOL LOGO */}
            <div className="seo-orbit-node seo-tool-node seo-tool-two">
              <Network size={39} strokeWidth={2.5} />
            </div>

          </div>


          {/* INNER ORBIT */}
          <div className="seo-orbit seo-orbit-inner">

            {/* TOP LEFT LOGO */}
            <div className="seo-orbit-node seo-tool-node seo-tool-three">
              <span className="seo-tool-letter">m</span>
            </div>

            {/* BOTTOM RIGHT LOGO */}
            <div className="seo-orbit-node seo-tool-node seo-tool-four">
              <span className="seo-tool-letter seo-tool-orange">a</span>
            </div>

          </div>


          {/* CENTRE TEXT */}
          <div className="seo-orbit-center">
            <h3>
              Tools
              <br />
              we
              <br />
              used
            </h3>
          </div>

        </div>

      </div>


      <style>{`

        /* =====================================
           MAIN SECTION
        ===================================== */

        .seo-experts-section {
          width: 100%;
          min-height: 580px;
          background: #000000;
          color: #ffffff;
          padding: 65px 0;
          box-sizing: border-box;
          overflow: hidden;
        }

        .seo-experts-container {
          width: 100%;
          max-width: 1350px;
          min-height: 450px;
          margin: 0 auto;
          padding: 0 30px;

          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 40px;

          box-sizing: border-box;
        }


        /* =====================================
           LEFT CONTENT
        ===================================== */

        .seo-experts-content {
          width: 100%;
          max-width: 650px;
        }

        .seo-experts-content h2 {
          margin: 0 0 12px;
          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;

          font-size: 40px;
          line-height: 1.25;
          font-weight: 400;
        }

        .seo-experts-content p {
          margin: 0 0 17px;
          color: #777777;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 20px;
          line-height: 1.55;
          font-weight: 400;
        }


        /* =====================================
           CONTACT BUTTON
        ===================================== */

        .seo-experts-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          padding: 13px 29px;
          border-radius: 50px;

          background: linear-gradient(
            90deg,
            #5c36d6,
            #9564ed
          );

          color: #ffffff;
          text-decoration: none;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          font-weight: 500;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .seo-experts-button:hover {
          transform: translateY(-3px);

          box-shadow:
            0 8px 25px rgba(117, 97, 216, 0.35);
        }


        /* =====================================
           ORBIT AREA
        ===================================== */

        .seo-orbit-area {
          position: relative;

          width: 100%;
          max-width: 500px;

          aspect-ratio: 1 / 1;

          margin: 0 auto;

          display: flex;
          align-items: center;
          justify-content: center;
        }


        /* =====================================
           ORBIT CIRCLES
        ===================================== */

        .seo-orbit {
          position: absolute;

          border: 2px solid rgba(255, 255, 255, 0.85);
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          box-sizing: border-box;
        }

        /* OUTER CIRCLE */

        .seo-orbit-outer {
          width: 84%;
          height: 84%;

          top: 8%;
          left: 8%;

          animation: seoOrbitRotate 35s linear infinite;
        }

        /* INNER CIRCLE */

        .seo-orbit-inner {
          width: 57%;
          height: 57%;

          top: 21.5%;
          left: 21.5%;

          animation: seoOrbitRotateReverse 27s linear infinite;
        }


        /* =====================================
           ORBIT ROTATION
        ===================================== */

        @keyframes seoOrbitRotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes seoOrbitRotateReverse {
          from {
            transform: rotate(360deg);
          }

          to {
            transform: rotate(0deg);
          }
        }


        /* =====================================
           ORBIT NODES
        ===================================== */

        .seo-orbit-node {
          position: absolute;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;
          box-sizing: border-box;
        }


        /* =====================================
           TOOL LOGOS
        ===================================== */

        .seo-tool-node {
          width: 74px;
          height: 74px;

          background: #ffffff;
          color: #000000;

          border: 3px solid #ffffff;
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;
        }

        .seo-tool-letter {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 43px;
          font-weight: 800;
          color: #111111;
        }

        .seo-tool-orange {
          color: #e99b00;
          font-size: 49px;
        }


        /* =====================================
           OUTER ORBIT TOOL POSITIONS
        ===================================== */

        .seo-tool-one {
          top: -27px;
          left: 50%;
          transform: translateX(-50%);
        }

        .seo-tool-two {
          bottom: -27px;
          left: 20%;
          transform: translateX(-50%);
        }


        /* =====================================
           INNER ORBIT TOOL POSITIONS
        ===================================== */

        .seo-tool-three {
          top: -27px;
          left: 25%;
          transform: translateX(-50%);
        }

        .seo-tool-four {
          bottom: -27px;
          left: 75%;
          transform: translateX(-50%);
        }


        /* =====================================
           TEAM MEMBER IMAGES
        ===================================== */

        .seo-profile-node {
          position: absolute;

          width: 74px;
          height: 74px;

          border-radius: 50%;
          overflow: hidden;

          background: #777777;
          border: none;
        }

        .seo-profile-node img {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;
          object-position: center;

          border-radius: 50%;
        }


        /* =====================================
           KEEP PHOTOS UPRIGHT
        ===================================== */

        .seo-profile-node {
          animation: seoKeepPhotoUpright 35s linear infinite;
        }

        @keyframes seoKeepPhotoUpright {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(-360deg);
          }
        }


        /* =====================================
           TEAM MEMBER POSITIONS
        ===================================== */

        .seo-profile-one {
          top: 34%;
          left: -37px;
        }

        .seo-profile-two {
          top: 34%;
          right: -37px;
        }

        .seo-profile-three {
          top: 68%;
          right: -37px;
        }


        /* =====================================
           CENTRE TEXT
        ===================================== */

        .seo-orbit-center {
          position: absolute;
          z-index: 5;

          display: flex;
          align-items: center;
          justify-content: center;

          text-align: center;
          pointer-events: none;
        }

        .seo-orbit-center h3 {
          margin: 0;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 35px;
          line-height: 1.15;
          font-weight: 700;
        }


        /* =====================================
           TABLET
        ===================================== */

        @media (max-width: 900px) {

          .seo-experts-section {
            padding: 60px 0;
          }

          .seo-experts-container {
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            padding: 0 22px;
          }

          .seo-experts-content h2 {
            font-size: 32px;
          }

          .seo-experts-content p {
            font-size: 16px;
          }

          .seo-experts-button {
            font-size: 15px;
            padding: 12px 23px;
          }

          .seo-orbit-area {
            max-width: 400px;
          }

          .seo-tool-node,
          .seo-profile-node {
            width: 60px;
            height: 60px;
          }

          .seo-tool-node svg {
            width: 28px;
            height: 28px;
          }

          .seo-tool-one,
          .seo-tool-three {
            top: -22px;
          }

          .seo-tool-two,
          .seo-tool-four {
            bottom: -22px;
          }

          .seo-profile-one {
            left: -30px;
          }

          .seo-profile-two,
          .seo-profile-three {
            right: -30px;
          }

          .seo-orbit-center h3 {
            font-size: 29px;
          }
        }


        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 650px) {

          .seo-experts-section {
            padding: 55px 0 65px;
          }

          .seo-experts-container {
            grid-template-columns: 1fr;
            gap: 45px;
            padding: 0 22px;
          }

          .seo-experts-content {
            max-width: 100%;
            text-align: left;
          }

          .seo-experts-content h2 {
            font-size: 30px;
            line-height: 1.25;
          }

          .seo-experts-content p {
            font-size: 15px;
            line-height: 1.6;
          }

          .seo-experts-button {
            font-size: 15px;
            padding: 12px 23px;
          }

          .seo-orbit-area {
            width: 100%;
            max-width: 390px;
          }

          .seo-tool-node,
          .seo-profile-node {
            width: 52px;
            height: 52px;
          }

          .seo-tool-node svg {
            width: 27px;
            height: 27px;
          }

          .seo-tool-letter {
            font-size: 35px;
          }

          .seo-tool-orange {
            font-size: 40px;
          }

          .seo-tool-one,
          .seo-tool-three {
            top: -20px;
          }

          .seo-tool-two,
          .seo-tool-four {
            bottom: -20px;
          }

          .seo-profile-one {
            left: -26px;
          }

          .seo-profile-two,
          .seo-profile-three {
            right: -26px;
          }

          .seo-orbit-center h3 {
            font-size: 28px;
          }
        }


        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {

          .seo-experts-container {
            padding: 0 17px;
          }

          .seo-experts-content h2 {
            font-size: 26px;
          }

          .seo-experts-content p {
            font-size: 14px;
          }

          .seo-orbit-area {
            max-width: 320px;
          }

          .seo-tool-node,
          .seo-profile-node {
            width: 48px;
            height: 48px;
          }

          .seo-orbit-center h3 {
            font-size: 24px;
          }
        }


        /* =====================================
           ACCESSIBILITY
        ===================================== */

        @media (prefers-reduced-motion: reduce) {

          .seo-orbit-outer,
          .seo-orbit-inner,
          .seo-profile-node {
            animation: none;
          }
        }

      `}</style>

    </section>
  );
}

export default SEOExpertsSection;
