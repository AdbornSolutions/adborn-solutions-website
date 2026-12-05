
import { Link } from "react-router-dom";

function SoftwareHero() {
  const reviews = [
    {
      text: "Their deep industry knowledge and strategic approach helped us reach the right audience.",
    },
    {
      text: "They quickly understood our goals and created a strategy aligned with our business.",
    },
    {
      text: "Their expertise in our brand and industry made a real difference to our growth.",
    },
  ];

  return (
    <section className="software-hero">

      {/* HERO CONTENT */}
      <div className="software-hero-content">

        <p className="software-eyebrow">
          Unlock Your Software's Potential with
        </p>

        <h1>
          <span className="software-heading-white">
            Fast, Data-Driven
          </span>

          <span className="software-heading-gradient">
            software success with our premium,
          </span>

          <span className="software-heading-white">
            flexible, and tailored subscription
          </span>
        </h1>

        <p className="software-description">
          Tailored strategies to scale software companies,
          <br className="software-desktop-break" />
          maximize ROI, and surpass competitors.
        </p>

        <Link to="/contact" className="software-cta">
          START YOUR FREE CONSULTATION.
        </Link>

      </div>

      {/* REVIEW CARDS */}
      <div className="software-reviews">

        {reviews.map((review, index) => (
          <div className="software-review-card" key={index}>

            <div className="software-review-rating">

              <div className="software-review-logo">
                <span>A</span>
              </div>

              <strong>5.0</strong>

              <span className="software-star">★</span>

            </div>

            <p>{review.text}</p>

          </div>
        ))}

      </div>

      <style>{`

        .software-hero {
          position: relative;
          width: 100%;
          min-height: 760px;
          padding: 92px 4.5% 65px;
          background: #000000;
          color: #ffffff;
          overflow: hidden;
          box-sizing: border-box;
        }

        /* HERO CONTENT */

        .software-hero-content {
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .software-eyebrow {
          margin: 0 0 24px;
          color: #777777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 20px;
          line-height: 1.4;
          font-weight: 400;
        }

        /* MAIN HEADING */

        .software-hero h1 {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 48px;
          line-height: 1.25;
          font-weight: 400;
          letter-spacing: -0.8px;
        }

        .software-heading-white {
          color: #ffffff;
        }

        .software-heading-gradient {
          display: block;
          background: linear-gradient(
            100deg,
            #6916ff 0%,
            #873cff 48%,
            #a17bd7 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* DESCRIPTION */

        .software-description {
          margin: 23px 0 0;
          color: #a5a5a5;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 24px;
          line-height: 1.55;
          font-weight: 400;
          text-align: center;
        }

        /* CTA */

        .software-cta {
          min-width: 377px;
          min-height: 58px;
          margin-top: 65px;
          padding: 0 30px;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          border-radius: 50px;
          background: linear-gradient(
            105deg,
            #6816d9 0%,
            #365fff 100%
          );
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.3px;
          text-decoration: none;
          box-shadow: 0 0 0 rgba(103, 42, 255, 0);
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            filter 0.3s ease;
        }

        .software-cta:hover {
          transform: translateY(-4px);
          box-shadow:
            0 0 20px rgba(105, 35, 255, 0.45),
            0 0 45px rgba(54, 95, 255, 0.22);
          filter: brightness(1.12);
        }

        /* REVIEW CARDS */

        .software-reviews {
          width: 100%;
          max-width: 1310px;
          margin: 118px auto 0;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .software-review-card {
          min-height: 155px;
          padding: 38px 28px 25px;
          border: 2px solid #bcefff;
          border-radius: 9px;
          background: rgba(0, 0, 0, 0.85);
          text-align: center;
          box-sizing: border-box;
          box-shadow:
            0 0 5px rgba(98, 218, 255, 0.25),
            inset 0 0 8px rgba(98, 218, 255, 0.04);
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .software-review-card:hover {
          transform: translateY(-6px);
          box-shadow:
            0 0 12px rgba(98, 218, 255, 0.4),
            0 0 28px rgba(98, 218, 255, 0.12);
        }

        .software-review-rating {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 13px;
        }

        .software-review-logo {
          width: 27px;
          height: 27px;
          display: flex;
          justify-content: center;
          align-items: center;
          border: 3px solid #087ab9;
          border-radius: 50%;
          color: #087ab9;
          font-family: Arial, sans-serif;
          font-size: 15px;
          font-weight: 700;
        }

        .software-review-rating strong {
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 23px;
          font-weight: 700;
        }

        .software-star {
          color: #ff1515;
          font-size: 24px;
        }

        .software-review-card p {
          margin: 10px 0 0;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.5;
          font-weight: 400;
        }

        /* TABLET */

        @media (max-width: 1000px) {

          .software-hero {
            padding: 85px 35px 55px;
          }

          .software-hero h1 {
            font-size: 40px;
          }

          .software-description {
            font-size: 21px;
          }

          .software-reviews {
            margin-top: 90px;
            gap: 15px;
          }

          .software-review-card {
            padding: 30px 18px 22px;
          }

        }

        /* MOBILE */

        @media (max-width: 700px) {

          .software-hero {
            min-height: auto;
            padding: 75px 20px 55px;
          }

          .software-eyebrow {
            font-size: 15px;
            margin-bottom: 20px;
          }

          .software-hero h1 {
            font-size: clamp(29px, 7vw, 38px);
            line-height: 1.3;
            gap: 8px;
            letter-spacing: -0.5px;
          }

          .software-description {
            margin-top: 20px;
            font-size: 18px;
            line-height: 1.5;
          }

          .software-desktop-break {
            display: none;
          }

          .software-cta {
            min-width: 0;
            width: 100%;
            max-width: 340px;
            min-height: 54px;
            margin-top: 38px;
            padding: 0 15px;
            font-size: 13px;
          }

          .software-reviews {
            grid-template-columns: 1fr;
            margin-top: 65px;
            gap: 18px;
          }

          .software-review-card {
            min-height: 130px;
            padding: 27px 20px;
          }

        }

      `}</style>

    </section>
  );
}

export default SoftwareHero;
