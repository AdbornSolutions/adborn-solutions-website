import { Link } from "react-router-dom";

import seoBlog from "../../assets/images/about/seo-blog-nutan.jpg";
import leadsBlog from "../../assets/images/about/blog-4.jpg";
import digitalMarketingBlog from "../../assets/images/about/adborn-blog.png";
import marketingBlog from "../../assets/images/about/marketing.jpg";

function AboutArticles() {
  const articles = [
    {
      category: "SEO",
      image: seoBlog,
      title: "Best SEO Company in Nagpur for Long-Term Commerce Growth",
      link: "/blog/seo",
    },
    {
      category: "Leads",
      image: leadsBlog,
      title:
        "Best Performance Marketing Company in Nagpur for Lead Generation",
      link: "/blog/leads",
    },
    {
      category: "Digital Marketing",
      image: digitalMarketingBlog,
      title: "Best Digital Marketing Company in Nagpur",
      link: "/blog/digital-marketing",
    },
    {
      category: "Marketing",
      image: marketingBlog,
      title:
        "Best Marketing Company in Nagpur for Business Growth",
      link: "/blog/marketing",
    },
  ];

  return (
    <section className="about-articles-section">
      <div className="about-articles-container">

        {/* Heading */}
        <h2 className="about-articles-heading">
          Our expert <span>articles</span>
        </h2>

        {/* Articles */}
        <div className="about-articles-grid">
          {articles.map((article) => (
            <article
              className="about-article-card"
              key={article.category}
            >

              {/* Category */}
              <h3 className="about-article-category">
                {article.category}
              </h3>

              {/* Image */}
              <div className="about-article-image-wrapper">
                <img
                  src={article.image}
                  alt={article.title}
                  className="about-article-image"
                />
              </div>

              {/* Title */}
              <h4 className="about-article-title">
                {article.title}
              </h4>

              {/* Read Article */}
              <Link
                to={article.link}
                className="about-article-link"
              >
                <span>Read Article</span>
                <span className="about-article-arrow">→</span>
              </Link>

            </article>
          ))}
        </div>

      </div>

      <style>{`
        .about-articles-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 70px 0 90px;
          overflow: hidden;
        }

        .about-articles-container {
          width: 100%;
          max-width: 1360px;
          margin: 0 auto;
          padding: 0 64px;
          box-sizing: border-box;
        }

        /* =========================
           HEADING
        ========================= */

        .about-articles-heading {
          margin: 0 0 28px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          line-height: 1.2;
          font-weight: 400;
        }

        .about-articles-heading span {
          color: #8b4b91;
        }

        /* =========================
           GRID
        ========================= */

        .about-articles-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px;
        }

        /* =========================
           CARD
        ========================= */

        .about-article-card {
          min-width: 0;
          min-height: 280px;
          padding: 22px 18px 20px;

          background: #171717;

          border: 1px solid rgba(255, 255, 255, 0.8);
          border-radius: 24px;

          box-sizing: border-box;

          display: flex;
          flex-direction: column;

          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        .about-article-card:hover {
          transform: translateY(-5px);

          border-color: rgba(255, 255, 255, 1);

          box-shadow:
            0 15px 35px rgba(0, 0, 0, 0.4);
        }

        /* =========================
           CATEGORY
        ========================= */

        .about-article-category {
          margin: 0 0 14px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 18px;
          line-height: 1.2;
          font-weight: 400;
        }

        /* =========================
           IMAGE
        ========================= */

        .about-article-image-wrapper {
          width: 100%;
          height: 120px;

          overflow: hidden;

          margin-bottom: 12px;

          background: #222;
        }

        .about-article-image {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;

          transition:
            transform 0.4s ease;
        }

        .about-article-card:hover
        .about-article-image {
          transform: scale(1.03);
        }

        /* =========================
           TITLE
        ========================= */

        .about-article-title {
          margin: 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 15px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* =========================
           READ ARTICLE
        ========================= */

        .about-article-link {
          margin-top: auto;
          padding-top: 18px;

          display: inline-flex;
          align-items: center;

          gap: 12px;

          width: fit-content;

          color: #2e9b6f;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 15px;
          line-height: 1;

          text-decoration: none;

          transition:
            color 0.25s ease,
            gap 0.25s ease;
        }

        .about-article-arrow {
          color: #263fd1;

          font-size: 22px;
          line-height: 1;

          transition:
            transform 0.25s ease;
        }

        .about-article-link:hover {
          color: #42c78f;
          gap: 16px;
        }

        .about-article-link:hover
        .about-article-arrow {
          transform: translateX(4px);
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 1050px) {
          .about-articles-container {
            padding: 0 40px;
          }

          .about-articles-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {
          .about-articles-section {
            padding: 55px 0 70px;
          }

          .about-articles-container {
            padding: 0 20px;
          }

          .about-articles-heading {
            font-size: 28px;
            margin-bottom: 24px;
          }

          .about-articles-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .about-article-card {
            min-height: 300px;
            padding: 20px 16px 18px;
          }

          .about-article-category {
            font-size: 17px;
          }

          .about-article-image-wrapper {
            height: 180px;
          }

          .about-article-title {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}

export default AboutArticles;