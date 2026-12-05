import { Link } from "react-router-dom";

import digitalMarketingImage from "../../assets/images/about/adborn-blog.png";
import websiteDevelopmentImage from "../../assets/images/about/about-blog.jpg";
import leadGenerationImage from "../../assets/images/about/about-guide.jpg";
import seoImage from "../../assets/images/about/seo-blog-nutan.jpg";
import marketingImage from "../../assets/images/about/marketing.jpg";
import leadsImage from "../../assets/images/about/blog-4.jpg";

function BlogArticles() {
  const articles = [
    {
      category: "Digital Marketing",
      image: digitalMarketingImage,
      title: "Best Digital Marketing Company in Nagpur",
      link: "/blog/digital-marketing",
    },
    {
      category: "Web Development",
      image: websiteDevelopmentImage,
      title: "Best Website Development Company in Nagpur",
      link: "/blog/web-development",
    },
    {
      category: "Lead Generation",
      image: leadGenerationImage,
      title: "Best Lead Generation Company in Nagpur",
      link: "/blog/lead-generation",
    },
    {
      category: "SEO",
      image: seoImage,
      title: "Best SEO Company in Nagpur for Long-Term Commerce Growth",
      link: "/blog/seo",
    },
    {
      category: "Leads",
      image: leadsImage,
      title:
        "Best Performance Marketing Company in Nagpur for Lead Generation",
      link: "/blog/leads",
    },
    {
      category: "Marketing",
      image: marketingImage,
      title: "Best Marketing Company in Nagpur for Business Growth",
      link: "/blog/marketing",
    },
  ];

  return (
    <section className="blog-articles-section">
      <div className="blog-articles-container">

        {/* Category Sidebar */}
        <aside className="blog-sidebar">
          <p className="blog-sidebar-title">
            Select Categories
          </p>

          <div className="blog-sidebar-line" />

          <button className="blog-category active">
            All Posts
          </button>

          <button className="blog-category">
            Digital Marketing
          </button>

          <button className="blog-category">
            SEO
          </button>

          <button className="blog-category">
            Web Development
          </button>

          <button className="blog-category">
            Lead Generation
          </button>

          <button className="blog-category">
            Marketing
          </button>
        </aside>

        {/* Articles */}
        <div className="blog-grid">
          {articles.map((article) => (
            <article
              className="blog-card"
              key={article.title}
            >
              <div className="blog-card-image-wrapper">
                <img
                  src={article.image}
                  alt={article.title}
                  className="blog-card-image"
                />
              </div>

              <div className="blog-card-content">
                <p className="blog-card-category">
                  {article.category}
                </p>

                <h2>{article.title}</h2>

                <Link
                  to={article.link}
                  className="blog-read-more"
                >
                  <span>Read Article</span>
                  <span className="blog-read-arrow">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>

      <style>{`
        .blog-articles-section {
          width: 100%;
          background: #fff;
          color: #000;
          padding: 48px 0 100px;
        }

        .blog-articles-container {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 40px;
          box-sizing: border-box;

          display: grid;
          grid-template-columns: 310px minmax(0, 1fr);
          gap: 30px;
          align-items: start;
        }

        /* Sidebar */

        .blog-sidebar {
          width: 100%;
          padding-top: 4px;
        }

        .blog-sidebar-title {
          margin: 0;
          color: #111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.4;
        }

        .blog-sidebar-line {
          width: 100%;
          height: 4px;
          background: #bdbdbd;
          margin: 18px 0 22px;
        }

        .blog-category {
          display: block;
          width: 100%;
          border: none;
          background: transparent;
          padding: 10px 0;
          text-align: left;
          color: #222;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          cursor: pointer;
        }

        .blog-category:hover,
        .blog-category.active {
          color: #5b3fd3;
        }

        /* Grid */

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        /* Card */

        .blog-card {
          width: 100%;
          min-width: 0;
          background: #fff;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid #e5e5e5;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .blog-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.14);
        }

        .blog-card-image-wrapper {
          width: 100%;
          height: 175px;
          overflow: hidden;
          background: #eee;
        }

        .blog-card-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .blog-card:hover .blog-card-image {
          transform: scale(1.04);
        }

        .blog-card-content {
          padding: 18px 18px 20px;
        }

        .blog-card-category {
          margin: 0 0 9px;
          color: #777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1.3;
        }

        .blog-card-content h2 {
          margin: 0;
          min-height: 54px;
          color: #111;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 19px;
          line-height: 1.35;
          font-weight: 400;
        }

        .blog-read-more {
          margin-top: 20px;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #228b62;
          text-decoration: none;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          transition: gap 0.25s ease;
        }

        .blog-read-arrow {
          color: #2441d2;
          font-size: 21px;
          line-height: 1;
        }

        .blog-read-more:hover {
          gap: 17px;
        }

        /* Tablet */

        @media (max-width: 1050px) {
          .blog-articles-container {
            grid-template-columns: 220px minmax(0, 1fr);
            padding: 0 30px;
          }

          .blog-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .blog-card-image-wrapper {
            height: 160px;
          }
        }

        /* Mobile */

        @media (max-width: 700px) {
          .blog-articles-section {
            padding: 35px 0 70px;
          }

          .blog-articles-container {
            grid-template-columns: 1fr;
            padding: 0 20px;
            gap: 35px;
          }

          .blog-sidebar {
            padding-top: 0;
          }

          .blog-sidebar-line {
            margin-bottom: 12px;
          }

          .blog-category {
            display: inline-block;
            width: auto;
            margin-right: 18px;
          }

          .blog-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .blog-card-image-wrapper {
            height: 200px;
          }

          .blog-card-content h2 {
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
}

export default BlogArticles;