import { Link } from "react-router-dom";

function JoinTeamSection() {
  const jobs = [
    "Digital marketing strategist",
    "Sales manager",
    "Account manager",
    "SMM Manager",
  ];

  return (
    <section className="join-team-section">
      <div className="join-team-container">

        {/* Heading */}
        <h2 className="join-team-title">
          Join the team
        </h2>

        {/* Jobs */}
        <div className="join-team-list">
          {jobs.map((job) => (
            <div className="join-team-row" key={job}>

              <div className="join-team-role">
                {job}
              </div>

              <div className="join-team-location">
                Anywhere
              </div>

              <Link
                to="/career"
                className="join-team-arrow"
                aria-label={`Apply for ${job}`}
              >
                ↗
              </Link>

            </div>
          ))}
        </div>

      </div>

      <style>{`
        .join-team-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 72px 0 105px;
          box-sizing: border-box;
        }

        .join-team-container {
          width: 100%;
          max-width: 910px;
          margin: 0 auto;
          padding: 0 40px;
          box-sizing: border-box;
        }

        /* HEADING */

        .join-team-title {
          margin: 0;
          text-align: center;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 48px;
          line-height: 1.15;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        /* JOB LIST */

        .join-team-list {
          width: 100%;
          margin-top: 72px;
        }

        .join-team-row {
          width: 100%;
          min-height: 92px;

          display: grid;
          grid-template-columns: minmax(0, 1fr) 130px 45px;
          align-items: center;

          border-bottom: 0 solid transparent;
          box-sizing: border-box;
        }

        /* JOB TITLE */

        .join-team-role {
          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 29px;
          line-height: 1.2;
          font-weight: 400;
        }

        /* LOCATION */

        .join-team-location {
          color: #858585;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 17px;
          line-height: 1.2;
          font-weight: 400;
          text-align: left;
        }

        /* ARROW */

        .join-team-arrow {
          display: flex;
          align-items: center;
          justify-content: flex-end;

          width: 100%;
          height: 100%;

          color: #fff;
          text-decoration: none;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 34px;
          line-height: 1;
          font-weight: 300;

          transition:
            transform 0.25s ease,
            color 0.25s ease;
        }

        .join-team-arrow:hover {
          color: #a98cff;
          transform: translate(4px, -4px);
        }

        /* TABLET */

        @media (max-width: 900px) {
          .join-team-container {
            max-width: 850px;
            padding: 0 45px;
          }

          .join-team-title {
            font-size: 44px;
          }

          .join-team-list {
            margin-top: 60px;
          }

          .join-team-role {
            font-size: 26px;
          }

          .join-team-row {
            grid-template-columns: minmax(0, 1fr) 115px 42px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .join-team-section {
            padding: 60px 0 75px;
          }

          .join-team-container {
            padding: 0 25px;
          }

          .join-team-title {
            font-size: 38px;
          }

          .join-team-list {
            margin-top: 48px;
          }

          .join-team-row {
            min-height: 105px;
            grid-template-columns: minmax(0, 1fr) 85px 32px;
          }

          .join-team-role {
            font-size: 21px;
          }

          .join-team-location {
            font-size: 14px;
          }

          .join-team-arrow {
            font-size: 29px;
          }
        }

        @media (max-width: 450px) {
          .join-team-container {
            padding: 0 20px;
          }

          .join-team-title {
            font-size: 34px;
          }

          .join-team-row {
            grid-template-columns: minmax(0, 1fr) 72px 28px;
            min-height: 95px;
          }

          .join-team-role {
            font-size: 18px;
          }

          .join-team-location {
            font-size: 13px;
          }

          .join-team-arrow {
            font-size: 25px;
          }
        }
      `}</style>
    </section>
  );
}

export default JoinTeamSection;