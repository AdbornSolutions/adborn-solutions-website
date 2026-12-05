import dayalShere from "../../assets/images/team/dayal-shere.jpg";
import dhanshree from "../../assets/images/team/dhanshree-p1.webp";
import manasPatni from "../../assets/images/team/manas-patni.jpg";
import mayuri from "../../assets/images/team/mayuri-p1.webp";
import samad from "../../assets/images/team/samad-p1.webp";
import saurabh from "../../assets/images/team/saurabh-limje.jpg";
import sayali from "../../assets/images/team/sayali-kohad.jpg";
import shwet from "../../assets/images/team/shwet-p1.webp";
import subhodh from "../../assets/images/team/subhodh-manjarkhede.jpg";
import vedanti from "../../assets/images/team/vedanti-mam-p1.webp";
import vibha from "../../assets/images/team/vibha-singh.jpg";
import wasudeo from "../../assets/images/team/wasudeo-lakhamapure.jpg";

const OurTeamSection = () => {
  const items = [
    {
      type: "image",
      image: dayalShere,
      alt: "Dayal Shere",
    },
    {
      type: "stat",
      number: "300+",
      text: "Specialists",
      subText: "on the team",
    },
    {
      type: "image",
      image: dhanshree,
      alt: "Dhanshree",
    },
    {
      type: "image",
      image: mayuri,
      alt: "Mayuri",
    },
    {
      type: "image",
      image: sayali,
      alt: "Sayali",
    },

    {
      type: "image",
      image: manasPatni,
      alt: "Manas Patni",
    },
    {
      type: "image",
      image: samad,
      alt: "Samad",
    },
    {
      type: "image",
      image: saurabh,
      alt: "Saurabh Limje",
    },
    {
      type: "image",
      image: subhodh,
      alt: "Subhodh Manjarkhede",
    },
    {
      type: "stat",
      number: "30+",
      text: "Conference",
      subText: "attended",
    },

    {
      type: "image",
      image: shwet,
      alt: "Shwet",
    },
    {
      type: "image",
      image: vibha,
      alt: "Vibha Singh",
    },
    {
      type: "stat",
      number: "10+",
      text: "Cities",
      subText: "",
    },
    {
      type: "image",
      image: vedanti,
      alt: "Vedanti",
    },
    {
      type: "image",
      image: wasudeo,
      alt: "Wasudeo Lakhampure",
    },
  ];

  return (
    <section className="our-team-section">
      <div className="our-team-container">

        {/* Heading */}
        <h2 className="our-team-title">
          Our Team
        </h2>

        {/* Team Grid */}
        <div className="our-team-grid">

          {items.map((item, index) => {

            if (item.type === "stat") {
              return (
                <div
                  className="team-stat-card"
                  key={`stat-${index}`}
                >
                  <div className="team-stat-number">
                    {item.number}
                  </div>

                  <div className="team-stat-text">
                    {item.text}
                    {item.subText && (
                      <>
                        <br />
                        {item.subText}
                      </>
                    )}
                  </div>
                </div>
              );
            }

            return (
              <div
                className="team-image-card"
                key={`team-${index}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                />
              </div>
            );
          })}

        </div>

      </div>

      <style>{`

        /* =========================
           TEAM SECTION
        ========================= */

        .our-team-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 0 0 90px;
          box-sizing: border-box;
        }

        .our-team-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        /* =========================
           HEADING
        ========================= */

        .our-team-title {
          margin: 0 0 42px;

          text-align: center;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 32px;
          line-height: 1.2;
          font-weight: 700;

          letter-spacing: 0;
        }

        /* =========================
           GRID
        ========================= */

        .our-team-grid {
          display: grid;

          grid-template-columns:
            repeat(5, minmax(0, 1fr));

          gap: 28px 58px;

          width: 100%;
        }

        /* =========================
           IMAGE CARD
        ========================= */

        .team-image-card {
          width: 100%;
          aspect-ratio: 1 / 1;

          overflow: hidden;

          border-radius: 20px;

          background: #bcbcbc;

          box-sizing: border-box;
        }

        .team-image-card img {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;

          object-position: center;

          filter: grayscale(100%);

          transition:
            transform 0.35s ease,
            filter 0.35s ease;
        }

        .team-image-card:hover img {
          transform: scale(1.03);
          filter: grayscale(100%);
        }

        /* =========================
           STAT CARD
        ========================= */

        .team-stat-card {
          width: 100%;
          aspect-ratio: 1 / 1;

          background: #111;

          border-radius: 20px;

          display: flex;
          flex-direction: column;

          align-items: flex-start;
          justify-content: center;

          padding: 45px;

          box-sizing: border-box;
        }

        .team-stat-number {
          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 39px;
          line-height: 1;

          font-weight: 700;

          margin-bottom: 24px;
        }

        .team-stat-text {
          color: #35c69b;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 21px;
          line-height: 1.4;

          font-weight: 400;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 1100px) {

          .our-team-container {
            padding: 0 30px;
          }

          .our-team-grid {
            grid-template-columns:
              repeat(4, minmax(0, 1fr));

            gap: 24px;
          }

          .team-stat-card {
            padding: 32px;
          }

          .team-stat-number {
            font-size: 34px;
          }

          .team-stat-text {
            font-size: 18px;
          }
        }

        /* =========================
           SMALL TABLET
        ========================= */

        @media (max-width: 800px) {

          .our-team-section {
            padding-bottom: 70px;
          }

          .our-team-title {
            font-size: 30px;
            margin-bottom: 35px;
          }

          .our-team-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));

            gap: 22px;
          }

          .team-stat-card {
            padding: 28px;
          }

          .team-stat-number {
            font-size: 31px;
          }

          .team-stat-text {
            font-size: 17px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {

          .our-team-container {
            padding: 0 20px;
          }

          .our-team-title {
            font-size: 28px;
            margin-bottom: 30px;
          }

          .our-team-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            gap: 18px;
          }

          .team-image-card,
          .team-stat-card {
            border-radius: 16px;
          }

          .team-stat-card {
            padding: 24px;
          }

          .team-stat-number {
            font-size: 28px;
            margin-bottom: 17px;
          }

          .team-stat-text {
            font-size: 16px;
          }
        }

        @media (max-width: 400px) {

          .our-team-grid {
            grid-template-columns: 1fr;
          }

          .team-image-card,
          .team-stat-card {
            max-width: 320px;
            margin: 0 auto;
          }

        }

      `}</style>
    </section>
  );
};

export default OurTeamSection;