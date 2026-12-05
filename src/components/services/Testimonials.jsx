import React, { useState } from "react";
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

  const next = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const previous = () => {
    setActive(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="testimonials-section">

      {/* Heading */}
      <div className="testimonials-heading">
        <h2>What People Are Saying</h2>
      </div>

      {/* Testimonials */}
      <div className="testimonials-wrapper">

        <div className="testimonial-grid">
          {testimonials.map((testimonial, index) => (
            <div
              className={`testimonial-card ${
                index === active ? "active" : ""
              }`}
              key={index}
            >
              <h3>{testimonial.name}</h3>

              <h4>{testimonial.title}</h4>

              <p>{testimonial.text}</p>

              <div className="testimonial-person">
                <div className="person-image">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>

                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Left Arrow */}
        <button
          className="testimonial-arrow left"
          onClick={previous}
          aria-label="Previous testimonial"
        >
          ‹
        </button>

        {/* Right Arrow */}
        <button
          className="testimonial-arrow right"
          onClick={next}
          aria-label="Next testimonial"
        >
          ›
        </button>

      </div>

      {/* CTA */}
      <div className="testimonial-cta">
        <button>Get Started with a Proposal</button>
      </div>

      <style>{`
        .testimonials-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 70px 0 90px;
          position: relative;
          overflow: hidden;
        }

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
          font-weight: 400;
          color: #fff;
        }

        .testimonials-wrapper {
          width: 90%;
          max-width: 1280px;
          margin: 0 auto;
          position: relative;
        }

        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
        }

        .testimonial-card {
          min-height: 400px;
          padding: 25px 55px 25px 25px;
          border-right: 1px solid rgba(255, 255, 255, 0.9);
          position: relative;
        }

        .testimonial-card:first-child {
          padding-left: 8px;
        }

        .testimonial-card:last-child {
          border-right: none;
        }

        .testimonial-card h3 {
          margin: 0 0 18px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 24px;
          line-height: 1.2;
          font-weight: 700;
          color: #fff;
        }

        .testimonial-card h4 {
          margin: 0 0 12px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.15;
          font-weight: 400;
          color: #fff;
        }

        .testimonial-card p {
          margin: 0;
          max-width: 390px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.48;
          color: #fff;
        }

        .testimonial-person {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 24px;
        }

        .person-image {
          width: 52px;
          height: 52px;
          border-radius: 0;
          overflow: hidden;
          flex-shrink: 0;
          background: #222;
        }

        .person-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .testimonial-person strong {
          display: block;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.2;
          color: #fff;
        }

        .testimonial-person span {
          display: block;
          margin-top: 3px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.2;
          color: #fff;
        }

        .testimonial-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 42px;
          height: 42px;
          border: none;
          background: transparent;
          color: #fff;
          font-size: 52px;
          line-height: 30px;
          cursor: pointer;
          z-index: 5;
          padding: 0;
        }

        .testimonial-arrow.left {
          left: -15px;
        }

        .testimonial-arrow.right {
          right: -15px;
        }

        .testimonial-arrow:hover {
          opacity: 0.65;
        }

        .testimonial-cta {
          display: flex;
          justify-content: center;
          margin-top: 70px;
        }

        .testimonial-cta button {
          border: none;
          background: #087df5;
          color: #fff;
          padding: 10px 15px;
          border-radius: 5px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .testimonial-cta button:hover {
          transform: translateY(-2px);
        }

        @media (max-width: 900px) {
          .testimonial-grid {
            grid-template-columns: 1fr;
          }

          .testimonial-card {
            border-right: none;
            border-bottom: 1px solid rgba(255, 255, 255, 0.9);
            padding: 35px 20px;
          }

          .testimonial-card:first-child {
            padding-left: 20px;
          }

          .testimonial-card:last-child {
            border-bottom: none;
          }

          .testimonial-card h3 {
            font-size: 22px;
          }

          .testimonial-card h4 {
            font-size: 21px;
          }

          .testimonials-heading h2 {
            font-size: 34px;
          }

          .testimonial-arrow {
            display: none;
          }
        }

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

          .testimonial-card {
            min-height: auto;
            padding: 30px 10px;
          }

          .testimonial-card p {
            font-size: 15px;
          }
        }
      `}</style>
    </section>
  );
}

export default Testimonials;