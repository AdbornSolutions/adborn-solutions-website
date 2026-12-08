import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function SocialMediaReviews() {
  const reviews = [
    {
      rating: "5.0",
      time: "3 months ago",
      initials: "ST",
      name: "Swapnil There",
      text: "Adborn Solution is a reliable digital marketing company that truly understands business goals. Their team is professional, responsive, and focused on real results. From strategy to execution, everything feels clear and well planned. A great choice if you want honest work and measurable growth.",
    },
    {
      rating: "5.0",
      time: "4 months ago",
      initials: "RS",
      name: "Rahul Sharma",
      text: "The team at Adborn Solution understands digital marketing really well. Their approach is professional, transparent, and focused on measurable results. We have had a great experience working with them.",
    },
    {
      rating: "5.0",
      time: "5 months ago",
      initials: "AK",
      name: "Amit Kumar",
      text: "A very professional and responsive team. They understood our requirements clearly and delivered everything with a strong focus on quality and business growth.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex(
      (prev) => (prev - 1 + reviews.length) % reviews.length
    );
  };

  const review = reviews[activeIndex];

  return (
    <section className="reviews-section">
      <div className="reviews-container">

        {/* TOP */}
        <div className="reviews-top">

          {/* LEFT HEADING */}
          <div className="reviews-heading">

            <span className="reviews-badge">
              <span className="badge-dot"></span>
              Verified client reviews
            </span>

            <h2>
              Our rating based on{" "}
              <span className="green-text">verified</span>
              <br />
              <span className="purple-text">
                Google client reviews
              </span>
            </h2>

          </div>

          {/* RIGHT RATING */}
          <div className="reviews-rating">

<a
  className="write-review"
  href="https://search.google.com/local/writereview?placeid=ChIJOyrtOyq_1DsR2XGjcFvq-zs"
  target="_blank"
  rel="noopener noreferrer"
>
  <span>★</span>
  Write a review
</a>

            <div className="google-rating">
              <strong>4.9</strong>

              <div className="stars">
                ★★★★★
              </div>

              <span>Google Reviews</span>
            </div>

          </div>

        </div>

        {/* REVIEW CARD */}
        <div className="review-card">

          {/* LEFT RATING */}
          <div className="review-user">

            <div className="review-rating-number">
              {review.rating}
            </div>

            <div className="review-stars">
              ★★★★★
            </div>

            <div className="review-time">
              {review.time}
            </div>

            <div className="review-avatar">
              {review.initials}
            </div>

            <div className="google-small">
              <span>G</span>
            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="review-content">

            <div className="quote-mark">
              "
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.35 }}
              >

                <p className="review-text">
                  {review.text}
                </p>

                <div className="review-bottom">

                  <div>
                    <h3>{review.name}</h3>

                    <span className="google-review-label">
                      <span className="google-g">G</span>
                      Google Review
                    </span>
                  </div>

                  {/* DOTS + ARROWS */}
                  <div className="review-controls">

                    <div className="review-dots">
                      {reviews.map((_, index) => (
                        <span
                          key={index}
                          className={
                            index === activeIndex
                              ? "review-dot active"
                              : "review-dot"
                          }
                        ></span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={prevReview}
                      aria-label="Previous review"
                    >
                      ←
                    </button>

                    <button
                      type="button"
                      onClick={nextReview}
                      aria-label="Next review"
                    >
                      →
                    </button>

                  </div>

                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

        {/* COUNTER */}
        <div className="review-counter">
          {activeIndex + 1} / {reviews.length} reviews
        </div>

      </div>

      <style>{`
        .reviews-section {
          width: 100%;
          background: #080808;
          color: #fff;
          padding: 90px 0 110px;
          overflow: hidden;
        }

        .reviews-container {
          width: 100%;
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        /* =========================
           TOP
        ========================= */

        .reviews-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 40px;
          margin-bottom: 42px;
        }

        .reviews-heading {
          max-width: 650px;
        }

        .reviews-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;

          padding: 7px 14px;

          border: 1px solid #28282f;
          border-radius: 999px;

          color: #777782;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
          line-height: 1;
        }

        .badge-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #78d66b;
          display: inline-block;
        }

        .reviews-heading h2 {
          margin: 18px 0 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 38px;
          line-height: 1.08;
          font-weight: 500;

          letter-spacing: -1px;
        }

        .green-text {
          color: #82e86d;
        }

        .purple-text {
          color: #7258ff;
        }

        /* =========================
           TOP RATING
        ========================= */

        .reviews-rating {
          display: flex;
          align-items: center;
          gap: 14px;

          padding-top: 46px;
        }

        .write-review {
          height: 44px;
          padding: 0 24px;

          border: 0;
          border-radius: 999px;

          background: #7558ff;
          color: #fff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          font-weight: 600;

          cursor: pointer;

          display: flex;
          align-items: center;
          gap: 8px;

          box-shadow: 0 0 20px rgba(117, 88, 255, 0.12);

          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .write-review:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(117, 88, 255, 0.25);
        }

        .google-rating {
          width: 118px;
          height: 88px;

          border: 1px solid #272727;
          border-radius: 16px;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          background: #101010;
          box-sizing: border-box;
        }

        .google-rating strong {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 21px;
          line-height: 1;
        }

        .stars {
          margin-top: 6px;
          color: #ffd400;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .google-rating span {
          margin-top: 5px;

          color: #666;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 9px;
        }

        /* =========================
           MAIN REVIEW CARD
        ========================= */

        .review-card {
          width: 100%;
          min-height: 305px;

          display: grid;
          grid-template-columns: 190px minmax(0, 1fr);

          border: 1px solid #252525;
          border-radius: 20px;

          background: #111;

          overflow: hidden;
        }

        /* =========================
           LEFT USER PANEL
        ========================= */

        .review-user {
          position: relative;

          padding: 32px 28px;

          border-right: 1px solid #282828;

          display: flex;
          flex-direction: column;
          align-items: flex-start;

          box-sizing: border-box;
        }

        .review-rating-number {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 52px;
          line-height: 1;
          font-weight: 500;
        }

        .review-stars {
          margin-top: 7px;

          color: #ffd400;

          font-size: 13px;
          letter-spacing: 2px;
        }

        .review-time {
          margin-top: 15px;

          color: #555;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
        }

        .review-avatar {
          width: 52px;
          height: 52px;

          margin-top: 22px;

          border-radius: 50%;

          background: #8061ff;
          color: #fff;

          display: flex;
          align-items: center;
          justify-content: center;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          font-weight: 600;
        }

        .google-small {
          position: absolute;
          bottom: 25px;
          right: 28px;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 22px;
          font-weight: 700;
        }

        .google-small span {
          color: #4285f4;
        }

        /* =========================
           REVIEW CONTENT
        ========================= */

        .review-content {
          position: relative;

          padding: 32px 36px 26px;

          box-sizing: border-box;

          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .quote-mark {
          color: #7158ff;

          font-family: Georgia, serif;

          font-size: 52px;
          line-height: 0.7;

          font-weight: 700;
        }

        .review-text {
          max-width: 850px;

          margin: 36px 0 25px;

          color: #bcbcbc;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 14px;
          line-height: 1.9;
        }

        .review-bottom {
          border-top: 1px solid #252525;

          padding-top: 20px;

          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
        }

        .review-bottom h3 {
          margin: 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 14px;
          font-weight: 700;
        }

        .google-review-label {
          display: flex;
          align-items: center;
          gap: 6px;

          margin-top: 6px;

          color: #555;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 10px;
        }

        .google-g {
          color: #4285f4;
          font-size: 13px;
          font-weight: 700;
        }

        /* =========================
           CONTROLS
        ========================= */

        .review-controls {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .review-dots {
          display: flex;
          align-items: center;
          gap: 5px;

          margin-right: 8px;
        }

        .review-dot {
          width: 6px;
          height: 6px;

          border-radius: 50%;

          background: #292929;
        }

        .review-dot.active {
          width: 22px;
          border-radius: 999px;
          background: #7458ff;
        }

        .review-controls button {
          width: 38px;
          height: 38px;

          border: 1px solid #333;
          border-radius: 50%;

          background: #1c1c1c;
          color: #fff;

          font-size: 18px;
          line-height: 1;

          cursor: pointer;

          display: flex;
          align-items: center;
          justify-content: center;

          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .review-controls button:hover {
          background: #292929;
          transform: translateY(-2px);
        }

        /* =========================
           COUNTER
        ========================= */

        .review-counter {
          margin-top: 18px;

          text-align: center;

          color: #444;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 10px;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 900px) {
          .reviews-top {
            flex-direction: column;
          }

          .reviews-rating {
            padding-top: 0;
          }

          .review-card {
            grid-template-columns: 160px minmax(0, 1fr);
          }

          .review-content {
            padding: 28px;
          }

          .reviews-heading h2 {
            font-size: 34px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {
          .reviews-section {
            padding: 65px 0 80px;
          }

          .reviews-container {
            padding: 0 18px;
          }

          .reviews-heading h2 {
            font-size: 29px;
            line-height: 1.12;
          }

          .reviews-rating {
            width: 100%;
            justify-content: space-between;
          }

          .write-review {
            padding: 0 18px;
          }

          .review-card {
            grid-template-columns: 1fr;
          }

          .review-user {
            min-height: 180px;
            border-right: 0;
            border-bottom: 1px solid #282828;
          }

          .review-content {
            padding: 25px 20px 22px;
          }

          .review-text {
            margin-top: 28px;
            font-size: 13px;
            line-height: 1.7;
          }

          .review-bottom {
            flex-direction: column;
            align-items: flex-start;
          }

          .review-controls {
            width: 100%;
            justify-content: flex-end;
          }

          .google-rating {
            width: 105px;
          }
        }
      `}</style>
    </section>
  );
}

export default SocialMediaReviews;