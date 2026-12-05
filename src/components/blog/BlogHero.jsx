function BlogHero() {
  return (
    <section className="blog-hero">
      <div className="blog-hero-container">
        <h1>Adborn Blog</h1>

        <p>
          Get front-row industry insights with our monthly newsletter
        </p>
      </div>

      <style>{`
        .blog-hero {
          width: 100%;
          min-height: 540px;
          background:
            linear-gradient(
              110deg,
              #5d5be8 0%,
              #4d9bd0 48%,
              #00839b 100%
            );
          color: #fff;
          position: relative;
          overflow: hidden;
        }

        .blog-hero::after {
          content: "";
          position: absolute;
          right: -120px;
          bottom: -280px;
          width: 620px;
          height: 620px;
          border: 2px solid rgba(255,255,255,0.14);
          border-radius: 50%;
          transform: rotate(-25deg);
        }

        .blog-hero-container {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: 185px 40px 100px;
          box-sizing: border-box;
          position: relative;
          z-index: 2;
        }

        .blog-hero-container h1 {
          margin: 0 0 18px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 58px;
          line-height: 1.1;
          font-weight: 400;
        }

        .blog-hero-container p {
          margin: 0;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 29px;
          line-height: 1.35;
          font-weight: 400;
          max-width: 900px;
        }

        @media (max-width: 800px) {
          .blog-hero {
            min-height: 470px;
          }

          .blog-hero-container {
            padding: 160px 30px 80px;
          }

          .blog-hero-container h1 {
            font-size: 46px;
          }

          .blog-hero-container p {
            font-size: 23px;
          }
        }

        @media (max-width: 600px) {
          .blog-hero {
            min-height: 430px;
          }

          .blog-hero-container {
            padding: 145px 22px 70px;
          }

          .blog-hero-container h1 {
            font-size: 38px;
          }

          .blog-hero-container p {
            font-size: 19px;
          }
        }
      `}</style>
    </section>
  );
  
}

export default BlogHero;