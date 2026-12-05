
import { Link } from "react-router-dom";

function EcommerceChallengesSection() {
  const challenges = [
    {
      challenge:
        "Managing marketing feels overwhelming and fragmented.",
      solution:
        "We provide a single subscription team covering SEO, content, and design so nothing falls through the cracks.",
    },
    {
      challenge:
        "We don’t have the data to make smart decisions.",
      solution:
        "We implement analytics and reporting dashboards, giving clear insights to drive growth.",
    },
    {
      challenge:
        "Launching new products feels risky and slow.",
      solution:
        "We create strategic launch campaigns that build awareness, generate interest, and accelerate product growth.",
    },
    {
      challenge:
        "Websites look outdated, causing visitors to drop off quickly.",
      solution:
        "We design modern, high-performing websites that create better user experiences and improve conversions.",
    },
    {
      challenge:
        "Running ads but generating poor-quality leads.",
      solution:
        "We optimize campaigns to attract qualified leads and improve your advertising ROI.",
    },
    {
      challenge:
        "Difficulty finding authentic influencers who deliver real results.",
      solution:
        "We connect brands with relevant creators who genuinely align with their audience and goals.",
    },
  ];

  return (
    <section className="ecommerce-challenges-section">
      <div className="ecommerce-challenges-container">

        {/* SECTION HEADING */}
        <div className="ecommerce-challenges-heading">
          <h2>
            Difficulties Clients Faced Before
            <br />
            Working With Us
          </h2>

          <p>
            For 2+ years, we’ve helped hundreds of clients turn SEO
            challenges into measurable growth.
            <br className="challenge-desktop-break" />
            With Adborn’s subscription model, you get expert marketing,
            predictable costs, and a dedicated team driving your
            <br className="challenge-desktop-break" />
            brand forward continuously.
          </p>
        </div>

        {/* CHALLENGE CARDS */}
        <div className="ecommerce-challenges-grid">

          {challenges.map((item, index) => (
            <article
              className="ecommerce-challenge-card"
              key={index}
              tabIndex={0}
            >
              <div className="challenge-quote">
                “
              </div>

              <div className="challenge-card-content">
                <h3>{item.challenge}</h3>

                <p>{item.solution}</p>
              </div>
            </article>
          ))}

        </div>

        {/* CONTACT BUTTON */}
        <div className="ecommerce-challenges-cta">
          <Link
            to="/contact"
            className="ecommerce-challenge-button"
          >
            UNLOCK YOUR EXPERT CONSULTATION
          </Link>
        </div>

      </div>

      <style>{`

        .ecommerce-challenges-section {
          width: 100%;
          padding: 65px 0 75px;
          background: #000000;
          color: #ffffff;
          overflow: hidden;
          box-sizing: border-box;
        }

        .ecommerce-challenges-container {
          width: 100%;
          max-width: 1370px;
          margin: 0 auto;
          padding: 0 32px;
          box-sizing: border-box;
        }

        /* SECTION HEADING */

        .ecommerce-challenges-heading {
          text-align: center;
          margin-bottom: 50px;
        }

        .ecommerce-challenges-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.25;
          font-weight: 700;
        }

        .ecommerce-challenges-heading p {
          margin: 12px auto 0;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.5;
          font-weight: 400;
        }

        /* CARD GRID */

        .ecommerce-challenges-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          width: 100%;
        }

        /* INDIVIDUAL CARD */

        .ecommerce-challenge-card {
          position: relative;
          min-width: 0;
          min-height: 218px;
          padding: 30px 16px 22px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #1c1c1c;
          border: 1px solid transparent;
          border-radius: 31px;
          box-sizing: border-box;
          cursor: pointer;
          outline: none;
          transition:
            border-color 0.3s ease,
            transform 0.3s ease,
            background 0.3s ease;
        }

        .ecommerce-challenge-card:hover,
        .ecommerce-challenge-card:focus-visible {
          border-color: #8052e8;
          background: #1d1d1d;
          transform: translateY(-2px);
        }

        /* QUOTE ICON */

        .challenge-quote {
          color: #777777;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 66px;
          line-height: 0.8;
          height: 68px;
          font-weight: 700;
          transition: color 0.3s ease;
        }

        .ecommerce-challenge-card:hover .challenge-quote,
        .ecommerce-challenge-card:focus-visible .challenge-quote {
          color: #9b83e9;
        }

        /* CARD CONTENT */

        .challenge-card-content {
          width: 100%;
        }

        .challenge-card-content h3 {
          margin: 0;
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.3;
          font-weight: 400;
        }

        .challenge-card-content p {
          max-height: 0;
          margin: 0;
          overflow: hidden;
          opacity: 0;
          color: #a5a5a5;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1.4;
          transition:
            max-height 0.35s ease,
            opacity 0.3s ease,
            margin 0.3s ease;
        }

        .ecommerce-challenge-card:hover
        .challenge-card-content p,
        .ecommerce-challenge-card:focus-visible
        .challenge-card-content p {
          max-height: 100px;
          margin-top: 12px;
          opacity: 1;
        }

        /* CONTACT BUTTON */

        .ecommerce-challenges-cta {
          display: flex;
          justify-content: center;
          margin-top: 16px;
        }

        .ecommerce-challenge-button {
          min-height: 57px;
          padding: 0 30px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 35px;
          background: linear-gradient(
            100deg,
            #7011d5 0%,
            #315ef0 100%
          );
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          font-weight: 700;
          text-align: center;
          text-decoration: none;
          box-sizing: border-box;
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .ecommerce-challenge-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(92, 44, 220, 0.35);
        }

        /* TABLET */

        @media (max-width: 900px) {

          .ecommerce-challenges-container {
            padding: 0 25px;
          }

          .ecommerce-challenges-heading h2 {
            font-size: 34px;
          }

          .challenge-desktop-break {
            display: none;
          }

          .ecommerce-challenges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }

          .ecommerce-challenge-card {
            min-height: 210px;
          }

        }

        /* MOBILE */

        @media (max-width: 600px) {

          .ecommerce-challenges-section {
            padding: 50px 0 55px;
          }

          .ecommerce-challenges-container {
            padding: 0 18px;
          }

          .ecommerce-challenges-heading {
            margin-bottom: 32px;
          }

          .ecommerce-challenges-heading h2 {
            font-size: 27px;
            line-height: 1.3;
          }

          .ecommerce-challenges-heading p {
            font-size: 14px;
            line-height: 1.6;
          }

          .ecommerce-challenges-grid {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .ecommerce-challenge-card {
            min-height: 190px;
            padding: 25px 17px 22px;
            border-radius: 25px;
          }

          .challenge-quote {
            height: 60px;
            font-size: 58px;
          }

          .challenge-card-content h3 {
            font-size: 15px;
          }

          .challenge-card-content p {
            font-size: 13px;
          }

          .ecommerce-challenge-button {
            width: 100%;
            min-height: 54px;
            padding: 0 15px;
            font-size: 13px;
          }

        }

      `}</style>
    </section>
  );
}

export default EcommerceChallengesSection;
