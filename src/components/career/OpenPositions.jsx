import { useState } from "react";
import { UserRound, MapPin } from "lucide-react";

function OpenPositions() {
  const [showAll, setShowAll] = useState(false);

  const positions = [
    "Digital Marketing Strategist",
    "Sales Manager",
    "Account Manager",
    "SMM Manager",
    "Graphic Designer",
    "Head of Public Relations",
    "Content Writer",
  ];

  const visiblePositions = showAll
    ? positions
    : positions.slice(0, 6);

  return (
    <section className="open-positions-section" id="open-positions">
      <div className="open-positions-container">

        <h2 className="open-positions-title">
          Open Positions
        </h2>

        <div className="positions-list">
          {visiblePositions.map((position) => (
            <div className="position-row" key={position}>

              <div className="position-name">
                {position}
              </div>

              <div className="position-details">

                <div className="position-detail">
                  <UserRound size={17} strokeWidth={1.8} />
                  <span>from middle</span>
                </div>

                <div className="position-detail">
                  <MapPin size={17} strokeWidth={1.8} />
                  <span>Anywhere</span>
                </div>

              </div>

            </div>
          ))}
        </div>

        <div className="positions-button-wrapper">
          <button
            className="all-vacancies-btn"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show Less" : "All vacancies"}
          </button>
        </div>

      </div>

      <style>{`
        .open-positions-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 0 0 115px;
          box-sizing: border-box;
        }

        /* MAIN CENTER BLOCK */
        .open-positions-container {
          width: 100%;
          max-width: 980px;
          margin: 0 auto;
          padding: 0 30px;
          box-sizing: border-box;
        }

        /* HEADING */
        .open-positions-title {
          margin: 0;
          padding: 0;

          text-align: center;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 40px;
          line-height: 1.15;
          font-weight: 400;

          letter-spacing: -0.4px;
        }

        /* VACANCY LIST */
        .positions-list {
          width: 100%;
          margin-top: 68px;
        }

        /* EACH VACANCY */
        .position-row {
          width: 100%;
          min-height: 74px;

          display: grid;

          /*
            Vacancy name and details
            stay inside the centered block.
          */
          grid-template-columns: 1fr 330px;

          align-items: center;

          box-sizing: border-box;
        }

        /* VACANCY NAME */
        .position-name {
          color: #f5f5f5;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 28px;
          line-height: 1.25;
          font-weight: 400;

          white-space: nowrap;
        }

        /* RIGHT SIDE DETAILS */
        .position-details {
          display: flex;
          align-items: center;

          justify-content: flex-start;

          gap: 32px;

          color: #777;
        }

        .position-detail {
          display: flex;
          align-items: center;

          gap: 10px;

          color: #777;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 15px;
          line-height: 1;
          font-weight: 400;

          white-space: nowrap;
        }

        .position-detail svg {
          flex-shrink: 0;
          color: #777;
        }

        /* BUTTON */
        .positions-button-wrapper {
          width: 100%;

          display: flex;
          justify-content: center;

          margin-top: 42px;
        }

        .all-vacancies-btn {
          min-width: 132px;
          height: 43px;

          padding: 0 23px;

          background: transparent;

          border: 1px solid #fff;
          border-radius: 999px;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 14px;
          line-height: 1;

          font-weight: 400;

          cursor: pointer;

          transition:
            background 0.25s ease,
            color 0.25s ease,
            transform 0.25s ease;
        }

        .all-vacancies-btn:hover {
          background: #fff;
          color: #000;
          transform: translateY(-2px);
        }

        /* TABLET */
        @media (max-width: 900px) {

          .open-positions-container {
            max-width: 850px;
            padding: 0 30px;
          }

          .position-row {
            grid-template-columns: 1fr 310px;
          }

          .position-name {
            font-size: 25px;
          }

          .position-details {
            gap: 24px;
          }
        }

        /* MOBILE */
        @media (max-width: 700px) {

          .open-positions-section {
            padding-bottom: 85px;
          }

          .open-positions-container {
            max-width: 100%;
            padding: 0 22px;
          }

          .open-positions-title {
            font-size: 34px;
          }

          .positions-list {
            margin-top: 45px;
          }

          .position-row {
            min-height: auto;

            display: flex;
            flex-direction: column;

            align-items: flex-start;

            gap: 14px;

            padding-bottom: 30px;
          }

          .position-name {
            font-size: 22px;
            line-height: 1.3;
            white-space: normal;
          }

          .position-details {
            width: 100%;
            gap: 25px;
          }

          .position-detail {
            font-size: 13px;
            gap: 8px;
          }

          .position-detail svg {
            width: 15px;
            height: 15px;
          }

          .positions-button-wrapper {
            margin-top: 15px;
          }

          .all-vacancies-btn {
            min-width: 125px;
            height: 41px;
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}

export default OpenPositions;