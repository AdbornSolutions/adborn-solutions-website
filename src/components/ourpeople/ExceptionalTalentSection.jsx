import talentOrbit from "../../assets/images/talent-orbit.png";

function ExceptionalTalentSection() {
  return (
    <section className="exceptional-talent-section">
      <div className="exceptional-talent-container">

        {/* LEFT SIDE - TALENT ORBIT IMAGE */}
        <div className="exceptional-talent-visual">
          <img
            src={talentOrbit}
            alt="Exceptional talent sourced from across the globe"
            className="talent-orbit-image"
          />
        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div className="exceptional-talent-content">

          <h2>
            Exceptional talent sourced
            <br />
            from across the globe.
          </h2>

          <p>
            AdBorn Solutions was designed for the digital era. While others
            struggled to adapt to remote work, we had already perfected the
            art. By handpicking exceptional talent from across the globe,
            we’ve streamlined processes to ensure seamless collaboration and
            outstanding results, no matter your location.
          </p>

          <p>
            This grants your business access to premier marketing and design
            expertise without boundaries or compromises.
          </p>

        </div>

      </div>

      <style>{`

        /* ================================
           MAIN SECTION
        ================================= */

        .exceptional-talent-section {
          width: 100%;
          min-height: 720px;

          background: #000;

          color: #fff;

          padding: 105px 0 115px;

          box-sizing: border-box;

          overflow: hidden;
        }


        /* ================================
           CONTAINER
        ================================= */

        .exceptional-talent-container {
          width: 100%;
          max-width: 1320px;

          margin: 0 auto;

          padding: 0 60px;

          display: grid;

          grid-template-columns:
            minmax(0, 1fr)
            minmax(0, 1fr);

          align-items: center;

          column-gap: 75px;

          box-sizing: border-box;
        }


        /* ================================
           LEFT IMAGE
        ================================= */

        .exceptional-talent-visual {
          width: 100%;

          display: flex;

          align-items: center;

          justify-content: center;

          box-sizing: border-box;
        }


        .talent-orbit-image {
          width: 100%;

          max-width: 560px;

          height: auto;

          display: block;

          object-fit: contain;
        }


        /* ================================
           RIGHT CONTENT
        ================================= */

        .exceptional-talent-content {
          width: 100%;

          max-width: 620px;

          box-sizing: border-box;
        }


        .exceptional-talent-content h2 {
          margin: 0 0 25px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 42px;

          line-height: 1.18;

          font-weight: 400;

          letter-spacing: -0.3px;
        }


        .exceptional-talent-content p {
          margin: 0 0 28px;

          color: #777;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          line-height: 1.55;

          font-weight: 400;
        }


        .exceptional-talent-content p:last-child {
          margin-bottom: 0;
        }


        /* ================================
           LARGE TABLET
        ================================= */

        @media (max-width: 1100px) {

          .exceptional-talent-container {
            padding: 0 45px;

            column-gap: 50px;
          }


          .talent-orbit-image {
            max-width: 500px;
          }


          .exceptional-talent-content h2 {
            font-size: 37px;
          }


          .exceptional-talent-content p {
            font-size: 15px;
          }
        }


        /* ================================
           TABLET
        ================================= */

        @media (max-width: 850px) {

          .exceptional-talent-section {
            min-height: auto;

            padding: 80px 0 90px;
          }


          .exceptional-talent-container {
            grid-template-columns: 1fr;

            row-gap: 65px;

            padding: 0 40px;
          }


          .exceptional-talent-visual {
            width: 100%;
          }


          .talent-orbit-image {
            width: 100%;

            max-width: 500px;
          }


          .exceptional-talent-content {
            max-width: 700px;

            margin: 0 auto;
          }


          .exceptional-talent-content h2 {
            font-size: 38px;
          }
        }


        /* ================================
           MOBILE
        ================================= */

        @media (max-width: 600px) {

          .exceptional-talent-section {
            padding: 65px 0 75px;
          }


          .exceptional-talent-container {
            padding: 0 24px;

            row-gap: 45px;
          }


          .talent-orbit-image {
            width: 100%;

            max-width: 420px;
          }


          .exceptional-talent-content h2 {
            margin-bottom: 20px;

            font-size: 32px;

            line-height: 1.2;
          }


          .exceptional-talent-content p {
            font-size: 14px;

            line-height: 1.65;

            margin-bottom: 24px;
          }
        }


        /* ================================
           SMALL MOBILE
        ================================= */

        @media (max-width: 420px) {

          .exceptional-talent-section {
            padding: 55px 0 65px;
          }


          .exceptional-talent-container {
            padding: 0 18px;

            row-gap: 38px;
          }


          .talent-orbit-image {
            max-width: 350px;
          }


          .exceptional-talent-content h2 {
            font-size: 29px;
          }


          .exceptional-talent-content p {
            font-size: 13.5px;
          }
        }

      `}</style>
    </section>
  );
}

export default ExceptionalTalentSection;