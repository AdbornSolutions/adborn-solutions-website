
import { useState } from "react";

function FAQ() {
  // First question is open by default
  const [openIndex, setOpenIndex] = useState(0);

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

      {/* FAQ MAIN WRAPPER */}
      <div className="faq-wrapper">

        {/* LEFT FAQ HEADING */}
        <div className="faq-title">
          <h2>
            Frequently
            <br />
            Asked
            <br />
            Questions
          </h2>
        </div>

        {/* RIGHT FAQ ACCORDION */}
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

              {/* ANSWER */}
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

        /* =====================================
           MAIN SECTION
        ===================================== */

        .faq-section {
          width: 100%;
          background: #000000;
          color: #ffffff;

          padding: 50px 4.5% 60px;

          box-sizing: border-box;
          overflow: hidden;
        }

        /* =====================================
           FAQ TWO COLUMN LAYOUT
        ===================================== */

        .faq-wrapper {
          width: 100%;
          max-width: 1320px;

          margin: 0 auto;

          display: grid;
          grid-template-columns: 280px minmax(0, 1fr);
          column-gap: 55px;

          align-items: start;
        }

        /* =====================================
           LEFT FAQ HEADING
        ===================================== */

        .faq-title {
          width: 100%;
          text-align: left;
        }

        .faq-title h2 {
          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          line-height: 1.08;
          font-weight: 600;
          letter-spacing: 0;
        }

        /* =====================================
           RIGHT FAQ LIST
        ===================================== */

        .faq-list {
          width: 100%;
          min-width: 0;
        }

        .faq-item {
          width: 100%;
          border-bottom: 1px solid #444444;
          box-sizing: border-box;
        }

        /* =====================================
           QUESTION
        ===================================== */

        .faq-question {
          width: 100%;
          min-height: 48px;

          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;

          padding: 11px 0;
          margin: 0;

          border: none;
          outline: none;
          background: transparent;

          color: #ffffff;
          text-align: left;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.35;
          font-weight: 500;

          cursor: pointer;

          transition: color 0.25s ease;
        }

        .faq-question:hover {
          color: #dddddd;
        }

        /* =====================================
           PLUS / MINUS ICON
        ===================================== */

        .faq-icon {
          flex-shrink: 0;
          width: 20px;

          display: flex;
          align-items: center;
          justify-content: center;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 22px;
          font-weight: 400;
          line-height: 1;

          margin-left: 12px;

          transition: color 0.25s ease;
        }

        /* =====================================
           ACTIVE FAQ PURPLE HIGHLIGHT
        ===================================== */

        .faq-item.active .faq-question {
          color: #ffffff;
        }

        .faq-item.active .faq-icon {
          color: #fdfdfd;
        }

        .faq-item.active .faq-question:hover {
          color: #ffffff;
        }

        /* =====================================
           FAQ ANSWER ANIMATION
        ===================================== */

        .faq-answer {
          display: grid;
          grid-template-rows: 0fr;

          opacity: 0;

          transition:
            grid-template-rows 0.3s ease,
            opacity 0.25s ease;
        }

        .faq-answer.show {
          grid-template-rows: 1fr;
          opacity: 1;
        }

        .faq-answer-inner {
          min-height: 0;
          overflow: hidden;
        }

        .faq-answer p {
          margin: 0;
          padding: 0 30px 0 0;

          color: #cccccc;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1.5;
          font-weight: 400;

          transition: color 0.25s ease;
        }

        /* Active answer colour */
        .faq-item.active .faq-answer p {
          color: #f5f5f5;
        }

        .faq-answer.show p {
          padding-bottom: 13px;
        }

        /* =====================================
           INDIA SECTION
        ===================================== */

        .india-section {
          width: 100%;
          max-width: 760px;

          margin: 45px auto 0;

          text-align: center;
          box-sizing: border-box;
        }

        .india-section h2 {
          margin: 0 0 12px;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 38px;
          line-height: 1.2;
          font-weight: 400;
        }

        .india-section p {
          max-width: 730px;

          margin: 0 auto 15px;

          color: #cccccc;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.5;
          font-weight: 400;
        }

        .india-section p:last-child {
          margin-bottom: 0;
        }

        /* =====================================
           TABLET RESPONSIVE
        ===================================== */

        @media (max-width: 900px) {

          .faq-section {
            padding: 45px 4% 55px;
          }

          .faq-wrapper {
            grid-template-columns: 220px minmax(0, 1fr);
            column-gap: 30px;
          }

          .faq-title h2 {
            font-size: 29px;
          }

          .faq-question {
            font-size: 15px;
          }

          .india-section {
            margin-top: 40px;
          }

        }

        /* =====================================
           MOBILE RESPONSIVE
        ===================================== */

        @media (max-width: 650px) {

          .faq-section {
            padding: 45px 20px 50px;
          }

          .faq-wrapper {
            grid-template-columns: 1fr;
            gap: 22px;

            max-width: 520px;
            margin: 0 auto;
          }

          /* HEADING CENTRE */

          .faq-title {
            text-align: center;
          }

          .faq-title h2 {
            font-size: 30px;
            line-height: 1.12;
          }

          .faq-title h2 br {
            display: none;
          }

          /* FAQ CONTENT */

          .faq-list {
            width: 100%;
            text-align: left;
          }

          .faq-question {
            min-height: 46px;
            padding: 10px 0;

            font-size: 14px;
            gap: 12px;
          }

          .faq-icon {
            font-size: 21px;
          }

          .faq-answer p {
            font-size: 13px;
            padding-right: 15px;
          }

          .faq-answer.show p {
            padding-bottom: 12px;
          }

          /* INDIA CONTENT */

          .india-section {
            max-width: 520px;
            margin: 42px auto 0;
            padding: 0;
          }

          .india-section h2 {
            font-size: 29px;
            margin-bottom: 12px;
          }

          .india-section p {
            font-size: 14px;
            line-height: 1.6;
            margin-bottom: 13px;
          }

        }

        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {

          .faq-section {
            padding: 40px 16px 45px;
          }

          .faq-title h2 {
            font-size: 27px;
          }

          .faq-question {
            font-size: 13px;
          }

          .india-section h2 {
            font-size: 26px;
          }

        }

      `}</style>

    </section>
  );
}

export default FAQ;
