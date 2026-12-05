
import { useState } from "react";

// Images directly inside assets/images
import saurabh from "../../assets/images/saurabh-limje.jpg";
import sanjana from "../../assets/images/sanjana-shah.jpg";
import dayal from "../../assets/images/dayal-shere.jpg";
import subod from "../../assets/images/subhod-manjarkhede.jpg";
import manas from "../../assets/images/manas-patni.jpg";
import sayali from "../../assets/images/sayali-kohad.jpg";
import wasudeo from "../../assets/images/wasudeo-lakhamapure.jpg";
import vibha from "../../assets/images/vibha-singh.jpg";

// Images inside assets/images/team
import vedanti from "../../assets/images/team/vedanti-mam-p1.webp";
import shwet from "../../assets/images/team/shwet-p1.webp";
import mayuri from "../../assets/images/team/mayuri-p1.webp";
import samad from "../../assets/images/team/samad-p1.webp";
import dhanshree from "../../assets/images/team/dhanshree-p1.webp";
import hr from "../../assets/images/team/hr-p1.webp";

function OurPeopleTeamSection() {
  const [showAll, setShowAll] = useState(false);

  const teamMembers = [
    {
      name: "SAURABH LIMJE",
      role: "META GOOGLE ADS",
      image: saurabh,
      description:
        "With Saurabh, our Meta and Google Ads expert, your campaigns are in trusted hands—designed to boost reach and results.",
    },
    {
      name: "SANJANA SHAH",
      role: "HR",
      image: sanjana,
      description:
        "Sanjana Shah brings calm focus and consistent hard work to HR, strengthening team coordination and creating a comfortable work environment.",
    },
    {
      name: "DAYAL SHERE",
      role: "SEO Specialist",
      image: dayal,
      description:
        "Dayal ensures your website ranks higher, attracts more traffic, and achieves sustainable growth in search results.",
    },
    {
      name: "SUBODH MAJARKHEDE",
      role: "SR. GRAPHIC DESIGNER",
      image: subod,
      description:
        "Subodh crafts timeless visuals that capture attention and build your brand's lasting impact.",
    },
    {
      name: "VEDANTI SONKUSARE",
      role: "GRAPHIC DESIGNER",
      image: vedanti,
      description:
        "Vedanti transforms ideas into iconic visuals that command attention now and build brand legacies for the future.",
    },
    {
      name: "SHWET DONGRE",
      role: "SR. VIDEO EDITOR",
      image: shwet,
      description:
        "Shwet transforms concepts into compelling narratives that command immediate attention and forge lasting emotional connections with your brand.",
    },
    {
      name: "WASUDEO LAKHMAPURE",
      role: "VIDEO EDITOR",
      image: wasudeo,
      description:
        "Wasudeo masterfully stitches together visuals that command immediate engagement and build a lasting brand.",
    },
    {
      name: "MANAS PATNI",
      role: "UI/UX DEVELOPER",
      image: manas,
      description:
        "Manas architects intuitive digital experiences that captivate users today and build unwavering loyalty for tomorrow.",
    },
    {
      name: "MAYURI TUMSARE",
      role: "CONTENT-WRITTER",
      image: mayuri,
      description:
        "Mayuri develops engaging content experiences that connect with audiences and inspire brand loyalty.",
    },
    {
      name: "KOMAL SHRAWANKAR",
      role: "FULL STACK DEVELOPER",
      image: hr,
      description:
        "Komal masters both front and back-end innovation to build dynamic applications that excel in the present and are engineered for future growth.",
    },
    {
      name: "SAYALI KOHAD",
      role: "DEVELOPER",
      image: sayali,
      description:
        "Sayali Kohad brings fresh perspective and technical skill to develop digital solutions that meet current demands and evolve with your brand's future.",
    },
    {
      name: "SAMADH KHAN",
      role: "DEVELOPER",
      image: samad,
      description:
        "Samad Khan transforms complex code into innovative digital assets that deliver peak performance and drive enduring growth for your brand.",
    },
    {
      name: "DHANSHREE JOSHI",
      role: "SR. SM MANAGER",
      image: dhanshree,
      description:
        "Dhanshree helps build dynamic social conversations that capture immediate attention and lay the foundation for lasting brand loyalty.",
    },
    {
      name: "VIBHA SINGH",
      role: "TEAM SPECIALIST",
      image: vibha,
      description:
        "Vibha brings dedication and creativity to the team, helping deliver meaningful experiences and quality work.",
    },
    {
      name: "HR TEAM",
      role: "HUMAN RESOURCES",
      image: hr,
      description:
        "Our HR team supports people, strengthens workplace culture, and creates an environment where everyone can grow.",
    },
  ];

  const visibleMembers = showAll
    ? teamMembers
    : teamMembers.slice(0, 8);

  return (
    <section className="our-team-section">
      <div className="our-team-container">

        <h2 className="our-team-heading">
          Meet the Experts Driving Your
          <br />
          Growth
        </h2>

        <div className="our-team-grid">
          {visibleMembers.map((member, index) => (
            <article
              className="our-team-card"
              key={`${member.name}-${index}`}
              tabIndex={0}
            >
              <div className="team-card-header">

                <img
                  src={member.image}
                  alt={member.name}
                  className="team-member-image"
                />

                <div className="team-member-info">
                  <h3>{member.name}</h3>

                  <span className="team-member-role">
                    {member.role}
                  </span>
                </div>

              </div>

              <p className="team-member-description">
                {member.description}
              </p>

            </article>
          ))}
        </div>

        <div className="explore-team-wrapper">
          <button
            className="explore-team-button"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show Less" : "Explore Team"}
          </button>
        </div>

      </div>

      <style>{`
        .our-team-section {
          position: relative;
          width: 100%;
          padding: 55px 0 85px;
          overflow: hidden;
          background:
            radial-gradient(
              ellipse at 0% 65%,
              rgba(75, 25, 190, 0.72) 0%,
              rgba(53, 20, 125, 0.42) 25%,
              rgba(25, 10, 55, 0.18) 48%,
              transparent 70%
            ),
            #000;
          color: #fff;
          box-sizing: border-box;
        }

        .our-team-container {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 1360px;
          margin: 0 auto;
          padding: 0 35px;
          box-sizing: border-box;
        }

        /* Heading */

        .our-team-heading {
          margin: 0 0 28px;
          text-align: center;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 36px;
          line-height: 1.3;
          font-weight: 400;
          letter-spacing: -0.4px;
        }

        /* Team Grid */

        .our-team-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          align-items: stretch;
        }

        /* Individual Cards */

        .our-team-card {
          position: relative;
          min-width: 0;
          min-height: 240px;
          padding: 12px 10px 20px;
          border: 1px solid rgba(255, 255, 255, 0.025);
          border-radius: 16px;

          background: rgba(13, 13, 13, 0.88);

          box-sizing: border-box;

          transition:
            background 0.35s ease,
            transform 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        /* Premium Lavender Hover Effect */

        .our-team-card:hover,
        .our-team-card:focus-visible {
          background: #e2def5;
          border-color: rgba(255, 255, 255, 0.5);

          transform: translateY(-4px);

          box-shadow:
            0 12px 35px rgba(0, 0, 0, 0.22),
            0 0 18px rgba(163, 135, 255, 0.12);

          outline: none;
        }

        /* Profile Header */

        .team-card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 58px;
        }

        /* Profile Image - Keep Original Image Mapping */

        .team-member-image {
          flex: 0 0 58px;
          width: 58px;
          height: 58px;

          border-radius: 50%;

          object-fit: cover;
          object-position: center top;

          filter: grayscale(100%);

          display: block;

          transition: filter 0.35s ease;
        }

        /* Name and Designation */

        .team-member-info {
          min-width: 0;
        }

        .team-member-info h3 {
          margin: 0 0 4px;

          color: #fff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          line-height: 1.25;
          font-weight: 600;

          transition: color 0.3s ease;
        }

        .team-member-role {
          display: inline-block;
          max-width: 100%;

          padding: 2px 8px;

          border: 1px solid rgba(255, 255, 255, 0.9);
          border-radius: 20px;

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 10px;
          line-height: 1.2;
          font-weight: 600;

          box-sizing: border-box;

          transition:
            color 0.3s ease,
            border-color 0.3s ease;
        }

        /* Description */

        .team-member-description {
          margin: 26px 0 0;

          color: #bdbdc3;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 15.5px;
          line-height: 1.55;
          font-weight: 400;

          transition: color 0.3s ease;
        }

        /* Hover Text Colors */

        .our-team-card:hover .team-member-info h3,
        .our-team-card:focus-visible .team-member-info h3 {
          color: #171323;
        }

        .our-team-card:hover .team-member-role,
        .our-team-card:focus-visible .team-member-role {
          color: #171323;
          border-color: #171323;
        }

        .our-team-card:hover .team-member-description,
        .our-team-card:focus-visible .team-member-description {
          color: #393443;
        }

        /* Explore Button */

        .explore-team-wrapper {
          display: flex;
          justify-content: center;
          margin-top: 48px;
        }

        .explore-team-button {
          min-width: 210px;
          min-height: 58px;

          padding: 12px 28px;

          border: none;
          border-radius: 40px;

          background:
            linear-gradient(
              180deg,
              #f7ffff 0%,
              #b8e4fa 35%,
              #2387c8 100%
            );

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 19px;
          font-weight: 500;

          cursor: pointer;

          box-shadow:
            0 5px 20px rgba(38, 139, 210, 0.15);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .explore-team-button:hover {
          transform: translateY(-3px);

          box-shadow:
            0 8px 25px rgba(38, 139, 210, 0.3);
        }

        /* Tablet */

        @media (max-width: 1050px) {
          .our-team-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .our-team-container {
            padding: 0 28px;
          }
        }

        /* Small Tablet */

        @media (max-width: 760px) {
          .our-team-section {
            padding: 55px 0 70px;
          }

          .our-team-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
          }

          .our-team-heading {
            font-size: 32px;
          }

          .our-team-card {
            min-height: 235px;
          }

          .team-member-description {
            font-size: 14px;
          }
        }

        /* Mobile */

        @media (max-width: 520px) {
          .our-team-container {
            padding: 0 16px;
          }

          .our-team-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .our-team-heading {
            font-size: 29px;
            margin-bottom: 28px;
          }

          .our-team-card {
            min-height: 195px;
            padding: 14px;
          }

          .team-member-description {
            margin-top: 20px;
            font-size: 14px;
          }

          .explore-team-button {
            min-width: 190px;
            min-height: 52px;
            font-size: 17px;
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .our-team-card,
          .team-member-image,
          .explore-team-button {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default OurPeopleTeamSection;
