
import ecommerceImage from "../../../assets/images/industries/ecommerce-hero.png";

function EcommerceHero() {
  return (
    <section className="ecommerce-hero-section">
      <div className="ecommerce-hero-container">

        {/* LEFT CONTENT */}
        <div className="ecommerce-hero-content">

          <h1>
            All Your E-commerce Marketing
            <br />
            <span>
              Needs in One Simple Monthly
              <br />
              Subscription
            </span>
          </h1>

          <p className="ecommerce-hero-description">
            Transparent Hourly Billing &amp; Expert Marketing with
            <br className="ecommerce-desktop-break" />
            Adborn Solutions’ All-in-One E-commerce Subscription
          </p>

          <div className="ecommerce-hero-bottom">

            <a href="/contact" className="ecommerce-hero-button">
              Unlock Your Demo
            </a>

            <p>
              Creative design, smart development,
              <br />
              targeted ads, and more all included in a
              <br />
              single marketing subscription.
            </p>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="ecommerce-hero-image-wrapper">
          <img
            src={ecommerceImage}
            alt="E-commerce Marketing Solutions"
            className="ecommerce-hero-image"
          />
        </div>

      </div>

      <style>{`

        .ecommerce-hero-section {
          width: 100%;
          min-height: 545px;
          padding: 125px 0 55px;
          background: #000000;
          color: #ffffff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .ecommerce-hero-container {
          width: 100%;
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 35px;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 35px;
          box-sizing: border-box;
        }

        /* LEFT CONTENT */

        .ecommerce-hero-content {
          width: 100%;
          max-width: 700px;
        }

        .ecommerce-hero-content h1 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 44px;
          line-height: 1.25;
          font-weight: 700;
        }

        .ecommerce-hero-content h1 span {
          color: #9270cf;
        }

        .ecommerce-hero-description {
          margin: 20px 0 0;
          color: #999999;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.6;
          font-weight: 400;
        }

        /* BUTTON AND DESCRIPTION */

        .ecommerce-hero-bottom {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          margin-top: 25px;
        }

        .ecommerce-hero-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          min-width: 205px;
          min-height: 50px;
          padding: 0 22px;
          border-radius: 35px;
          background: linear-gradient(
            100deg,
            #4b13c6,
            #5420b9
          );
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .ecommerce-hero-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(105, 55, 220, 0.35);
        }

        .ecommerce-hero-bottom p {
          margin: 0;
          color: #999999;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* RIGHT IMAGE */

        .ecommerce-hero-image-wrapper {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ecommerce-hero-image {
          display: block;
          width: 100%;
          max-width: 480px;
          height: auto;
          object-fit: contain;
        }

        /* TABLET */

        @media (max-width: 900px) {

          .ecommerce-hero-section {
            padding: 110px 0 55px;
          }

          .ecommerce-hero-container {
            grid-template-columns: 1fr 0.8fr;
            gap: 20px;
            padding: 0 30px;
          }

          .ecommerce-hero-content h1 {
            font-size: 35px;
          }

          .ecommerce-hero-description {
            font-size: 15px;
          }

          .ecommerce-hero-bottom {
            flex-wrap: wrap;
          }

          .ecommerce-hero-bottom p {
            font-size: 14px;
          }

          .ecommerce-hero-image {
            max-width: 380px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {

          .ecommerce-hero-section {
            min-height: auto;
            padding: 80px 0 45px;
          }

          .ecommerce-hero-container {
            grid-template-columns: 1fr;
            gap: 30px;
            padding: 0 22px;
          }

          .ecommerce-hero-content {
            max-width: 100%;
          }

          .ecommerce-hero-content h1 {
            font-size: 30px;
            line-height: 1.3;
          }

          .ecommerce-hero-content h1 br {
            display: none;
          }

          .ecommerce-hero-description {
            margin-top: 17px;
            font-size: 14px;
            line-height: 1.6;
          }

          .ecommerce-desktop-break {
            display: none;
          }

          .ecommerce-hero-bottom {
            flex-direction: column;
            gap: 15px;
            margin-top: 22px;
          }

          .ecommerce-hero-button {
            min-width: 190px;
            min-height: 46px;
            font-size: 15px;
          }

          .ecommerce-hero-bottom p {
            font-size: 14px;
            line-height: 1.6;
          }

          .ecommerce-hero-image-wrapper {
            margin-top: 5px;
          }

          .ecommerce-hero-image {
            width: 100%;
            max-width: 350px;
          }
        }

      `}</style>
    </section>
  );
}

export default EcommerceHero;
