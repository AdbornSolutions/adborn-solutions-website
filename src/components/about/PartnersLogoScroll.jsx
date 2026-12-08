
import humthreadsLogo from "../../assets/images/humthreads-white.png";
import supremeDecoreLogo from "../../assets/images/supreme-decore-white.png";
import vastuvanLogo from "../../assets/images/vastuvan-white.png";
import artiAgenciesLogo from "../../assets/images/adbornbgremovelogo.png";
import keautyLogo from "../../assets/images/k-beauty-white.png";
import chandrikaLogo from "../../assets/images/chandrika-white.png";
import hackersLogo from "../../assets/images/hackers-white.png";

const PartnersLogoScroll = () => {
  const logos = [
    {
      src: humthreadsLogo,
      alt: "Humthreads",
    },
    {
      src: supremeDecoreLogo,
      alt: "The Supreme Decore",
    },
    {
      src: vastuvanLogo,
      alt: "Vastuvann",
    },
    {
      src: artiAgenciesLogo,
      alt: "arti Agencies",
    },
    {
      src: keautyLogo,
      alt: "Keauty Beauty",
    },
    {
      src: chandrikaLogo,
      alt: "Chandrika Ceramics",
    },
    {
      src: hackersLogo,
      alt: "Hackers Security Services",
    },
  ];

  // Duplicate logos for seamless infinite scrolling
  const infiniteLogos = [...logos, ...logos];

  return (
    <section className="partners-logo-section">

      {/* Heading */}
      <div className="partners-logo-heading">
        <h2>
          Our Partners Stand Strong with the best in Venture.
        </h2>
      </div>

      {/* Infinite Logo Slider */}
      <div className="partners-logo-slider">
        <div className="partners-logo-track">

          {infiniteLogos.map((logo, index) => (
            <div
              className="partner-logo-item"
              key={`${logo.alt}-${index}`}
            >
              <img
                src={logo.src}
                alt={logo.alt}
              />
            </div>
          ))}

        </div>
      </div>

      <style>{`

        /* ================================
           MAIN SECTION
        ================================= */

        .partners-logo-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 0 0 95px;
          overflow: hidden;
          box-sizing: border-box;
        }


        /* ================================
           HEADING
        ================================= */

        .partners-logo-heading {
          width: 100%;
          text-align: center;
          padding: 0 20px;
          box-sizing: border-box;
          margin-bottom: 65px;
        }

        .partners-logo-heading h2 {
          margin: 0;
          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 34px;
          line-height: 1.2;
          font-weight: 400;

          letter-spacing: 0;

          white-space: nowrap;
        }


        /* ================================
           SLIDER
        ================================= */

        .partners-logo-slider {
          width: 100%;
          overflow: hidden;
          position: relative;
        }


        /* ================================
           MOVING TRACK
        ================================= */

        .partners-logo-track {
          display: flex;
          align-items: center;

          width: max-content;

          animation: partnersInfiniteScroll 28s linear infinite;

          will-change: transform;
        }


        /* ================================
           LOGO ITEM
        ================================= */

        .partner-logo-item {
          width: 170px;
          min-width: 170px;

          height: 90px;

          margin-right: 45px;

          display: flex;
          align-items: center;
          justify-content: center;

          box-sizing: border-box;
        }


        /* ================================
           LOGO IMAGE
        ================================= */

        .partner-logo-item img {
          display: block;

          width: auto;
          max-width: 145px;
          height: auto;
          max-height: 58px;

          object-fit: contain;

          opacity: 0.75;

          filter: brightness(0.85);

          transition:
            opacity 0.3s ease,
            filter 0.3s ease,
            transform 0.3s ease;
        }


        .partner-logo-item:hover img {
          opacity: 1;
          filter: brightness(1);
          transform: scale(1.05);
        }


        /* ================================
           INFINITE ANIMATION
        ================================= */

        @keyframes partnersInfiniteScroll {

          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(
              calc(-50% - 22.5px)
            );
          }

        }


        /* ================================
           RESPONSIVE
        ================================= */

        @media (max-width: 1100px) {

          .partners-logo-heading {
            margin-bottom: 55px;
          }

          .partners-logo-heading h2 {
            font-size: 31px;
          }

          .partner-logo-item {
            width: 155px;
            min-width: 155px;
            margin-right: 35px;
          }

          .partner-logo-item img {
            max-width: 135px;
            max-height: 54px;
          }

        }


        @media (max-width: 768px) {

          .partners-logo-section {
            padding-bottom: 75px;
          }

          .partners-logo-heading {
            margin-bottom: 45px;
            padding: 0 25px;
          }

          .partners-logo-heading h2 {
            font-size: 27px;
            white-space: normal;
          }

          .partner-logo-item {
            width: 140px;
            min-width: 140px;
            height: 80px;
            margin-right: 30px;
          }

          .partner-logo-item img {
            max-width: 120px;
            max-height: 48px;
          }

          .partners-logo-track {
            animation-duration: 24s;
          }

        }


        @media (max-width: 480px) {

          .partners-logo-section {
            padding-bottom: 60px;
          }

          .partners-logo-heading {
            margin-bottom: 35px;
          }

          .partners-logo-heading h2 {
            font-size: 23px;
            line-height: 1.3;
          }

          .partner-logo-item {
            width: 120px;
            min-width: 120px;
            height: 70px;
            margin-right: 25px;
          }

          .partner-logo-item img {
            max-width: 105px;
            max-height: 42px;
          }

          .partners-logo-track {
            animation-duration: 20s;
          }

        }

      `}</style>

    </section>
  );
};

export default PartnersLogoScroll;