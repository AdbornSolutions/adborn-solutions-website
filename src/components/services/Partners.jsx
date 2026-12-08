
import artiLogo from "../../assets/images/adbornbgremovelogo.png";
import keautyLogo from "../../assets/images/k-beauty-white.png";
import chandrikaLogo from "../../assets/images/chandrika-white.png";
import hackersLogo from "../../assets/images/hackers-white.png";
import humthreadsLogo from "../../assets/images/humthreads-white.png";
import supremeLogo from "../../assets/images/supreme-decore-white.png";
import vastuvanLogo from "../../assets/images/vastuvan-white.png";
import bansalLogo from "../../assets/images/bansal-classes-white.png";

function Partners() {
  const partners = [
    {
      name: "Arti Agencies",
      image: artiLogo,
    },
    {
      name: "Keauty Beauty",
      image: keautyLogo,
    },
    {
      name: "Chandrika Ceramics",
      image: chandrikaLogo,
    },
    {
      name: "HSS Hackers",
      image: hackersLogo,
    },
    {
      name: "Hum Threads",
      image: humthreadsLogo,
    },
    {
      name: "The Supreme Decor",
      image: supremeLogo,
    },
    {
      name: "Vastuvann",
      image: vastuvanLogo,
    },
    {
      name: "Bansal Classes",
      image: bansalLogo,
    },
  ];

  // Duplicate logos for seamless infinite scrolling
  const logos = [...partners, ...partners];

  return (
    <section className="partners-section">

      {/* Heading */}
      <h2>
        Our Partners Stand Strong with the best in Venture.
      </h2>

      {/* Logo Slider */}
      <div className="partners-slider">
        <div className="partners-track">

          {logos.map((partner, index) => (
            <div className="partner-logo" key={index}>
              <img
                src={partner.image}
                alt={partner.name}
              />
            </div>
          ))}

        </div>
      </div>

      <style>{`
        .partners-section {
          width: 100%;
          background: #000;
          color: #fff;
          overflow: hidden;
          padding: 70px 0 100px;
        }

        .partners-section h2 {
          margin: 0 auto 115px;
          padding: 0 20px;

          max-width: 1000px;

          text-align: center;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 38px;
          font-weight: 400;
          line-height: 1.2;

          color: #fff;
        }

        .partners-slider {
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        .partners-track {
          display: flex;
          align-items: center;

          width: max-content;

          animation: partnerScroll 32s linear infinite;
        }

        .partner-logo {
          width: 190px;
          height: 100px;

          flex: 0 0 190px;

          margin-right: 65px;

          display: flex;
          align-items: center;
          justify-content: center;
        }

        .partner-logo img {
          display: block;

          width: auto;
          height: auto;

          max-width: 180px;
          max-height: 90px;

          object-fit: contain;
        }

        @keyframes partnerScroll {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        /* Pause scrolling on hover */
        .partners-slider:hover .partners-track {
          animation-play-state: paused;
        }

        @media (max-width: 768px) {
          .partners-section {
            padding: 50px 0 70px;
          }

          .partners-section h2 {
            font-size: 28px;
            margin-bottom: 70px;
          }

          .partner-logo {
            width: 150px;
            height: 80px;
            flex-basis: 150px;
            margin-right: 40px;
          }

          .partner-logo img {
            max-width: 140px;
            max-height: 70px;
          }

          .partners-track {
            animation-duration: 25s;
          }
        }
      `}</style>

    </section>
  );
}

export default Partners;