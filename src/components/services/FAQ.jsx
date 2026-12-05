import { useState } from "react";
function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How do I determine my marketing budget?",
      answer:
        "Your marketing budget depends on your business size, revenue goals, and industry benchmarks. A good rule is to allocate 7–10% of your revenue to marketing.",
    },
    {
      question: "How can my business benefit from partnering with your agency?",
      answer:
        "Partnering with our agency gives your business access to experienced marketing professionals, strategic planning, creative solutions, and measurable digital growth.",
    },
    {
      question: "What are your marketing specialties?",
      answer:
        "Our specialties include digital marketing, SEO, social media marketing, performance marketing, content, branding, web development, UI/UX, graphics, and video marketing.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="faq-section">

      {/* FAQ */}
      <div className="faq-wrapper">

        <div className="faq-title">
          <h2>
            Frequently Asked
            <br />
            Questions
          </h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${
                openIndex === index ? "active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>

                <span className="faq-icon">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              <div
                className={`faq-answer ${
                  openIndex === index ? "show" : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* India Section */}
      <div className="india-section">

        <h2>We work all over the India</h2>

        <p>
          We have a talented remote team spread across major Indian cities,
          enabling us to deliver world-class digital solutions and marketing
          expertise.
        </p>

        <p>
          Our fully remote model allows us to collaborate seamlessly,
          ensuring that no matter where you are, our experts are always
          within reach.
        </p>

      </div>

      <style>{`
        .faq-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 70px 4.5% 100px;
        }

        /* =========================
           FAQ
        ========================= */

        .faq-wrapper {
          width: 100%;
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 55px;
        }

        .faq-title h2 {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          line-height: 1.15;
          font-weight: 600;
          color: #fff;
        }

        .faq-list {
          width: 100%;
        }

        .faq-item {
          border-bottom: 1px solid #444;
        }

        .faq-question {
          width: 100%;
          border: 0;
          outline: none;
          background: transparent;
          color: #fff;

          display: flex;
          align-items: center;
          justify-content: space-between;

          text-align: left;

          padding: 0 0 18px;
          margin: 0;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          font-weight: 500;

          cursor: pointer;
        }

        .faq-item:not(:first-child) .faq-question {
          padding-top: 20px;
        }

        .faq-icon {
          font-size: 24px;
          font-weight: 300;
          line-height: 1;
          margin-left: 20px;
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          opacity: 0;

          transition:
            max-height 0.35s ease,
            opacity 0.3s ease,
            padding 0.3s ease;
        }

        .faq-answer.show {
          max-height: 150px;
          opacity: 1;
          padding: 0 35px 20px 0;
        }

        .faq-answer p {
          margin: 0;
          color: #ddd;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.55;
        }

        /* =========================
           INDIA SECTION
        ========================= */

        .india-section {
          max-width: 760px;
          margin: 65px auto 0;
          text-align: center;
        }

        .india-section h2 {
          margin: 0 0 15px;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 38px;
          line-height: 1.2;
          font-weight: 400;

          color: #fff;
        }

        .india-section p {
          margin: 0 auto 20px;

          max-width: 720px;

          color: #cfcfcf;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.5;
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 768px) {
          .faq-section {
            padding: 55px 25px 80px;
          }

          .faq-wrapper {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .faq-title h2 {
            font-size: 30px;
          }

          .faq-question {
            font-size: 16px;
          }

          .india-section {
            margin-top: 55px;
          }

          .india-section h2 {
            font-size: 30px;
          }

          .india-section p {
            font-size: 15px;
          }
        }
      `}</style>

    </section>
  );
}

export default FAQ;