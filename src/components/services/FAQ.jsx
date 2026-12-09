
import { useState } from "react";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1);

  const faqs = [
    {
      question: "How do I determine my marketing budget?",
      answer:
        "Your marketing budget depends on your business size, revenue goals, and industry benchmarks. A good rule is to allocate 7–10% of your revenue to marketing.",
    },
    {
      question:
        "How can my business benefit from partnering with your agency?",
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
      <div className="faq-wrapper">
        {/* LEFT HEADING */}
        <div className="faq-title">
          <h2>Frequently Asked Questions</h2>
        </div>

        {/* RIGHT FAQ LIST */}
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${
                openIndex === index ? "active" : ""
              }`}
              key={index}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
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
                <div className="faq-answer-inner">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* INDIA SECTION */}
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
          padding: 55px 5% 60px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .faq-section * {
          box-sizing: border-box;
        }

        /* MAIN FAQ LAYOUT */
        .faq-wrapper {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 370px minmax(0, 780px);
          column-gap: 35px;
          align-items: start;
        }

        /* LEFT HEADING */
        .faq-title {
          width: 100%;
          min-width: 0;
        }

        .faq-title h2 {
          font-family: Georgia, serif;
          font-size: 25px;
          line-height: 1.3;
          font-weight: 600;
          color: #fff;
          margin: 0;
          white-space: nowrap;
        }

        /* FAQ LIST */
        .faq-list {
          width: 100%;
          max-width: 780px;
          min-width: 0;
        }

        .faq-item {
          width: 100%;
          border-bottom: 1px solid #383838;
        }

        /* QUESTION */
        .faq-question {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 0;
          background: transparent;
          border: none;
          color: #fff;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
          font-size: 17px;
          line-height: 1.4;
          font-weight: 400;
        }

        .faq-question span:first-child {
          min-width: 0;
        }

        .faq-icon {
          flex-shrink: 0;
          font-size: 19px;
          line-height: 1;
          font-weight: 400;
        }

        /* ANSWER */
        .faq-answer {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.3s ease;
        }

        .faq-answer.show {
          grid-template-rows: 1fr;
        }

        .faq-answer-inner {
          overflow: hidden;
        }

        .faq-answer p {
          margin: 0;
          padding: 0 25px 0 0;
          color: #d0d0d0;
          font-size: 13px;
          line-height: 1.6;
        }

        .faq-answer.show p {
          padding-bottom: 13px;
        }

        /* INDIA SECTION */
        .india-section {
          width: 100%;
          max-width: 650px;
          margin: 42px auto 0;
          text-align: center;
        }

        .india-section h2 {
          font-family: Georgia, serif;
          font-size: 26px;
          line-height: 1.3;
          font-weight: 400;
          color: #fff;
          margin: 0 0 14px;
        }

        .india-section p {
          color: #d0d0d0;
          font-size: 13px;
          line-height: 1.6;
          margin: 0 0 14px;
        }

        /* LAPTOP */
        @media (max-width: 1200px) {
          .faq-wrapper {
            grid-template-columns: 330px minmax(0, 1fr);
            column-gap: 28px;
          }

          .faq-title h2 {
            font-size: 23px;
          }

          .faq-question {
            font-size: 16px;
          }
        }

        /* TABLET */
        @media (max-width: 900px) {
          .faq-section {
            padding: 45px 5% 50px;
          }

          .faq-wrapper {
            grid-template-columns: 1fr;
            row-gap: 25px;
          }

          .faq-title {
            text-align: left;
          }

          .faq-title h2 {
            font-size: 26px;
            white-space: normal;
          }

          .faq-list {
            max-width: 100%;
          }

          .faq-question {
            font-size: 16px;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .faq-section {
            padding: 38px 5% 45px;
          }

          .faq-wrapper {
            row-gap: 20px;
          }

          .faq-title {
            text-align: center;
          }

          .faq-title h2 {
            font-size: 24px;
          }

          .faq-question {
            font-size: 14px;
            padding: 12px 0;
          }

          .faq-icon {
            font-size: 17px;
          }

          .faq-answer p {
            font-size: 12px;
            padding-right: 15px;
          }

          .india-section {
            max-width: 100%;
            margin-top: 35px;
          }

          .india-section h2 {
            font-size: 23px;
          }

          .india-section p {
            font-size: 12px;
          }
        }

        /* SMALL MOBILE */
        @media (max-width: 380px) {
          .faq-title h2 {
            font-size: 22px;
          }

          .faq-question {
            font-size: 13px;
          }

          .india-section h2 {
            font-size: 21px;
          }
        }
      `}</style>
    </section>
  );
}

export default FAQ;
