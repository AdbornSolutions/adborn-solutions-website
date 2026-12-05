
import subhod from "../../../assets/images/team/subhodh-manjarkhede.jpg";
import samad from "../../../assets/images/team/samad-p1.webp";

function VideoEditingTools() {
  return (
    <section className="video-tools-section">
      <div className="video-tools-container">

        {/* LEFT CONTENT */}
        <div className="video-tools-content">
          <h2>
            Elevate Your Visuals with Expert
            <br />
            Video Editor
          </h2>

          <p>
            Transform your content with our professional video editing
            services. We bring your vision to life by enhancing every
            frame with precision, creativity, and a keen eye for detail.
            Whether it's for social media, marketing, or personal
            projects, our expert editing will help you create videos
            that captivate and engage your audience.
          </p>

          <a href="/contact" className="video-tools-button">
            Get free consultancy
          </a>
        </div>

        {/* RIGHT ORBIT VISUAL */}
        <div className="video-tools-visual">

          {/* ROTATING CIRCLES ONLY */}
          <div className="orbit-animation">
            <div className="orbit orbit-outer">
              <span className="orbit-dot outer-dot" />
            </div>

            <div className="orbit orbit-inner">
              <span className="orbit-dot inner-dot" />
            </div>
          </div>

          {/* CENTER TEXT */}
          <div className="orbit-center">
            <span>Tools</span>
            <span>we</span>
            <span>used</span>
          </div>

          {/* SOFTWARE ICONS */}
          <div className="software-icon software-pr">Pr</div>
          <div className="software-icon software-ae">Ae</div>
          <div className="software-icon software-ps">Ps</div>

          {/* FIXED TEAM PHOTOS */}
          <div className="team-photo photo-left">
            <img src={subhod} alt="Subhodh" />
          </div>

          <div className="team-photo photo-right">
            <img src={samad} alt="Samad" />
          </div>

        </div>
      </div>

      <style>{`
        .video-tools-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 85px 0;
          overflow: hidden;
          box-sizing: border-box;
        }

        .video-tools-container {
          max-width: 1280px;
          width: 100%;
          margin: auto;
          padding: 0 30px;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 50px;
          box-sizing: border-box;
        }

        /* LEFT CONTENT */
        .video-tools-content h2 {
          margin: 0 0 14px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          font-weight: 400;
          line-height: 1.25;
          color: #fff;
        }

        .video-tools-content p {
          max-width: 650px;
          margin: 0 0 18px;
          color: #777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 19px;
          line-height: 1.58;
        }

        .video-tools-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 30px;
          border-radius: 40px;
          background: linear-gradient(110deg, #5530c7, #9873c8);
          color: #fff;
          text-decoration: none;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          transition: 0.3s ease;
        }

        .video-tools-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 20px rgba(128, 90, 220, 0.35);
        }

        /* RIGHT ORBIT */
        .video-tools-visual {
          position: relative;
          width: 440px;
          height: 440px;
          max-width: 100%;
          margin: 0 auto;
        }

        /* ONLY ORBIT CIRCLES ROTATE */
        .orbit-animation {
          position: absolute;
          inset: 0;
          animation: orbitRotate 25s linear infinite;
          transform-origin: center;
        }

        .orbit {
          position: absolute;
          top: 50%;
          left: 50%;
          border: 1.5px solid rgba(255, 255, 255, 0.85);
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }

        .orbit-outer {
          width: 400px;
          height: 400px;
        }

        .orbit-inner {
          width: 265px;
          height: 265px;
        }

        .orbit-dot {
          position: absolute;
          width: 8px;
          height: 8px;
          background: #fff;
          border-radius: 50%;
        }

        .outer-dot {
          top: 50%;
          left: -4px;
        }

        .inner-dot {
          top: 50%;
          right: -4px;
        }

        @keyframes orbitRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        /* CENTER TEXT */
        .orbit-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 32px;
          font-weight: 700;
          line-height: 1.25;
          text-align: center;
          z-index: 2;
        }

        /* SOFTWARE ICONS */
        .software-icon {
          position: absolute;
          z-index: 4;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #fff;
          color: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 25px;
          font-weight: 700;
        }

        .software-pr {
          top: 0;
          right: 95px;
        }

        .software-ae {
          top: 85px;
          left: 65px;
        }

        .software-ps {
          bottom: 45px;
          right: 120px;
        }

        /* TEAM PHOTOS - FIXED POSITION AND STRAIGHT */
        .team-photo {
          position: absolute;
          z-index: 5;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          overflow: hidden;
          background: #555;
          border: 1px solid #777;
        }

        .team-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          filter: grayscale(100%);
          display: block;
          transform: none;
        }

        .photo-left {
          top: 105px;
          left: 5px;
        }

        .photo-right {
          top: 105px;
          right: 45px;
        }

        /* TABLET */
        @media (max-width: 950px) {
          .video-tools-container {
            grid-template-columns: 1fr;
            gap: 65px;
          }

          .video-tools-content {
            text-align: center;
          }

          .video-tools-content p {
            margin-left: auto;
            margin-right: auto;
          }
        }

        /* MOBILE */
        @media (max-width: 550px) {
          .video-tools-section {
            padding: 60px 0;
          }

          .video-tools-container {
            padding: 0 20px;
            gap: 55px;
          }

          .video-tools-content h2 {
            font-size: 30px;
          }

          .video-tools-content h2 br {
            display: none;
          }

          .video-tools-content p {
            font-size: 16px;
          }

          .video-tools-visual {
            width: 320px;
            height: 320px;
          }

          .orbit-outer {
            width: 290px;
            height: 290px;
          }

          .orbit-inner {
            width: 195px;
            height: 195px;
          }

          .orbit-center {
            font-size: 25px;
          }

          .software-icon,
          .team-photo {
            width: 55px;
            height: 55px;
          }

          .software-icon {
            font-size: 20px;
          }

          .software-pr {
            top: 0;
            right: 65px;
          }

          .software-ae {
            top: 65px;
            left: 45px;
          }

          .software-ps {
            bottom: 35px;
            right: 85px;
          }

          .photo-left {
            top: 75px;
            left: 0;
          }

          .photo-right {
            top: 75px;
            right: 30px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .orbit-animation {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

export default VideoEditingTools;
