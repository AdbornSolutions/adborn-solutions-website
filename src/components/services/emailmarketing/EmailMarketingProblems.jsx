
import { X, Check } from "lucide-react";

function EmailMarketingProblems() {
  const problems = [
    "Struggling to build an engaged email subscriber base",
    "Wasting budget on low-ROI email campaigns",
    "Creating generic, uninspiring email content",
    "Lacking clear strategic direction for email campaigns",
  ];

  const solutions = [
    "We grow your email subscribers with targeted, engaging strategies.",
    "We optimize email campaigns to maximize ROI and deliver measurable results.",
    "We create engaging, tailored email content to captivate and drive action.",
    "We deliver data-driven email strategies to ensure campaign success.",
  ];

  return (
    <section className="email-problem-section">

      <div className="email-problem-container">

        {/* SECTION HEADING */}

        <div className="email-problem-heading">
          <h2>Effective solutions for high impact</h2>
        </div>


        {/* PROBLEM AND SOLUTION */}

        <div className="email-problem-grid">

          {/* LEFT: PROBLEM */}

          <div className="email-problem-content">

            <h3>Problem</h3>

            <div className="email-problem-list">

              {problems.map((problem, index) => (
                <div
                  className="email-problem-item"
                  key={index}
                >

                  <span className="email-cross-icon">
                    <X size={14} strokeWidth={3} />
                  </span>

                  <p>{problem}</p>

                </div>
              ))}

            </div>

          </div>


          {/* RIGHT: SOLUTION */}

          <div className="email-solution-box">

            <h3>Solution</h3>

            <div className="email-solution-list">

              {solutions.map((solution, index) => (
                <div
                  className="email-solution-item"
                  key={index}
                >

                  <span className="email-check-icon">
                    <Check size={13} strokeWidth={3} />
                  </span>

                  <p>{solution}</p>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>


      <style>{`

        /* ===================================
           MAIN SECTION
        =================================== */

        .email-problem-section {
          width: 100%;
          background: #000000;
          color: #ffffff;
          padding: 30px 0 65px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .email-problem-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 65px;
          box-sizing: border-box;
        }


        /* ===================================
           HEADING
        =================================== */

        .email-problem-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 50px;
        }

        .email-problem-heading h2 {
          margin: 0;
          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 38px;
          line-height: 1.3;
          font-weight: 400;
        }


        /* ===================================
           MAIN GRID
        =================================== */

        .email-problem-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 55px;
          width: 100%;
        }


        /* ===================================
           LEFT PROBLEM CONTENT
        =================================== */

        .email-problem-content {
          width: 100%;
        }

        .email-problem-content h3 {
          margin: 0 0 22px 30px;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 32px;
          line-height: 1.2;
          font-weight: 700;
        }

        .email-problem-list {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .email-problem-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .email-problem-item p {
          margin: 0;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 16px;
          line-height: 1.5;
          font-weight: 400;
        }


        /* ===================================
           CROSS ICON
        =================================== */

        .email-cross-icon {
          flex-shrink: 0;

          width: 20px;
          height: 20px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-top: 1px;

          border-radius: 50%;

          background: #a6a6a6;
          color: #222222;
        }


        /* ===================================
           RIGHT SOLUTION BOX
        =================================== */

        .email-solution-box {
          width: 100%;
          min-height: 310px;

          padding: 35px 62px;

          background: #666ee8;

          border-radius: 29px;

          box-sizing: border-box;

          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .email-solution-box h3 {
          margin: 0 0 22px 0;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 32px;
          line-height: 1.2;
          font-weight: 400;
        }

        .email-solution-list {
          display: flex;
          flex-direction: column;
          gap: 17px;
        }

        .email-solution-item {
          display: flex;
          align-items: flex-start;
          gap: 2px;
        }

        .email-solution-item p {
          margin: 0;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 15px;
          line-height: 1.5;
          font-weight: 400;
        }


        /* ===================================
           CHECK ICON
        =================================== */

        .email-check-icon {
          flex-shrink: 0;

          width: 20px;
          height: 20px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-top: 1px;
          margin-right: 1px;

          border-radius: 50%;

          background: #ffffff;
          color: #666ee8;
        }


        /* ===================================
           TABLET
        =================================== */

        @media(max-width: 1024px) {

          .email-problem-container {
            padding: 0 35px;
          }

          .email-problem-grid {
            gap: 30px;
          }

          .email-problem-heading h2 {
            font-size: 34px;
          }

          .email-solution-box {
            padding: 30px;
          }

          .email-problem-content h3,
          .email-solution-box h3 {
            font-size: 28px;
          }

          .email-problem-item p,
          .email-solution-item p {
            font-size: 14px;
          }

        }


        /* ===================================
           MOBILE
        =================================== */

        @media(max-width: 650px) {

          .email-problem-section {
            padding: 35px 0 45px;
          }

          .email-problem-container {
            padding: 0 20px;
          }

          .email-problem-heading {
            margin-bottom: 35px;
          }

          .email-problem-heading h2 {
            font-size: 27px;
            line-height: 1.35;
          }

          .email-problem-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .email-problem-content h3 {
            margin-left: 0;
            margin-bottom: 20px;
            font-size: 27px;
          }

          .email-problem-list {
            gap: 16px;
          }

          .email-problem-item p {
            font-size: 14px;
          }

          .email-solution-box {
            min-height: auto;
            padding: 28px 23px;
            border-radius: 23px;
          }

          .email-solution-box h3 {
            font-size: 27px;
            margin-bottom: 20px;
          }

          .email-solution-list {
            gap: 16px;
          }

          .email-solution-item p {
            font-size: 14px;
            line-height: 1.5;
          }

        }


        /* ===================================
           SMALL MOBILE
        =================================== */

        @media(max-width: 380px) {

          .email-problem-heading h2 {
            font-size: 24px;
          }

          .email-problem-content h3,
          .email-solution-box h3 {
            font-size: 25px;
          }

          .email-solution-box {
            padding: 25px 18px;
          }

        }

      `}</style>

    </section>
  );
}

export default EmailMarketingProblems;
