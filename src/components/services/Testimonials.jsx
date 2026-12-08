
import { useState, useEffect } from "react";

function Testimonials() {
  const testimonials = [
    {
      name: "Shree Vishwamrut",
      title: "Digital Marketing for software development company",
      text: `Best digital marketing company in nagpur I've been with AdBorn Solutions for 5 months, and it has been a great experience. Their expertise in digital marketing and personalized approach sets them apart in Nagpur. The team is professional, responsive, and delivers impressive results across SEO, social media, and more. Highly recommend them for anyone seeking reliable marketing solutions.`,
      role: "Chief Marketing Officer",
      image: "/assets/images/shree-vishwamrut.jpg",
    },
    {
      name: "ABCO COMPUTERS",
      title: "Digital Marketing for software development company",
      text: `ABCO Computers Inc. and ABCO Computers Pvt. Ltd. are more than just software service providers; they are pioneers in building careers and driving innovation. With strong leadership. Recently given project to this company they are a growth hacker seriously the best Digital Marketing and seo company in Nagpur`,
      role: "Marketing Officer",
      image: "/assets/images/ashritha-narla.jpg",
      displayName: "Ashritha Narla",
    },
    {
      name: "Akshay Thorat",
      title: "Digital Marketing for software development company",
      text: `"I had the opportunity to work at AdBorn Solutions Pvt. Ltd. as an Angular Developer. The company provides a supportive environment, opportunities to learn, and exposure to challenging projects. The team is professional, approachable, and always encourages growth. Overall, a great place to enhance skills and build a career in IT.`,
      role: "Ex-Employee",
      image: "/assets/images/akshay-thorat.jpg",
    },
  ];

  const [active, setActive] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 600) {
        setVisibleCount(1);
      } else if (window.innerWidth <= 900) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const next = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setActive(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      next();
    }, 4000);

    return () => clearInterval(interval);
  }, [paused]);

  const visibleTestimonials = Array.from(
    { length: visibleCount },
    (_, index) => testimonials[(active + index) % testimonials.length]
  );

  return (
    <section className="testimonials-section">

      {/* HEADING */}
      <div className="testimonials-heading">
        <h2>What People Are Saying</h2>
      </div>

      {/* TESTIMONIALS */}
      <div
        className="testimonials-wrapper"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >

        <div className="testimonial-grid" key={`${active}-${visibleCount}`}>
          {visibleTestimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={`${testimonial.name}-${index}`}>

              <h3>{testimonial.name}</h3>

              <h4>{testimonial.title}</h4>

              <p>{testimonial.text}</p>

              <div className="testimonial-person">

                <div className="person-image">
                  <img
                    src={testimonial.image}
                    alt={testimonial.displayName || testimonial.name}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                <div className="person-details">
                  <strong>
                    {testimonial.displayName || testimonial.name}
                  </strong>
                  <span>{testimonial.role}</span>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* LEFT ARROW */}
        <button
          type="button"
          className="testimonial-arrow left"
          onClick={previous}
          aria-label="Previous testimonial"
        >
          ‹
        </button>

        {/* RIGHT ARROW */}
        <button
          type="button"
          className="testimonial-arrow right"
          onClick={next}
          aria-label="Next testimonial"
        >
          ›
        </button>

      </div>

      {/* DOTS */}
      <div className="testimonial-dots">
        {testimonials.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`testimonial-dot ${active === index ? "active" : ""}`}
            onClick={() => setActive(index)}
            aria-label={`Show testimonial ${index + 1}`}
          />
        ))}
      </div>

      {/* WRITE A REVIEW CTA */}
      <div className="testimonial-cta">
        <a
          href="https://search.google.com/local/writereview?placeid=ChIJOyrtOyq_1DsR2XGjcFvq-zs"
          target="_blank"
          rel="noopener noreferrer"
        >
          Write a Review
        </a>
      </div>

      <style>{`
        /* =========================
           SECTION
        ========================= */

        .testimonials-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 70px 0 90px;
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
        }

        /* =========================
           HEADING
        ========================= */

        .testimonials-heading {
          width: 90%;
          max-width: 1280px;
          margin: 0 auto 45px;
        }

        .testimonials-heading h2 {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 42px;
          line-height: 1.2;
          font-weight: 700;
          color: #fff;
        }

        /* =========================
           WRAPPER
        ========================= */

        .testimonials-wrapper {
          width: 90%;
          max-width: 1280px;
          margin: 0 auto;
          position: relative;
        }

        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          animation: testimonialFade 0.45s ease;
        }

        @keyframes testimonialFade {
          from {
            opacity: 0.45;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* =========================
           TESTIMONIAL CARD
        ========================= */

        .testimonial-card {
          min-width: 0;
          min-height: 400px;
          padding: 25px 45px 25px 25px;
          border-right: 1px solid rgba(255, 255, 255, 0.85);
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .testimonial-card:first-child {
          padding-left: 8px;
        }

        .testimonial-card:last-child {
          border-right: 1px solid rgba(255, 255, 255, 0.85);
        }

        .testimonial-card h3 {
          margin: 0 0 18px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 21px;
          line-height: 1.2;
          font-weight: 700;
          color: #fff;
        }

        .testimonial-card h4 {
          margin: 0 0 12px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 21px;
          line-height: 1.2;
          font-weight: 400;
          color: #fff;
        }

        .testimonial-card p {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 400;
          color: #fff;
        }

        /* =========================
           PROFILE / DP
        ========================= */

        .testimonial-person {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: auto;
          padding-top: 24px;
        }

        .person-image {
          width: 46px;
          height: 46px;
          min-width: 46px;
          border-radius: 2px;
          overflow: hidden;
          flex-shrink: 0;
          background: #222;
        }

        .person-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .person-details {
          min-width: 0;
        }

        .testimonial-person strong {
          display: block;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1.3;
          font-weight: 700;
          color: #fff;
        }

        .testimonial-person span {
          display: block;
          margin-top: 3px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1.3;
          color: #fff;
        }

        /* =========================
           ARROWS
        ========================= */

        .testimonial-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 38px;
          height: 45px;
          border: none;
          background: transparent;
          color: #fff;
          font-size: 48px;
          line-height: 1;
          cursor: pointer;
          z-index: 5;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.2s ease;
        }

        .testimonial-arrow.left {
          left: -20px;
        }

        .testimonial-arrow.right {
          right: -20px;
        }

        .testimonial-arrow:hover {
          opacity: 0.6;
        }

        /* =========================
           DOTS
        ========================= */

        .testimonial-dots {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 28px;
        }

        .testimonial-dot {
          width: 7px;
          height: 7px;
          padding: 0;
          border: none;
          border-radius: 50%;
          background: #555;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .testimonial-dot.active {
          width: 23px;
          border-radius: 20px;
          background: #8061ff;
        }

        /* =========================
           WRITE A REVIEW BUTTON
        ========================= */

        .testimonial-cta {
          display: flex;
          justify-content: center;
          margin-top: 45px;
        }

        .testimonial-cta a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #087df5;
          color: #fff;
          padding: 10px 16px;
          border-radius: 5px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: 0.2s ease;
        }

        .testimonial-cta a:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(8, 125, 245, 0.25);
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 900px) {
          .testimonials-heading h2 {
            font-size: 34px;
          }

          .testimonial-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .testimonial-card {
            padding: 30px 25px;
          }

          .testimonial-card:first-child {
            padding-left: 15px;
          }

          .testimonial-card:last-child {
            border-right: 1px solid rgba(255, 255, 255, 0.85);
          }

          .testimonial-card:nth-child(2) {
            border-right: none;
          }

          .testimonial-arrow {
            display: none;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {
          .testimonials-section {
            padding: 50px 0 70px;
          }

          .testimonials-heading {
            width: 88%;
            margin-bottom: 25px;
          }

          .testimonials-heading h2 {
            font-size: 30px;
          }

          .testimonials-wrapper {
            width: 88%;
          }

          .testimonial-grid {
            grid-template-columns: 1fr;
          }

          .testimonial-card {
            min-height: 350px;
            padding: 30px 15px;
            border-right: none;
          }

          .testimonial-card:first-child {
            padding-left: 15px;
          }

          .testimonial-card:last-child {
            border-right: none;
          }

          .testimonial-card h3 {
            font-size: 21px;
          }

          .testimonial-card h4 {
            font-size: 20px;
          }

          .testimonial-card p {
            font-size: 14px;
            line-height: 1.6;
          }

          .person-image {
            width: 46px;
            height: 46px;
            min-width: 46px;
          }

          .testimonial-dots {
            margin-top: 20px;
          }

          .testimonial-cta {
            margin-top: 35px;
          }
        }
      `}</style>
    </section>
  );
}

export default Testimonials;
