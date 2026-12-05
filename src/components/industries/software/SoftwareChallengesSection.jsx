

import { Quote } from "lucide-react";

import guideImage from "../../../assets/images/marketing-growth-guide.jpg";
import guidePdf from "../../../assets/downloads/marketing-growth-guide.pdf";

function SoftwareChallengesSection() {
  const challenges = [
    "Scaling Products Efficiently",
    "Standing Out in Competitive Markets",
    "Generating High-Quality Leads",
    "Simplifying Complex Messaging",
    "Trusting Software Marketing Partners",
  ];

  return (
    <section className="software-challenges-section">
      <div className="software-challenges-container">

        <h2 className="software-challenges-heading">
          Key Challenges We Solve for
          <br />
          Software Companies
        </h2>

        <div className="software-challenges-content">

          {/* Left Challenges */}
          <div className="software-challenges-list">
            {challenges.map((challenge, index) => (
              <div className="software-challenge-item" key={index}>
                <Quote className="challenge-quote-icon" />
                <span>{challenge}</span>
              </div>
            ))}
          </div>

          {/* Right Guide Card */}
          <div className="software-guide-card">

            <div className="software-guide-content">
              <h3>
                Take Your Business to the
                Next Level in 2026 with a
                Proven Marketing
                Blueprint.
              </h3>

              <div className="software-guide-cta">
                <span>Get the Guide</span>

                <a
                  href={guidePdf}
                  download="Adborn-Marketing-Growth-Guide.pdf"
                  className="software-guide-download"
                >
                  DOWNLOAD
                </a>
              </div>
            </div>

            <div className="software-guide-image-wrapper">
              <img
                src={guideImage}
                alt="A Complete Guide to Scaling Your Business Online"
                className="software-guide-image"
                loading="lazy"
              />
            </div>

          </div>
        </div>
      </div>

      <style>{`
        .software-challenges-section {
          width: 100%;
          position: relative;
          padding: 65px 4.5% 85px;
          background: #000;
          color: #fff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .software-challenges-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
        }

        .software-challenges-heading {
          margin: 0 auto;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 34px;
          font-weight: 400;
          line-height: 1.25;
          text-align: center;
        }

        .software-challenges-content {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          align-items: center;
          gap: 65px;
          width: 100%;
          margin-top: 65px;
        }

        .software-challenges-list {
          display: flex;
          flex-direction: column;
          gap: 34px;
          padding-left: 15px;
        }

        .software-challenge-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #f2f2f2;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.4;
          font-weight: 500;
          transition: transform 0.3s ease, color 0.3s ease;
        }

        .software-challenge-item:hover {
          color: #bca6ff;
          transform: translateX(6px);
        }

        .challenge-quote-icon {
          width: 20px;
          height: 20px;
          min-width: 20px;
          color: #999;
          fill: #999;
          stroke: #999;
          transform: rotate(180deg);
        }

        .software-guide-card {
          width: 100%;
          min-height: 330px;
          padding: 20px;
          display: grid;
          grid-template-columns: 1fr 1.08fr;
          align-items: center;
          gap: 15px;
          background: linear-gradient(
            115deg,
            #9480bd 0%,
            #696bd0 48%,
            #2449ed 100%
          );
          border-radius: 22px;
          box-sizing: border-box;
          overflow: hidden;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .software-guide-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 45px rgba(69, 79, 255, 0.25);
        }

        .software-guide-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-self: stretch;
          padding: 17px 0 30px;
          min-width: 0;
        }

        .software-guide-content h3 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 25px;
          font-weight: 400;
          line-height: 1.28;
        }

        .software-guide-cta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .software-guide-cta span {
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 23px;
          font-weight: 400;
          white-space: nowrap;
          border-bottom: 2px solid rgba(255,255,255,0.8);
          padding-bottom: 7px;
        }

        .software-guide-download {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 44px;
          padding: 0 17px;
          border-radius: 30px;
          background: #fff;
          color: #222;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          white-space: nowrap;
          transition: background 0.3s ease, transform 0.3s ease;
        }

        .software-guide-download:hover {
          background: #eeeaff;
          transform: translateY(-3px);
        }

        .software-guide-image-wrapper {
          width: 100%;
          height: 255px;
          overflow: hidden;
          border-radius: 13px;
          background: rgba(0,0,0,0.15);
        }

        .software-guide-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.4s ease;
        }

        .software-guide-card:hover .software-guide-image {
          transform: scale(1.035);
        }

        @media (max-width: 1000px) {
          .software-challenges-section {
            padding: 65px 35px 75px;
          }

          .software-challenges-content {
            grid-template-columns: 1fr;
            gap: 45px;
            max-width: 750px;
            margin: 50px auto 0;
          }

          .software-challenges-list {
            gap: 25px;
          }

          .software-guide-card {
            min-height: 300px;
          }
        }

        @media (max-width: 600px) {
          .software-challenges-section {
            padding: 55px 20px 65px;
          }

          .software-challenges-heading {
            font-size: 28px;
          }

          .software-challenges-content {
            margin-top: 38px;
            gap: 35px;
          }

          .software-challenges-list {
            padding-left: 0;
            gap: 22px;
          }

          .software-challenge-item {
            font-size: 14px;
          }

          .software-guide-card {
            grid-template-columns: 1fr;
            padding: 18px;
            gap: 20px;
            border-radius: 17px;
          }

          .software-guide-content {
            gap: 25px;
            padding: 5px 0;
          }

          .software-guide-content h3 {
            font-size: 23px;
          }

          .software-guide-cta span {
            font-size: 19px;
          }

          .software-guide-image-wrapper {
            height: 220px;
          }
        }
      `}</style>
    </section>
  );
}

export default SoftwareChallengesSection;
