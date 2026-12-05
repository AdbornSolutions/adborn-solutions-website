

import precisionB2BImage from "../../../assets/images/industries/precision-b2b.jpg";

function B2BDifferentiatorsSection() {
  const differences = [
    {
      title: "Expert B2B Campaign Focus",
      description:
        "As a dedicated B2B marketing agency, we craft campaigns tailored for businesses, not consumers. Unlike general agencies, our specialists excel in navigating complex decision-making, extended sales cycles, and relationship-driven strategies to deliver impactful results.",
    },
    {
      title: "Tailored B2B Growth Strategies",
      description:
        "B2B marketing prioritizes trust, credibility, and enduring partnerships over short-term gains. Our agency delivers expert strategies that engage the right audience, achieve measurable results, and foster sustainable growth. Partner with us to propel your business forward.",
    },
    {
      title: "Building Trust and Loyalty in B2B",
      description:
        "Unlike traditional agencies, our B2B expertise focuses on specialized services like market research, lead generation, nurturing strategies, and account management. With deep insight into complex B2B sales cycles, we create strategies that strengthen relationships, build trust, and ensure long-term client loyalty.",
    },
  ];

  return (
    <section className="b2b-differentiators-section">

      <div className="b2b-differentiators-container">

        {/* PRECISION B2B AUDIENCE ENGAGEMENT */}

        <div className="precision-b2b-wrapper">

          {/* LEFT IMAGE */}

          <div className="precision-b2b-image">
            <img
              src={precisionB2BImage}
              alt="Precision B2B Audience Engagement"
            />
          </div>

          {/* RIGHT CONTENT */}

          <div className="precision-b2b-content">

            <h2>
              Precision B2B Audience Engagement
            </h2>

            <p>
              Navigating the B2B landscape presents distinct challenges,
              with smaller, specialized audiences that demand more than
              conventional marketing. Our innovative strategies break
              through the clutter, connecting directly with key
              decision-makers. Leveraging advanced digital tools—strategic
              website design, engaging content, social media outreach, and
              targeted email campaigns—we craft customized B2B solutions
              that elevate brand visibility and drive impactful
              conversions. Our campaigns are designed to captivate, spark
              interest, and prompt action, transforming your marketing into
              a dynamic growth engine for lasting success.
            </p>

          </div>

        </div>


        {/* B2B AGENCY DIFFERENCE SECTION */}

        <div className="b2b-agency-difference">

          <div className="b2b-difference-heading">

            <h2>
              How B2B Marketing Agencies Stand Apart from
              <br className="b2b-difference-break" />
              Regular Agencies?
            </h2>

          </div>


          {/* THREE CONTENT COLUMNS */}

          <div className="b2b-difference-grid">

            {differences.map((item, index) => (
              <div
                className="b2b-difference-card"
                key={index}
              >

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>
            ))}

          </div>

        </div>

      </div>


      <style>{`

        /* MAIN SECTION */

        .b2b-differentiators-section {
          width: 100%;
          padding: 45px 0 85px;
          background: #000000;
          color: #ffffff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .b2b-differentiators-container {
          width: 100%;
          max-width: 1360px;
          margin: 0 auto;
          padding: 0 35px;
          box-sizing: border-box;
        }


        /* PRECISION B2B SECTION */

        .precision-b2b-wrapper {
          width: 100%;
          display: grid;
          grid-template-columns: 420px 1fr;
          align-items: start;
          column-gap: 70px;
          padding: 0 0 0 104px;
          box-sizing: border-box;
        }

        /* IMAGE */

        .precision-b2b-image {
          width: 100%;
          height: 330px;
          overflow: hidden;
          background: #101010;
        }

        .precision-b2b-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }


        /* RIGHT CONTENT */

        .precision-b2b-content {
          width: 100%;
          padding-top: 0;
        }

        .precision-b2b-content h2 {
          margin: 0 0 22px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 38px;
          line-height: 1.25;
          font-weight: 400;
        }

        .precision-b2b-content p {
          margin: 0;
          color: #eeeeee;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 2;
          font-weight: 400;
        }


        /* AGENCY DIFFERENCE */

        .b2b-agency-difference {
          width: 100%;
          margin-top: 92px;
        }

        /* HEADING */

        .b2b-difference-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 52px;
        }

        .b2b-difference-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 38px;
          line-height: 1.3;
          font-weight: 400;
        }


        /* THREE COLUMN GRID */

        .b2b-difference-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          column-gap: 75px;
          width: 100%;
        }

        .b2b-difference-card {
          width: 100%;
          min-width: 0;
        }


        /* PURPLE TITLES */

        .b2b-difference-card h3 {
          margin: 0 0 24px;
          color: #8172b9;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 27px;
          line-height: 1.25;
          font-weight: 400;
        }


        /* DESCRIPTION */

        .b2b-difference-card p {
          margin: 0;
          color: #929292;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.5;
          font-weight: 400;
        }


        /* LAPTOP */

        @media (max-width: 1200px) {

          .precision-b2b-wrapper {
            grid-template-columns: 38% 1fr;
            column-gap: 45px;
            padding-left: 45px;
          }

          .precision-b2b-image {
            height: 310px;
          }

          .precision-b2b-content h2 {
            font-size: 32px;
          }

          .precision-b2b-content p {
            font-size: 15px;
            line-height: 1.8;
          }

          .b2b-difference-grid {
            column-gap: 40px;
          }

          .b2b-difference-card h3 {
            font-size: 23px;
          }

        }


        /* TABLET */

        @media (max-width: 900px) {

          .b2b-differentiators-container {
            padding: 0 30px;
          }

          .precision-b2b-wrapper {
            grid-template-columns: 1fr 1.2fr;
            column-gap: 30px;
            padding-left: 0;
          }

          .precision-b2b-image {
            height: 280px;
          }

          .precision-b2b-content h2 {
            font-size: 27px;
          }

          .precision-b2b-content p {
            font-size: 14px;
            line-height: 1.75;
          }

          .b2b-agency-difference {
            margin-top: 75px;
          }

          .b2b-difference-heading h2 {
            font-size: 31px;
          }

          .b2b-difference-grid {
            column-gap: 25px;
          }

          .b2b-difference-card h3 {
            font-size: 21px;
          }

          .b2b-difference-card p {
            font-size: 14px;
          }

        }


        /* MOBILE */

        @media (max-width: 650px) {

          .b2b-differentiators-section {
            padding: 35px 0 55px;
          }

          .b2b-differentiators-container {
            padding: 0 20px;
          }

          .precision-b2b-wrapper {
            grid-template-columns: 1fr;
            gap: 28px;
            padding: 0;
          }

          .precision-b2b-image {
            width: 100%;
            height: 270px;
          }

          .precision-b2b-content h2 {
            font-size: 28px;
            margin-bottom: 17px;
          }

          .precision-b2b-content p {
            font-size: 14px;
            line-height: 1.8;
          }

          .b2b-agency-difference {
            margin-top: 65px;
          }

          .b2b-difference-heading {
            margin-bottom: 35px;
          }

          .b2b-difference-heading h2 {
            font-size: 26px;
            line-height: 1.35;
          }

          .b2b-difference-break {
            display: none;
          }

          .b2b-difference-grid {
            grid-template-columns: 1fr;
            row-gap: 35px;
          }

          .b2b-difference-card h3 {
            font-size: 22px;
            margin-bottom: 15px;
          }

          .b2b-difference-card p {
            font-size: 14px;
            line-height: 1.7;
          }

        }

      `}</style>

    </section>
  );
}

export default B2BDifferentiatorsSection;
