
import { Link } from "react-router-dom";

import welcomeImage from "../../assets/images/about/about-welcome.jpg";
import blogImage from "../../assets/images/about/about-blog.jpg";
import guideImage from "../../assets/images/about/about-guide.jpg";

function AboutHighlights() {
  return (
    <section className="about-highlights">
      <div className="about-highlights-container">

        {/* Main Heading */}
        <h2 className="about-highlights-title">
          Adborn Solution <span>Highlights</span>
        </h2>

        {/* Welcome Section */}
        <div className="about-welcome-card">

          <div className="about-welcome-image">
            <img
              src={welcomeImage}
              alt="Welcome to Adborn Solutions"
            />
          </div>

          <div className="about-welcome-content">
            <h3>Welcome to Adborn Solutions,</h3>

            <p>
              where ideas turn into strategies, and strategies turn into
              results.
            </p>

            <p>
              For over 2 years, we've been driving performance marketing,
              web development, video editing, content creation, brand
              strategy, UI/UX, and app development for businesses looking to
              grow faster and smarter in the digital space.
            </p>

            <p>
              Whether you're a startup, a local business, or an established
              brand, our focus is simple — creating marketing that connects,
              converts, and delivers results.
            </p>

            <p>
              At Adborn Solutions, we believe marketing is not just about
              being seen. It's about being remembered, trusted, and chosen.
            </p>

            <p>
              With us, your ideas don't stay ideas. They become results.
              Let's build something powerful together.
            </p>
          </div>

        </div>

        {/* Blog + Guide */}
        <div className="about-highlight-grid">

          {/* Blog Card */}
          <div className="about-blog-card">

            <div className="about-blog-image">
              <img
                src={blogImage}
                alt="Adborn Solutions Blog"
              />
            </div>

            <div className="about-blog-content">
              <span>Adborn Solution featured</span>

              <h3>Blog</h3>

              <p>
                Adborn founders shared insights on the strategic advantages
                of partnering for business growth.
              </p>

              <Link
                to="/blog"
                className="about-read-more"
              >
                Read the article <span>→</span>
              </Link>
            </div>

          </div>

          {/* Guide Card */}
          <div className="about-guide-card">

            <div className="about-guide-image">
              <img
                src={guideImage}
                alt="A Complete Guide to Scaling Your Business Online"
              />
            </div>

            <div className="about-guide-content">

              <h3>
                A guide to making 2026 your
                <br />
                best marketing year
              </h3>

              <a
                href="/downloads/adborn-complete-guide.pdf"
                download
                className="about-guide-button"
              >
                Download the guide
              </a>

            </div>

          </div>

        </div>

      </div>

      <style>{`
        /* =========================
           MAIN SECTION
        ========================= */

        .about-highlights {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 95px 0 100px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .about-highlights *,
        .about-highlights *::before,
        .about-highlights *::after {
          box-sizing: border-box;
        }

        .about-highlights-container {
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
          padding: 0 4.5%;
          box-sizing: border-box;
        }

        /* =========================
           MAIN HEADING
        ========================= */

        .about-highlights-title {
          margin: 0 0 27px;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 42px;
          line-height: 1.15;
          font-weight: 700;
          letter-spacing: -1px;
        }

        .about-highlights-title span {
          color: #8d3c91;
        }

        /* =========================
           WELCOME CARD
        ========================= */

        .about-welcome-card {
          width: 100%;
          min-height: 230px;
          padding: 14px;
          background: #121212;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 23px;

          display: flex;
          align-items: stretch;
          gap: 15px;

          box-sizing: border-box;
        }

        .about-welcome-image {
          width: 200px;
          min-width: 200px;
          height: 200px;

          border-radius: 15px;
          overflow: hidden;
          background: #333;
        }

        .about-welcome-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .about-welcome-content {
          flex: 1;
          min-width: 0;
          padding: 2px 12px 2px 0;

          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .about-welcome-content h3 {
          margin: 0 0 8px;

          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 21px;
          line-height: 1.2;
          font-weight: 400;
        }

        .about-welcome-content p {
          margin: 0 0 8px;

          color: #c7c7c7;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1.45;
          font-weight: 400;
        }

        .about-welcome-content p:last-child {
          margin-bottom: 0;
        }

        /* =========================
           BOTTOM GRID
        ========================= */

        .about-highlight-grid {
          width: 100%;
          margin-top: 32px;

          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 24px;
        }

        /* =========================
           BLOG CARD
        ========================= */

        .about-blog-card {
          min-width: 0;
          min-height: 165px;
          padding: 14px;

          background: #121212;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 19px;

          display: flex;
          align-items: center;
          gap: 14px;

          box-sizing: border-box;
        }

        .about-blog-image {
          width: 120px;
          min-width: 120px;
          height: 120px;

          border-radius: 12px;
          overflow: hidden;
        }

        .about-blog-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .about-blog-content {
          min-width: 0;
        }

        .about-blog-content > span {
          display: block;
          margin-bottom: 5px;

          color: #bdbdbd;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 11px;
          line-height: 1.2;
        }

        .about-blog-content h3 {
          margin: 0 0 8px;

          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 25px;
          line-height: 1;
          font-weight: 400;
        }

        .about-blog-content p {
          margin: 0 0 12px;
          max-width: 430px;

          color: #a8a8a8;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          line-height: 1.45;
        }

        .about-read-more {
          color: #2fe97b;
          text-decoration: none;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1;
          font-weight: 600;
        }

        .about-read-more span {
          margin-left: 4px;
        }

        .about-read-more:hover {
          text-decoration: underline;
        }

        /* =========================
           GUIDE CARD
        ========================= */

        .about-guide-card {
          min-width: 0;
          min-height: 165px;
          padding: 14px 18px;

          background: #050505;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 19px;

          display: flex;
          align-items: center;
          gap: 24px;

          box-sizing: border-box;
        }

        .about-guide-image {
          width: 170px;
          min-width: 170px;
          height: 135px;

          border-radius: 10px;
          overflow: hidden;
        }

        .about-guide-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .about-guide-content {
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .about-guide-content h3 {
          margin: 0 0 23px;

          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.2;
          font-weight: 400;
        }

        .about-guide-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          min-height: 41px;
          padding: 0 18px;

          border-radius: 999px;

          background: linear-gradient(
            90deg,
            #16d993 0%,
            #5148f5 100%
          );

          color: #fff;
          text-decoration: none;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1;
          font-weight: 500;

          white-space: nowrap;

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .about-guide-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(81, 72, 245, 0.3);
        }

        /* =========================
           ARTICLES
        ========================= */

        .about-articles-heading {
          margin-top: 95px;
        }

        .about-articles-heading h2 {
          margin: 0;

          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          line-height: 1.2;
          font-weight: 400;
        }

        .about-articles-heading span {
          color: #8d3c91;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 1000px) {
          .about-highlights {
            padding: 80px 0;
          }

          .about-highlights-container {
            padding: 0 4%;
          }

          .about-highlights-title {
            font-size: 36px;
          }

          .about-welcome-card {
            min-height: auto;
          }

          .about-welcome-image {
            width: 180px;
            min-width: 180px;
            height: 180px;
          }

          .about-highlight-grid {
            grid-template-columns: 1fr;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 700px) {
          .about-highlights {
            padding: 65px 0 80px;
          }

          .about-highlights-container {
            padding: 0 20px;
          }

          .about-highlights-title {
            margin-bottom: 22px;
            font-size: 30px;
          }

          .about-welcome-card {
            padding: 12px;
            flex-direction: column;
            gap: 15px;
          }

          .about-welcome-image {
            width: 100%;
            min-width: 0;
            height: 260px;
          }

          .about-welcome-content {
            padding: 5px 8px 8px;
          }

          .about-welcome-content h3 {
            font-size: 20px;
          }

          .about-welcome-content p {
            font-size: 13px;
          }

          .about-highlight-grid {
            margin-top: 18px;
            gap: 18px;
          }

          .about-blog-card {
            align-items: flex-start;
          }

          .about-blog-image {
            width: 95px;
            min-width: 95px;
            height: 95px;
          }

          .about-blog-content h3 {
            font-size: 22px;
          }

          .about-blog-content p {
            font-size: 11px;
          }

          .about-guide-card {
            flex-direction: column;
            align-items: flex-start;
            padding: 16px;
          }

          .about-guide-image {
            width: 100%;
            min-width: 0;
            height: auto;
          }

          .about-guide-image img {
            width: 100%;
            height: auto;
          }

          .about-guide-content h3 {
            font-size: 22px;
            margin-bottom: 18px;
          }

          .about-articles-heading {
            margin-top: 65px;
          }

          .about-articles-heading h2 {
            font-size: 28px;
          }
        }

        /* =========================
           SMALL MOBILE
        ========================= */

        @media (max-width: 380px) {
          .about-highlights-container {
            padding: 0 15px;
          }

          .about-highlights-title {
            font-size: 27px;
          }
        }
      `}</style>
    </section>
  );
}

export default AboutHighlights;
