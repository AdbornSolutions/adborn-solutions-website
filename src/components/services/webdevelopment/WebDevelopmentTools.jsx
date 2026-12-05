
import { Link } from "react-router-dom";

// TEAM IMAGES - EXISTING ASSETS FOLDER
import subhodh from "../../../assets/images/team/subhodh-manjarkhede.jpg";
import samad from "../../../assets/images/team/samad-p1.webp";
import mayuri from "../../../assets/images/team/mayuri-p1.webp";
import dhanshree from "../../../assets/images/team/dhanshree-p1.webp";

function WebDevelopmentTools() {
  const teamMembers = [
    {
      image: subhodh,
      className: "team-top-left",
      alt: "Team member",
    },
    {
      image: mayuri,
      className: "team-top-right",
      alt: "Team member",
    },
    {
      image: samad,
      className: "team-bottom-right",
      alt: "Team member",
    },
    {
      image: dhanshree,
      className: "team-bottom-left",
      alt: "Team member",
    },
  ];

  return (
    <>
      <section className="webdev-tools-section">
        <div className="webdev-tools-container">

          {/* LEFT CONTENT */}
          <div className="webdev-tools-content">
            <h2>
              Transforming Ideas into Powerful
              <br />
              Web Experiences
            </h2>

            <p>
              From high-performance websites to fully responsive,
              scalable web applications — our expert developers
              craft digital experiences tailored to your business
              goals. We deliver clean code, modern UI/UX, and
              seamless functionality that helps your brand stand
              out and grow.
            </p>

            {/* CONTACT BUTTON */}
            <Link to="/contact" className="webdev-consultancy-btn">
              Get free consultancy
            </Link>
          </div>

          {/* RIGHT ORBIT DESIGN */}
          <div className="webdev-tools-visual">

            {/* ORBIT CIRCLES */}
            <div className="webdev-orbit webdev-orbit-outer"></div>
            <div className="webdev-orbit webdev-orbit-inner"></div>

            {/* CENTER TEXT */}
            <div className="webdev-orbit-center">
              <h3>
                Tools
                <br />
                we
                <br />
                used
              </h3>
            </div>

            {/* TECHNOLOGY ICON - ANDROID */}
            <div className="webdev-tool-icon webdev-android">
              <svg viewBox="0 0 64 64" fill="none">
                <path
                  d="M16 24h32l-4-9 4-5M16 24l4-9-4-5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 27h40v21H12zM20 48v7M44 48v7M19 32v9M45 32v9"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="23" cy="20" r="1.5" fill="currentColor" />
                <circle cx="41" cy="20" r="1.5" fill="currentColor" />
              </svg>
            </div>

            {/* TECHNOLOGY ICON - VSCODE */}
            <div className="webdev-tool-icon webdev-vscode">
              <svg viewBox="0 0 64 64" fill="none">
                <path
                  d="M46 8L24 27 12 18 5 23v18l7 5 12-9 22 19 10-5V13L46 8Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M24 27l22-19v47L24 36"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* TECHNOLOGY ICON - GIT */}
            <div className="webdev-tool-icon webdev-git">
              <svg viewBox="0 0 64 64" fill="none">
                <path
                  d="M28 5L58 35 35 58 5 28 28 5Z"
                  fill="currentColor"
                />
                <path
                  d="M24 20v24M24 30h15v12"
                  stroke="#000"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="24" cy="18" r="4" fill="#000" />
                <circle cx="24" cy="46" r="4" fill="#000" />
                <circle cx="39" cy="44" r="4" fill="#000" />
              </svg>
            </div>

            {/* TEAM PHOTOS - FIXED POSITIONS */}
            {teamMembers.map((member) => (
              <div
                className={`webdev-team-photo ${member.className}`}
                key={member.className}
              >
                <img
                  src={member.image}
                  alt={member.alt}
                  loading="lazy"
                />
              </div>
            ))}

          </div>
        </div>
      </section>

      <style>{`
        /* MAIN SECTION */
        .webdev-tools-section {
          width: 100%;
          min-height: 650px;
          padding: 70px 4.5%;
          background: #000;
          color: #fff;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .webdev-tools-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 45px;
        }

        /* LEFT CONTENT */
        .webdev-tools-content h2 {
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(34px, 3.1vw, 42px);
          font-weight: 400;
          line-height: 1.22;
          margin: 0 0 14px;
        }

        .webdev-tools-content p {
          color: #777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          line-height: 1.65;
          font-weight: 400;
          max-width: 650px;
          margin: 0;
        }

        /* CONTACT BUTTON */
        .webdev-consultancy-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-top: 20px;
          padding: 14px 30px;
          min-width: 243px;
          border-radius: 50px;
          background: linear-gradient(110deg, #5835d5, #9271c8);
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          font-weight: 500;
          text-decoration: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .webdev-consultancy-btn:hover {
          color: #fff;
          transform: translateY(-3px);
          box-shadow: 0 6px 22px rgba(112, 75, 220, 0.35);
        }

        /* RIGHT ORBIT */
        .webdev-tools-visual {
          position: relative;
          width: 100%;
          max-width: 510px;
          aspect-ratio: 1 / 1;
          margin: 0 auto;
        }

        .webdev-orbit {
          position: absolute;
          border: 1.5px solid rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          pointer-events: none;
        }

        .webdev-orbit-outer {
          width: 82%;
          height: 82%;
          top: 9%;
          left: 9%;
        }

        .webdev-orbit-inner {
          width: 58%;
          height: 58%;
          top: 21%;
          left: 21%;
        }

        /* CENTER TEXT */
        .webdev-orbit-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          z-index: 2;
        }

        .webdev-orbit-center h3 {
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 34px;
          line-height: 1.42;
          font-weight: 700;
          margin: 0;
        }

        /* TECHNOLOGY ICONS */
        .webdev-tool-icon {
          position: absolute;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #fff;
          color: #000;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 4;
          padding: 15px;
          box-sizing: border-box;
        }

        .webdev-tool-icon svg {
          width: 100%;
          height: 100%;
        }

        .webdev-android {
          top: 1%;
          right: 29%;
        }

        .webdev-vscode {
          top: 16%;
          left: 27%;
        }

        .webdev-git {
          bottom: 17%;
          right: 33%;
        }

        /* TEAM PHOTOS */
        .webdev-team-photo {
          position: absolute;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          overflow: hidden;
          z-index: 5;
          background: #333;
          border: 2px solid rgba(255, 255, 255, 0.12);
        }

        .webdev-team-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          filter: grayscale(100%);
        }

        /* FIXED PHOTO POSITIONS */
        .team-top-left {
          top: 31%;
          left: 3%;
        }

        .team-top-right {
          top: 31%;
          right: 15%;
        }

        .team-bottom-right {
          top: 55%;
          right: 0%;
        }

        .team-bottom-left {
          bottom: 10%;
          left: 18%;
        }

        /* TABLET */
        @media (max-width: 1000px) {
          .webdev-tools-section {
            padding: 60px 5%;
          }

          .webdev-tools-container {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .webdev-tools-content {
            text-align: center;
          }

          .webdev-tools-content p {
            margin: 0 auto;
          }

          .webdev-tools-visual {
            max-width: 480px;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .webdev-tools-section {
            padding: 50px 6%;
          }

          .webdev-tools-content h2 {
            font-size: 30px;
          }

          .webdev-tools-content h2 br {
            display: none;
          }

          .webdev-tools-content p {
            font-size: 14px;
            line-height: 1.7;
          }

          .webdev-consultancy-btn {
            min-width: 220px;
            font-size: 15px;
            padding: 13px 24px;
          }

          .webdev-tools-visual {
            width: 100%;
            max-width: 380px;
          }

          .webdev-tool-icon,
          .webdev-team-photo {
            width: 55px;
            height: 55px;
          }

          .webdev-tool-icon {
            padding: 12px;
          }

          .webdev-orbit-center h3 {
            font-size: 27px;
          }
        }
      `}</style>
    </>
  );
}

export default WebDevelopmentTools;
