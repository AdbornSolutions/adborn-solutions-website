
import cssLogo from "../../../assets/images/technologies/css3-original.svg";
import javascriptLogo from "../../../assets/images/technologies/javascript-original.svg";
import nodeLogo from "../../../assets/images/technologies/nodejs-original.svg";
import reactLogo from "../../../assets/images/technologies/react-original.svg";
import wordpressLogo from "../../../assets/images/technologies/wordpress-original.svg";

function WebDevelopmentTechnologies() {
  const technologies = [
    {
      name: "CSS3",
      image: cssLogo,
      className: "tech-css",
    },
    {
      name: "JavaScript",
      image: javascriptLogo,
      className: "tech-javascript",
    },
    {
      name: "WordPress",
      image: wordpressLogo,
      className: "tech-wordpress",
    },
    {
      name: "Node.js",
      image: nodeLogo,
      className: "tech-node",
    },
    {
      name: "React",
      image: reactLogo,
      className: "tech-react",
    },
  ];

  return (
    <>
      <section className="webdev-tech-section">
        <div className="webdev-tech-container">

          <h2 className="webdev-tech-heading">
            Technology we used
          </h2>

          <div className="webdev-tech-logos">
            {technologies.map((tech, index) => (
              <div
                className={`webdev-tech-item ${tech.className}`}
                key={tech.name}
                style={{ "--tech-index": index }}
              >
                <img
                  src={tech.image}
                  alt={tech.name}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      <style>{`
        .webdev-tech-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 48px 6.7% 65px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .webdev-tech-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
        }

        /* HEADING */
        .webdev-tech-heading {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 20px;
          font-weight: 600;
          line-height: 1.4;
          color: #fff;
          margin: 0 0 28px;
        }

        /* LOGO ROW */
        .webdev-tech-logos {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 35px;
        }

        .webdev-tech-item {
          flex: 1;
          min-width: 0;
          height: 105px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          animation: techFloat 3s ease-in-out infinite;
          animation-delay: calc(var(--tech-index) * 0.25s);
        }

        .webdev-tech-item img {
          width: 78px;
          height: 78px;
          object-fit: contain;
          display: block;
          transition:
            transform 0.35s ease,
            filter 0.35s ease;
          filter: drop-shadow(0 0 0 transparent);
        }

        /* INDIVIDUAL LOGO SIZES */
        .webdev-tech-item.tech-css img {
          width: 65px;
          height: 65px;
        }

        .webdev-tech-item.tech-javascript img {
          width: 65px;
          height: 65px;
        }

        .webdev-tech-item.tech-wordpress img {
          width: 80px;
          height: 80px;
        }

        .webdev-tech-item.tech-node img {
          width: 80px;
          height: 80px;
        }

        .webdev-tech-item.tech-react img {
          width: 85px;
          height: 85px;
        }

        /* HOVER GLOW */
        .webdev-tech-item:hover img {
          transform: scale(1.18);
          filter:
            drop-shadow(0 0 7px rgba(128, 91, 255, 0.9))
            drop-shadow(0 0 17px rgba(128, 91, 255, 0.55));
        }

        /* FLOATING ANIMATION */
        @keyframes techFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }

        /* TABLET */
        @media (max-width: 900px) {
          .webdev-tech-section {
            padding: 45px 5%;
          }

          .webdev-tech-logos {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 20px;
          }

          .webdev-tech-item {
            height: 85px;
          }
        }

        /* MOBILE */
        @media (max-width: 550px) {
          .webdev-tech-section {
            padding: 38px 6% 45px;
          }

          .webdev-tech-heading {
            font-size: 18px;
            margin-bottom: 22px;
          }

          .webdev-tech-logos {
            grid-template-columns: repeat(3, 1fr);
            gap: 18px 10px;
          }

          .webdev-tech-item {
            height: 75px;
          }

          .webdev-tech-item img,
          .webdev-tech-item.tech-css img,
          .webdev-tech-item.tech-javascript img,
          .webdev-tech-item.tech-wordpress img,
          .webdev-tech-item.tech-node img,
          .webdev-tech-item.tech-react img {
            width: 55px;
            height: 55px;
          }
        }

        /* REDUCED MOTION */
        @media (prefers-reduced-motion: reduce) {
          .webdev-tech-item {
            animation: none;
          }

          .webdev-tech-item img {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}

export default WebDevelopmentTechnologies;
