
import { useState } from "react";
import { Link } from "react-router-dom";
import caseStudyImage from "../../assets/images/social-media-case-study.jpg";

function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState("All Cases");

  const categories = [
    "All Cases",
    "B2B",
    "Video Editing",
    "E-commerce",
    "E-mail",
    "SEO",
    "Ui-Ux",
    "Graphics",
  ];

  // Category-wise case study data
  const caseStudies = {
    "All Cases": {
      image: caseStudyImage,
      views: "517,507",
      likes: "7,701",
      reposts: "2,530",
      comments: "2,343",
      imageAlt: "Social Media Case Study",
    },

    B2B: {
      image: caseStudyImage,
      views: "284,620",
      likes: "4,821",
      reposts: "1,420",
      comments: "986",
      imageAlt: "B2B Marketing Case Study",
    },

    "Video Editing": {
      image: caseStudyImage,
      views: "682,415",
      likes: "12,840",
      reposts: "4,215",
      comments: "3,108",
      imageAlt: "Video Editing Case Study",
    },

    "E-commerce": {
      image: caseStudyImage,
      views: "391,720",
      likes: "8,456",
      reposts: "2,918",
      comments: "1,764",
      imageAlt: "E-commerce Case Study",
    },

    "E-mail": {
      image: caseStudyImage,
      views: "215,890",
      likes: "5,640",
      reposts: "1,870",
      comments: "1,245",
      imageAlt: "Email Marketing Case Study",
    },

    SEO: {
      image: caseStudyImage,
      views: "745,320",
      likes: "9,215",
      reposts: "3,640",
      comments: "2,890",
      imageAlt: "SEO Case Study",
    },

    "Ui-Ux": {
      image: caseStudyImage,
      views: "428,560",
      likes: "7,920",
      reposts: "2,610",
      comments: "1,930",
      imageAlt: "UI UX Case Study",
    },

    Graphics: {
      image: caseStudyImage,
      views: "563,780",
      likes: "10,245",
      reposts: "3,820",
      comments: "2,475",
      imageAlt: "Graphics Design Case Study",
    },
  };

  const activeCaseStudy = caseStudies[activeCategory];

  return (
    <section className="case-studies-section">
      <div className="case-studies-wrapper">

        {/* =========================
            CATEGORY BUTTONS
        ========================= */}

        <div className="case-categories">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`category-btn ${
                activeCategory === category ? "active" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* =========================
            CASE STUDY CARD
        ========================= */}

        <div className="case-study-card">

          {/* IMAGE AREA */}
          <div className="case-image-wrapper">

            <button className="slider-arrow left">
              ‹
            </button>

            <img
              src={activeCaseStudy.image}
              alt={activeCaseStudy.imageAlt}
              className="case-study-image"
            />

            <button className="slider-arrow right">
              ›
            </button>

            {/* DOTS */}
            <div className="slider-dots">
              <span></span>
              <span className="active-dot"></span>
              <span></span>
            </div>

          </div>

          {/* =========================
              STATS CONTENT
          ========================= */}

          <div className="case-study-content">

            <div className="stats-grid">

              <div className="stat-item">
                <strong>{activeCaseStudy.views}</strong>
                <span>views</span>
              </div>

              <div className="stat-item">
                <strong>{activeCaseStudy.likes}</strong>
                <span>Likes</span>
              </div>

              <div className="stat-item">
                <strong>{activeCaseStudy.reposts}</strong>
                <span>Reposts</span>
              </div>

              <div className="stat-item">
                <strong>{activeCaseStudy.comments}</strong>
                <span>Comments</span>
              </div>

            </div>

            {/* READ MORE - NAVIGATES TO OUR SERVICES */}
            <Link to="/services" className="read-more-btn">
              Read More <span>→</span>
            </Link>

          </div>

        </div>

      </div>

      <style>{`

        /* =========================
           SECTION
        ========================= */

        .case-studies-section {
          width: 100%;
          background: #000;
          padding: 80px 0 90px;
        }

        .case-studies-wrapper {
          width: calc(100% - 104px);
          max-width: 1320px;
          margin: 0 auto;
          background: #fff;
          border-radius: 50px;
          padding: 68px 76px 50px;
          box-sizing: border-box;
        }

        /* =========================
           CATEGORY BUTTONS
        ========================= */

        .case-categories {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .category-btn {
          border: none;
          background: #dedede;
          color: #222;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 500;

          padding: 9px 18px;
          border-radius: 30px;

          cursor: pointer;

          transition:
            background 0.25s ease,
            color 0.25s ease,
            box-shadow 0.25s ease,
            transform 0.2s ease;

          white-space: nowrap;
        }

        /* Normal hover */
        .category-btn:hover {
          background: #d2d2d2;
        }

        /* =========================
           ACTIVE PURPLE BUTTON
        ========================= */

        .category-btn.active {
          background: linear-gradient(
            90deg,
            #6527e8 0%,
            #3f68f4 100%
          );

          color: #fff;

          box-shadow:
            0 8px 20px rgba(93, 52, 230, 0.35);

          transform: translateY(-1px);
        }

        /* =========================
           MAIN CARD
        ========================= */

        .case-study-card {
          width: 100%;
          min-height: 238px;

          background: #e9e9ec;

          border: 1px solid #d8d8dc;
          border-radius: 20px;

          padding: 22px;

          display: flex;
          align-items: center;

          gap: 30px;

          box-sizing: border-box;

          box-shadow:
            0 8px 20px rgba(0, 0, 0, 0.08);

          transition: all 0.3s ease;
        }

        /* =========================
           IMAGE
        ========================= */

        .case-image-wrapper {
          width: 320px;
          height: 190px;

          flex-shrink: 0;

          position: relative;

          border: 1px solid #c7b7ff;
          border-radius: 16px;

          padding: 18px;

          box-sizing: border-box;

          background: #dedee1;

          box-shadow:
            0 0 25px rgba(125, 74, 255, 0.18);

          display: flex;
          align-items: center;
          justify-content: center;

          overflow: visible;
        }

        .case-study-image {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;

          border-radius: 2px;

          transition: opacity 0.25s ease;
        }

        /* =========================
           ARROWS
        ========================= */

        .slider-arrow {
          position: absolute;

          top: 50%;

          transform: translateY(-50%);

          width: 30px;
          height: 30px;

          border: none;

          border-radius: 50%;

          background: #fff;
          color: #222;

          font-size: 25px;
          line-height: 25px;

          display: flex;
          align-items: center;
          justify-content: center;

          cursor: pointer;

          z-index: 2;

          box-shadow:
            0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .slider-arrow.left {
          left: -14px;
        }

        .slider-arrow.right {
          right: -14px;
        }

        .slider-arrow:hover {
          background: #f5f5f5;
        }

        /* =========================
           DOTS
        ========================= */

        .slider-dots {
          position: absolute;

          bottom: 7px;
          left: 50%;

          transform: translateX(-50%);

          display: flex;

          align-items: center;

          gap: 5px;
        }

        .slider-dots span {
          width: 5px;
          height: 5px;

          background: #fff;

          border-radius: 50%;

          display: block;
        }

        .slider-dots .active-dot {
          width: 15px;

          border-radius: 10px;
        }

        /* =========================
           CONTENT
        ========================= */

        .case-study-content {
          flex: 1;

          min-width: 0;
        }

        .stats-grid {
          display: grid;

          grid-template-columns: 1fr 1fr;

          width: 100%;
        }

        .stat-item {
          height: 57px;

          display: flex;

          align-items: center;

          gap: 8px;

          padding: 0 18px;

          box-sizing: border-box;
        }

        .stat-item:nth-child(1),
        .stat-item:nth-child(2) {
          border-bottom: 1px solid #d2d2d4;
        }

        .stat-item:nth-child(1),
        .stat-item:nth-child(3) {
          border-right: 1px solid #d2d2d4;
        }

        .stat-item strong {
          font-family: Arial, Helvetica, sans-serif;

          font-size: 21px;

          font-weight: 700;

          color: #111;
        }

        .stat-item span {
          font-family: Arial, Helvetica, sans-serif;

          font-size: 12px;

          color: #777;
        }

        /* =========================
           READ MORE
        ========================= */

        .read-more-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          margin-top: 22px;
          margin-left: 18px;

          border: none;

          background: #fff;
          color: #111;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 13px;
          font-weight: 600;

          padding: 13px 24px;

          border-radius: 30px;

          text-decoration: none;

          cursor: pointer;

          box-shadow:
            0 5px 15px rgba(0, 0, 0, 0.08);

          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .read-more-btn:hover {
          transform: translateY(-2px);

          box-shadow:
            0 8px 18px rgba(0, 0, 0, 0.12);
        }

        .read-more-btn span {
          font-size: 16px;

          margin-left: 3px;
        }

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 900px) {

          .case-studies-wrapper {
            width: calc(100% - 40px);

            padding: 45px 30px 35px;

            border-radius: 35px;
          }

          .case-study-card {
            flex-direction: column;

            align-items: stretch;
          }

          .case-image-wrapper {
            width: 100%;

            max-width: 360px;

            margin: 0 auto;
          }

        }

        @media (max-width: 600px) {

          .case-studies-section {
            padding: 50px 0;
          }

          .case-studies-wrapper {
            width: calc(100% - 24px);

            padding: 35px 16px 25px;

            border-radius: 28px;
          }

          .case-categories {
            gap: 7px;
          }

          .category-btn {
            font-size: 12px;

            padding: 8px 13px;
          }

          .case-study-card {
            padding: 15px;

            border-radius: 16px;
          }

          .case-image-wrapper {
            height: 180px;

            padding: 14px;
          }

          .stat-item {
            padding: 0 8px;

            gap: 5px;
          }

          .stat-item strong {
            font-size: 16px;
          }

          .stat-item span {
            font-size: 10px;
          }

          .read-more-btn {
            margin-left: 8px;
          }

        }

      `}</style>
    </section>
  );
}

export default CaseStudies;
