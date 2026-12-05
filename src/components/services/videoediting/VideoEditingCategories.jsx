
function VideoEditingCategories() {
  return (
    <section className="video-categories-section">
      <div className="video-categories-container">

        {/* LEFT SIDE - OVERLAPPING CATEGORY TAGS */}
        <div className="video-category-visual">

          <div className="category-tag tag-social">
            Social Media Content
          </div>

          <div className="category-tag tag-event">
            Event Highlight Videos
          </div>

          <div className="category-tag tag-corporate">
            <span>Corporate &amp; Brand</span>
            <span>Videos</span>
          </div>

          <div className="category-tag tag-educational">
            <span>Educational &amp; Training</span>
            <span>Videos</span>
          </div>

          <div className="category-tag tag-creative">
            Creative Storytelling Videos
          </div>

        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div className="video-category-content">
          <h2>Video Editing Services</h2>

          <p>
            We create and execute various campaigns tailored for every
            industry.
          </p>
        </div>

      </div>

      <style>{`
        .video-categories-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 70px 0 85px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .video-categories-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 25px;
          display: grid;
          grid-template-columns: 1.25fr 0.9fr;
          align-items: center;
          gap: 35px;
          box-sizing: border-box;
        }

        /* LEFT CATEGORY VISUAL */
        .video-category-visual {
          position: relative;
          width: 100%;
          max-width: 760px;
          height: 390px;
        }

        /* COMMON TAG STYLE */
        .category-tag {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #fff;
          background: #000;
          border-radius: 35px;
          padding: 18px 30px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 29px;
          font-weight: 400;
          line-height: 1.35;
          box-sizing: border-box;
          white-space: normal;
          z-index: 2;
        }

        /* GRADIENT BORDER */
        .tag-social {
          top: 5px;
          left: 52%;
          width: 370px;
          min-height: 95px;
          transform: translateX(-50%) rotate(4deg);
          border: 3px solid transparent;
          background:
            linear-gradient(#000, #000) padding-box,
            linear-gradient(110deg, #16834f, #087b49) border-box;
          z-index: 3;
        }

        .tag-event {
          top: 105px;
          left: 39%;
          width: 370px;
          min-height: 90px;
          transform: translateX(-50%);
          border: 3px solid transparent;
          background:
            linear-gradient(#000, #000) padding-box,
            linear-gradient(110deg, #42258e, #a99bd0) border-box;
          z-index: 2;
        }

        .tag-corporate {
          top: 190px;
          left: 0;
          width: 380px;
          min-height: 125px;
          transform: rotate(-10deg);
          flex-direction: column;
          border: 3px solid transparent;
          background:
            linear-gradient(#000, #000) padding-box,
            linear-gradient(110deg, #51a76b, #c37c4a, #e04d3f) border-box;
          z-index: 4;
        }

        .tag-educational {
          top: 170px;
          right: 0;
          width: 350px;
          min-height: 125px;
          flex-direction: column;
          border: 3px solid transparent;
          background:
            linear-gradient(#000, #000) padding-box,
            linear-gradient(110deg, #25864c, #ed332d) border-box;
          z-index: 3;
          font-size: 21px;
        }

        .tag-creative {
          bottom: 5px;
          left: 50%;
          width: 415px;
          min-height: 90px;
          transform: translateX(-50%);
          border: 3px solid transparent;
          background:
            linear-gradient(#000, #000) padding-box,
            linear-gradient(110deg, #44248d, #a89bd0) border-box;
          z-index: 5;
        }

        /* RIGHT CONTENT */
        .video-category-content {
          text-align: center;
          padding: 0 5px;
        }

        .video-category-content h2 {
          margin: 0 0 38px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 48px;
          font-weight: 400;
          line-height: 1.2;
        }

        .video-category-content p {
          max-width: 450px;
          margin: 0 auto;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.6;
        }

        /* TABLET */
        @media (max-width: 1050px) {
          .video-categories-container {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .video-category-visual {
            max-width: 760px;
            margin: 0 auto;
          }

          .video-category-content h2 {
            font-size: 42px;
            margin-bottom: 18px;
          }
        }

        /* MOBILE */
        @media (max-width: 650px) {
          .video-categories-section {
            padding: 50px 0 65px;
          }

          .video-categories-container {
            padding: 0 15px;
            gap: 25px;
          }

          .video-category-visual {
            height: 330px;
            transform: scale(0.85);
            transform-origin: top center;
            margin-bottom: -45px;
          }

          .category-tag {
            font-size: 19px;
            padding: 12px 15px;
            border-radius: 25px;
          }

          .tag-social {
            width: 260px;
            min-height: 65px;
            left: 52%;
          }

          .tag-event {
            width: 265px;
            min-height: 65px;
            top: 80px;
            left: 42%;
          }

          .tag-corporate {
            width: 260px;
            min-height: 90px;
            top: 155px;
          }

          .tag-educational {
            width: 245px;
            min-height: 90px;
            top: 155px;
            right: -5px;
            font-size: 16px;
          }

          .tag-creative {
            width: 290px;
            min-height: 70px;
            bottom: 5px;
          }

          .video-category-content h2 {
            font-size: 34px;
            margin-bottom: 18px;
          }

          .video-category-content p {
            font-size: 15px;
          }
        }

        @media (max-width: 380px) {
          .video-category-visual {
            transform: scale(0.72);
            margin-bottom: -85px;
          }
        }
      `}</style>
    </section>
  );
}

export default VideoEditingCategories;
