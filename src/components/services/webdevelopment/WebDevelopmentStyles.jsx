

function WebDevelopmentStyles() {
  const styles = [
    {
      title: "Business Websites",
      className: "business",
    },
    {
      title: "Landing Pages",
      className: "landing",
    },
    {
      title: "Newsletter Campaign",
      className: "newsletter",
    },
    {
      title: "CMS Development",
      className: "cms",
    },
    {
      title: "Web Applications",
      className: "applications",
    },
  ];

  return (
    <>
      <section className="webdev-styles-section">
        <div className="webdev-styles-container">

          {/* LEFT SIDE - FLOATING LABELS */}
          <div className="webdev-styles-visual">
            {styles.map((item, index) => (
              <div
                key={item.title}
                className={`webdev-style-label ${item.className}`}
                style={{ "--label-index": index }}
              >
                {item.title}
              </div>
            ))}
          </div>

          {/* RIGHT SIDE - CONTENT */}
          <div className="webdev-styles-content">
            <h2>Development styles</h2>

            <p>
              We create and execute various campaigns tailored for every industry.
            </p>
          </div>

        </div>
      </section>

      <style>{`
        .webdev-styles-section {
          width: 100%;
          min-height: 470px;
          background: #000;
          color: #fff;
          padding: 55px 6%;
          box-sizing: border-box;
          overflow: hidden;
          display: flex;
          align-items: center;
        }

        .webdev-styles-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 50px;
        }

        /* LEFT VISUAL */
        .webdev-styles-visual {
          position: relative;
          width: 100%;
          height: 350px;
        }

        .webdev-style-label {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 19px 30px;
          min-height: 88px;
          box-sizing: border-box;
          background: #000;
          color: #fff;
          border: 2px solid;
          border-radius: 35px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 28px;
          font-weight: 400;
          white-space: nowrap;
          animation: webdevLabelFloat 4s ease-in-out infinite;
          animation-delay: calc(var(--label-index) * -0.7s);
          transition:
            box-shadow 0.3s ease,
            background 0.3s ease;
        }

        .webdev-style-label:hover {
          background: #101010;
          box-shadow: 0 0 18px currentColor;
        }

        /* INDIVIDUAL LABEL POSITIONS */
        .webdev-style-label.business {
          width: 340px;
          top: 0;
          left: 48%;
          transform: rotate(4deg);
          border-color: #18834e;
          color: #fff;
        }

        .webdev-style-label.landing {
          width: 265px;
          top: 100px;
          left: 40%;
          transform: rotate(0deg);
          border-color: #6650b5;
          color: #fff;
        }

        .webdev-style-label.newsletter {
          width: 280px;
          top: 160px;
          left: 48%;
          transform: rotate(0deg);
          border-color: #d52b2b;
          color: #fff;
          font-size: 22px;
        }

        .webdev-style-label.cms {
          width: 290px;
          top: 170px;
          left: 4%;
          transform: rotate(-10deg);
          border-color: #55ad71;
          color: #fff;
        }

        .webdev-style-label.applications {
          width: 275px;
          top: 245px;
          left: 55%;
          transform: rotate(0deg);
          border-color: #7961bd;
          color: #fff;
        }

        /* RIGHT CONTENT */
        .webdev-styles-content {
          text-align: center;
          padding: 0 0 0 15px;
        }

        .webdev-styles-content h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(36px, 3.5vw, 48px);
          font-weight: 400;
          color: #fff;
          line-height: 1.2;
          margin: 0 0 42px;
        }

        .webdev-styles-content p {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.6;
          color: #fff;
          margin: 0;
        }

        /* FLOATING ANIMATION */
        @keyframes webdevLabelFloat {
          0%, 100% {
            translate: 0 0;
          }

          50% {
            translate: 0 -7px;
          }
        }

        /* TABLET */
        @media (max-width: 1000px) {
          .webdev-styles-container {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .webdev-styles-visual {
            max-width: 650px;
            margin: 0 auto;
          }

          .webdev-styles-content {
            padding: 20px 0;
          }

          .webdev-styles-content h2 {
            margin-bottom: 20px;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .webdev-styles-section {
            padding: 45px 5%;
          }

          .webdev-styles-visual {
            height: 300px;
            transform: scale(0.72);
            transform-origin: top left;
            width: 138%;
            margin-bottom: -75px;
          }

          .webdev-style-label {
            font-size: 20px;
            min-height: 72px;
            padding: 15px 20px;
          }

          .webdev-style-label.business {
            width: 280px;
            left: 30%;
          }

          .webdev-style-label.landing {
            width: 220px;
            left: 25%;
          }

          .webdev-style-label.newsletter {
            width: 240px;
            left: 35%;
            font-size: 18px;
          }

          .webdev-style-label.cms {
            width: 250px;
            left: 0;
          }

          .webdev-style-label.applications {
            width: 240px;
            left: 40%;
          }

          .webdev-styles-content h2 {
            font-size: 34px;
            margin-bottom: 20px;
          }

          .webdev-styles-content p {
            font-size: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .webdev-style-label {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

export default WebDevelopmentStyles;
