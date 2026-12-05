import dayalShere from "../../assets/images/team/dayal-shere.jpg";
import samad from "../../assets/images/team/samad-p1.webp";
import saurabh from "../../assets/images/team/saurabh-limje.jpg";
import subhodh from "../../assets/images/team/subhodh-manjarkhede.jpg";
import vedanti from "../../assets/images/team/vedanti-mam-p1.webp";
import vibha from "../../assets/images/team/vibha-singh.jpg";

function OurPeopleTalentSection() {
  const teamMembers = [
    {
      image: vedanti,
      className: "member-top",
    },
    {
      image: saurabh,
      className: "member-top-right",
    },
    {
      image: subhodh,
      className: "member-bottom-right",
    },
    {
      image: dayalShere,
      className: "member-bottom",
    },
    {
      image: samad,
      className: "member-bottom-left",
    },
    {
      image: vibha,
      className: "member-left",
    },
  ];

  return (
    <section className="ourpeople-talent-section">
      <div className="talent-container">

        {/* LEFT CONTENT */}
        <div className="talent-content">

          <h2>
            Only the most exceptional
            <br />
            talent joins our Adborn team.
          </h2>

          <p>
            If excellence were an Olympic event, Adborn Solutions would be
            chasing gold. From thousands of applicants each year, only the
            top 1% pass our rigorous selection process. We don’t wait for
            talent, we seek it out through precise outreach and a trusted
            referral network.
          </p>

          <p>
            Candidates face in-depth interviews, skill assessments, portfolio
            evaluations, and thorough reference checks. Only the elite join
            our team, ensuring you work with the world’s finest marketing and
            design experts.
          </p>

        </div>

        {/* RIGHT CIRCLE */}
        <div className="talent-visual">

          <div className="talent-circle outer-circle">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className={`team-member ${member.className}`}
              >
                <img
                  src={member.image}
                  alt="Adborn team member"
                />
              </div>
            ))}

            {/* INNER CIRCLE */}
            <div className="inner-circle">
              <div className="circle-title">
                Meet our
                <br />
                Experts
              </div>
            </div>

          </div>

        </div>

      </div>

      <style>{`

        .ourpeople-talent-section {
          width: 100%;
          min-height: 700px;
          background: #000;
          color: #fff;
          overflow: hidden;
          box-sizing: border-box;
          padding: 80px 0 100px;
        }

        .talent-container {
          width: 100%;
          max-width: 1360px;
          margin: 0 auto;
          padding: 0 60px;
          box-sizing: border-box;

          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 70px;
        }

        /* LEFT */

        .talent-content {
          width: 54%;
          max-width: 730px;
          position: relative;
          z-index: 3;
        }

        .talent-content h2 {
          margin: 0 0 24px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 48px;
          line-height: 1.12;
          font-weight: 400;
          letter-spacing: -0.5px;
        }

        .talent-content p {
          margin: 0 0 28px;

          color: #8c8c8c;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;
          line-height: 1.65;
          font-weight: 400;

          max-width: 720px;
        }

        .talent-content p:last-child {
          margin-bottom: 0;
        }

        /* RIGHT */

        .talent-visual {
          width: 46%;
          min-height: 620px;

          display: flex;
          align-items: center;
          justify-content: center;

          position: relative;
        }

        .talent-circle {
          width: 440px;
          height: 440px;

          position: relative;

          border: 1px solid rgba(255, 255, 255, 0.85);
          border-radius: 50%;

          box-sizing: border-box;
        }

        /*
          INNER CIRCLE
        */

        .inner-circle {
          position: absolute;

          width: 285px;
          height: 285px;

          top: 50%;
          left: 50%;

          transform: translate(-50%, -50%);

          border: 1px solid rgba(255, 255, 255, 0.8);

          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          box-sizing: border-box;
        }

        .circle-title {
          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 34px;
          line-height: 1.15;
          font-weight: 400;

          text-align: center;
        }

        /*
          TEAM IMAGES
          All images sit directly ON the outer circle line.
        */

        .team-member {
          position: absolute;

          width: 72px;
          height: 72px;

          border-radius: 50%;

          overflow: hidden;

          z-index: 5;

          background: #222;

          transform: translate(-50%, -50%);

          box-sizing: border-box;
        }

        .team-member img {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;

          filter: grayscale(100%);

          border-radius: 50%;
        }

        /*
          TOP
        */

        .member-top {
          top: 0;
          left: 50%;
        }

        /*
          TOP RIGHT
        */

        .member-top-right {
          top: 20%;
          left: 94%;
        }

        /*
          BOTTOM RIGHT
        */

        .member-bottom-right {
          top: 80%;
          left: 94%;
        }

        /*
          BOTTOM
        */

        .member-bottom {
          top: 100%;
          left: 50%;
        }

        /*
          BOTTOM LEFT
        */

        .member-bottom-left {
          top: 80%;
          left: 6%;
        }

        /*
          LEFT
        */

        .member-left {
          top: 20%;
          left: 6%;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 1100px) {

          .ourpeople-talent-section {
            padding: 70px 0 90px;
          }

          .talent-container {
            padding: 0 45px;
            gap: 40px;
          }

          .talent-content h2 {
            font-size: 42px;
          }

          .talent-content p {
            font-size: 15px;
          }

          .talent-circle {
            width: 390px;
            height: 390px;
          }

          .inner-circle {
            width: 250px;
            height: 250px;
          }

          .circle-title {
            font-size: 30px;
          }

          .team-member {
            width: 64px;
            height: 64px;
          }

        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 800px) {

          .ourpeople-talent-section {
            padding: 70px 0 80px;
          }

          .talent-container {
            padding: 0 25px;

            flex-direction: column;

            align-items: center;

            gap: 70px;
          }

          .talent-content {
            width: 100%;
            max-width: 700px;
            text-align: left;
          }

          .talent-content h2 {
            font-size: 38px;
          }

          .talent-content p {
            font-size: 15px;
          }

          .talent-visual {
            width: 100%;
            min-height: 500px;
          }

          .talent-circle {
            width: 360px;
            height: 360px;
          }

          .inner-circle {
            width: 230px;
            height: 230px;
          }

          .circle-title {
            font-size: 28px;
          }

          .team-member {
            width: 60px;
            height: 60px;
          }

        }

        /* =========================
           SMALL MOBILE
        ========================= */

        @media (max-width: 500px) {

          .ourpeople-talent-section {
            padding: 55px 0 70px;
          }

          .talent-container {
            padding: 0 20px;
          }

          .talent-content h2 {
            font-size: 31px;
            line-height: 1.15;
          }

          .talent-content p {
            font-size: 14px;
            line-height: 1.6;
          }

          .talent-visual {
            min-height: 390px;
          }

          .talent-circle {
            width: 285px;
            height: 285px;
          }

          .inner-circle {
            width: 185px;
            height: 185px;
          }

          .circle-title {
            font-size: 23px;
          }

          .team-member {
            width: 48px;
            height: 48px;
          }

        }

      `}</style>
    </section>
  );
}

export default OurPeopleTalentSection;