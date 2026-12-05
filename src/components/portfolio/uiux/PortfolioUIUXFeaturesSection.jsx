

import responsiveDesign from "../../../assets/images/about/portfolio/uiux-responsive-design.jpg";
import userNavigation from "../../../assets/images/about/portfolio/uiux-user-navigation.jpg";
import highQualityContent from "../../../assets/images/about/portfolio/uiux-high-quality-content.jpg";
import regularMaintenance from "../../../assets/images/about/portfolio/uiux-regular-maintenance.jpg";
import darkLightMode from "../../../assets/images/about/portfolio/uiux-dark-light-mode.jpg";

function PortfolioUIUXWhatCanYouDoSection() {
  return (
    <section className="uiux-what-section">
      <div className="uiux-what-container">

        {/* LEFT COLUMN */}
        <div className="uiux-side-column">

          {/* Responsive Design */}
          <div className="uiux-side-card">
            <h3>Responsive Design</h3>

            <div className="uiux-side-image">
              <img
                src={responsiveDesign}
                alt="Responsive Design"
              />
            </div>
          </div>

          {/* User-Friendly Navigation */}
          <div className="uiux-side-card">
            <h3>User-Friendly Navigation</h3>

            <div className="uiux-side-image">
              <img
                src={userNavigation}
                alt="User-Friendly Navigation"
              />
            </div>
          </div>

        </div>


        {/* CENTER */}
        <div className="uiux-center-column">

          <div className="uiux-center-card">
            <img
              src={darkLightMode}
              alt="Light and Dark Mode"
            />
          </div>

        </div>


        {/* RIGHT COLUMN */}
        <div className="uiux-side-column">

          {/* High Quality Content */}
          <div className="uiux-side-card">
            <h3>
              High-Quality Content &amp;
              <br />
              Images
            </h3>

            <div className="uiux-side-image">
              <img
                src={highQualityContent}
                alt="High Quality Content and Images"
              />
            </div>
          </div>


          {/* Regular Updates */}
          <div className="uiux-side-card">
            <h3>
              Regular Updates &amp;
              <br />
              Maintenance
            </h3>

            <div className="uiux-side-image">
              <img
                src={regularMaintenance}
                alt="Regular Updates and Maintenance"
              />
            </div>
          </div>

        </div>

      </div>


      <style>{`

        .uiux-what-section {
          width: 100%;
          background: #000;
          padding: 85px 0 100px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .uiux-what-container {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 28px;

          display: grid;

          grid-template-columns:
            minmax(260px, 1fr)
            minmax(500px, 2fr)
            minmax(260px, 1fr);

          gap: 28px;

          align-items: center;
          box-sizing: border-box;
        }


        /* LEFT / RIGHT COLUMNS */

        .uiux-side-column {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }


        /* SIDE CARD */

        .uiux-side-card {
          width: 100%;
          min-height: 255px;

          background: #fff;

          border-radius: 12px;

          padding: 14px 14px 16px;

          box-sizing: border-box;

          display: flex;
          flex-direction: column;

          border: 2px solid #53eaff;

          box-shadow:
            0 0 8px rgba(77, 226, 255, 0.9),
            0 0 18px rgba(77, 226, 255, 0.45),
            inset 0 0 3px rgba(255, 255, 255, 0.8);
        }


        /* CARD TITLE */

        .uiux-side-card h3 {
          margin: 0;

          min-height: 58px;

          display: flex;
          align-items: center;
          justify-content: center;

          text-align: center;

          color: #111;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 24px;

          line-height: 1.2;

          font-weight: 400;

          padding: 0 10px 8px;

          box-sizing: border-box;
        }


        /* SIDE IMAGE */

        .uiux-side-image {
          width: 100%;
          height: 175px;

          overflow: hidden;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #fff;

          border-radius: 5px;
        }


        .uiux-side-image img {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: contain;
        }


        /* CENTER */

        .uiux-center-column {
          width: 100%;

          display: flex;
          align-items: center;
          justify-content: center;
        }


        .uiux-center-card {
          width: 100%;

          display: flex;
          align-items: center;
          justify-content: center;

          overflow: hidden;

          border-radius: 14px;
        }


        .uiux-center-card img {
          width: 100%;
          height: auto;

          max-height: 570px;

          display: block;

          object-fit: contain;

          border-radius: 14px;
        }


        /* TABLET */

        @media (max-width: 1100px) {

          .uiux-what-container {
            grid-template-columns:
              minmax(220px, 1fr)
              minmax(400px, 1.7fr)
              minmax(220px, 1fr);

            gap: 20px;

            padding: 0 22px;
          }

          .uiux-side-card {
            min-height: 225px;
          }

          .uiux-side-card h3 {
            font-size: 21px;
          }

          .uiux-side-image {
            height: 145px;
          }

        }


        /* MOBILE / TABLET */

        @media (max-width: 900px) {

          .uiux-what-section {
            padding: 65px 0 75px;
          }

          .uiux-what-container {
            grid-template-columns: 1fr;

            max-width: 720px;

            gap: 24px;
          }

          .uiux-center-column {
            order: 1;
          }

          .uiux-side-column:first-child {
            order: 2;
          }

          .uiux-side-column:last-child {
            order: 3;
          }

          .uiux-center-card img {
            max-height: none;
          }

          .uiux-side-column {
            display: grid;

            grid-template-columns: 1fr 1fr;

            gap: 20px;
          }

        }


        /* SMALL MOBILE */

        @media (max-width: 600px) {

          .uiux-what-section {
            padding: 50px 0 60px;
          }

          .uiux-what-container {
            padding: 0 16px;
          }

          .uiux-side-column {
            grid-template-columns: 1fr;

            gap: 18px;
          }

          .uiux-side-card {
            min-height: 250px;
          }

          .uiux-side-card h3 {
            font-size: 21px;
          }

          .uiux-side-image {
            height: 175px;
          }

          .uiux-center-card img {
            width: 100%;
          }

        }

      `}</style>
    </section>
  );
}

export default PortfolioUIUXWhatCanYouDoSection;
