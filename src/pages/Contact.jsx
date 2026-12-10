// import Footer from "../components/layout/Footer";

// function Contact() {
//   return (
//     <div className="contact-page">

//       {/* CONTACT SECTION */}
//       <section className="contact-section">
//         <div className="contact-container">

//           {/* LEFT CONTENT */}
//           <div className="contact-content">
//             <h1>
//               Are You Ready to Elevate Your
//               <br />
//               Marketing to the Next Level?
//             </h1>

//             <h2>
//               Book a demo and discovery call to get a look at:
//             </h2>

//             <div className="contact-points">
//               <p>✓ How Adborn Solutions Works</p>

//               <p>
//                 ✓ Drive Scalable Marketing That’s Faster, Smarter,
//                 and More Affordable.
//               </p>

//               <p>
//                 ✓ Why We’re Different: 15x Faster Results Than Agencies,
//                 Freelancers, or In-House Teams.
//               </p>

//               <p>
//                 ✓ Find the Subscription That Maximizes Your Value.
//               </p>
//             </div>
//           </div>

//           {/* RIGHT FORM */}
//           <div className="contact-form-wrapper">

//             <h2>BOOK A CALL WITH US</h2>

//             <p className="form-note">
//               (please wait 5 seconds for the calendar to load after clicking
//               the button)
//             </p>

//             <form>

//               <div className="form-group">
//                 <input
//                   type="text"
//                   placeholder="First Name"
//                 />
//               </div>

//               <div className="form-group">
//                 <input
//                   type="text"
//                   placeholder="Last Name"
//                 />
//               </div>

//               <div className="form-group">
//                 <input
//                   type="email"
//                   placeholder="Email Address"
//                 />
//               </div>

//               <div className="phone-row">
//                 <div className="country-code">
//                   🇮🇳 <span>▼</span> &nbsp; +91
//                 </div>
//               </div>

//               <div className="form-group textarea-group">
//                 <textarea
//                   placeholder="What tasks would you like to solve?"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="book-demo-btn"
//               >
//                 Book a demo
//               </button>

//               <p className="privacy-text">
//                 Clicking Next confirms your consent to receive updates from
//                 Adborn Solutions as per our Privacy Policy.
//               </p>

//             </form>
//           </div>

//         </div>
//       </section>

//       {/* FOOTER */}
//       <Footer />

//       <style>{`

//         /* =========================================
//            PAGE
//         ========================================= */

//         .contact-page {
//           width: 100%;
//           min-height: 100vh;
//           background: #000;
//           color: #fff;
//           overflow: hidden;
//         }


//         /* =========================================
//            CONTACT SECTION
//         ========================================= */

//         .contact-section {
//           width: 100%;
//           background: #000;

//           /* 👇 NAVBAR SE MORE GAP */
//           padding: 105px 0 48px;

//           box-sizing: border-box;
//         }


//         .contact-container {
//           width: calc(100% - 130px);
//           max-width: 1310px;

//           margin: 0 auto;

//           display: grid;

//           grid-template-columns:
//             1.65fr 0.9fr;

//           gap: 65px;

//           align-items: center;
//         }


//         /* =========================================
//            LEFT CONTENT
//         ========================================= */

//         .contact-content {
//           padding-left: 0;
//         }


//         .contact-content h1 {
//           margin: 0 0 28px;

//           color: #fff;

//           font-family:
//             Georgia,
//             "Times New Roman",
//             serif;

//           font-size: 40px;

//           line-height: 1.22;

//           font-weight: 400;

//           letter-spacing: -0.4px;
//         }


//         .contact-content h2 {
//           margin: 0 0 18px;

//           color: #fff;

//           font-family:
//             Arial,
//             Helvetica,
//             sans-serif;

//           font-size: 25px;

//           line-height: 1.35;

//           font-weight: 400;
//         }


//         .contact-points {
//           width: 100%;
//           max-width: 760px;
//         }


//         .contact-points p {
//           margin: 0 0 9px;

//           color: #d1d1d1;

//           font-family:
//             Arial,
//             Helvetica,
//             sans-serif;

//           font-size: 16px;

//           line-height: 1.45;

//           font-weight: 400;
//         }


//         /* =========================================
//            FORM CARD
//         ========================================= */

//         .contact-form-wrapper {
//           width: 100%;
//           max-width: 420px;

//           margin-left: auto;

//           background: #fff;

//           color: #000;

//           border-radius: 30px;

//           padding: 25px 24px 28px;

//           box-sizing: border-box;
//         }


//         .contact-form-wrapper h2 {
//           margin: 0;

//           color: #111;

//           text-align: center;

//           font-family:
//             Georgia,
//             "Times New Roman",
//             serif;

//           font-size: 24px;

//           line-height: 1.2;

//           font-weight: 400;
//         }


//         .form-note {
//           width: 100%;
//           max-width: 350px;

//           margin: 10px auto 18px;

//           color: #777;

//           text-align: center;

//           font-family:
//             Arial,
//             Helvetica,
//             sans-serif;

//           font-size: 13px;

//           line-height: 1.45;
//         }


//         /* =========================================
//            INPUTS
//         ========================================= */

//         .form-group {
//           width: 100%;
//           margin: 0;
//         }


//         .form-group input,
//         .form-group textarea {
//           width: 100%;

//           box-sizing: border-box;

//           border: none;

//           border-bottom: 1px solid #d5d5d5;

//           outline: none;

//           background: transparent;

//           color: #111;

//           font-family:
//             Arial,
//             Helvetica,
//             sans-serif;

//           font-size: 16px;

//           border-radius: 0;
//         }


//         .form-group input {
//           height: 40px;
//           padding: 0 10px;
//         }


//         .form-group textarea {
//           height: 85px;

//           padding: 15px 10px 8px;

//           resize: none;
//         }


//         .form-group input::placeholder,
//         .form-group textarea::placeholder {
//           color: #8b8b8b;
//           opacity: 1;
//         }


//         .form-group input:focus,
//         .form-group textarea:focus {
//           border-bottom-color: #8a63e8;
//         }


//         /* =========================================
//            PHONE
//         ========================================= */

//         .phone-row {
//           width: 100%;

//           height: 40px;

//           border-bottom: 1px solid #d5d5d5;

//           display: flex;

//           align-items: center;

//           box-sizing: border-box;
//         }


//         .country-code {
//           padding-left: 10px;

//           color: #333;

//           font-family:
//             Arial,
//             Helvetica,
//             sans-serif;

//           font-size: 15px;
//         }


//         .country-code span {
//           font-size: 9px;
//           color: #777;
//         }


//         /* =========================================
//            TEXTAREA
//         ========================================= */

//         .textarea-group {
//           margin-top: 0;
//         }


//         /* =========================================
//            BUTTON
//         ========================================= */

//         .book-demo-btn {
//           width: 100%;

//           height: 41px;

//           margin-top: 10px;

//           border: none;

//           border-radius: 12px;

//           background:
//             linear-gradient(
//               90deg,
//               #7354e9 0%,
//               #4e9fe8 48%,
//               #09e88d 100%
//             );

//           color: #fff;

//           font-family:
//             Arial,
//             Helvetica,
//             sans-serif;

//           font-size: 16px;

//           font-weight: 500;

//           cursor: pointer;

//           transition:
//             transform 0.25s ease,
//             box-shadow 0.25s ease;
//         }


//         .book-demo-btn:hover {
//           transform: translateY(-2px);

//           box-shadow:
//             0 8px 25px rgba(100, 90, 240, 0.3);
//         }


//         /* =========================================
//            PRIVACY
//         ========================================= */

//         .privacy-text {
//           margin: 15px auto 0;

//           max-width: 350px;

//           color: #333;

//           text-align: center;

//           font-family:
//             Arial,
//             Helvetica,
//             sans-serif;

//           font-size: 11px;

//           line-height: 1.45;
//         }


//         /* =========================================
//            TABLET
//         ========================================= */

//         @media (max-width: 1000px) {

//           .contact-section {
//             padding: 90px 0 55px;
//           }

//           .contact-container {
//             width: calc(100% - 80px);

//             grid-template-columns:
//               minmax(0, 1fr)
//               390px;

//             gap: 40px;
//           }

//           .contact-content h1 {
//             font-size: 34px;
//           }

//           .contact-content h2 {
//             font-size: 22px;
//           }

//           .contact-points p {
//             font-size: 15px;
//           }

//         }


//         /* =========================================
//            MOBILE
//         ========================================= */

//         @media (max-width: 760px) {

//           .contact-section {
//             padding: 75px 0 60px;
//           }

//           .contact-container {
//             width: calc(100% - 40px);

//             display: flex;

//             flex-direction: column;

//             gap: 40px;

//             align-items: stretch;
//           }

//           .contact-content {
//             width: 100%;
//           }

//           .contact-content h1 {
//             font-size: 32px;
//             line-height: 1.2;
//           }

//           .contact-content h2 {
//             font-size: 21px;
//           }

//           .contact-points p {
//             font-size: 14px;
//           }

//           .contact-form-wrapper {
//             width: 100%;

//             max-width: none;

//             border-radius: 25px;

//             padding: 25px 20px 28px;
//           }

//         }


//         @media (max-width: 480px) {

//           .contact-container {
//             width: calc(100% - 30px);
//           }

//           .contact-content h1 {
//             font-size: 28px;
//           }

//           .contact-content h2 {
//             font-size: 19px;
//           }

//           .contact-points p {
//             font-size: 13px;
//           }

//           .contact-form-wrapper h2 {
//             font-size: 21px;
//           }

//         }

//       `}</style>
//     </div>
//   );
// }

// export default Contact;

import Footer from "../components/layout/Footer";
import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const templateParams = {
      form_type: "Contact / Book a Demo",
      from_name: `${formData.get("first_name")} ${formData.get("last_name")}`,
      from_email: formData.get("email"),
      reply_to: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
      subject: "New Contact / Demo Request",
    };

    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("Your message has been sent successfully!");
      form.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Message could not be sent. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      {/* CONTACT SECTION */}
      <section className="contact-section">
        <div className="contact-container">

          {/* LEFT CONTENT */}
          <div className="contact-content">
            <h1>
              Are You Ready to Elevate Your
              <br />
              Marketing to the Next Level?
            </h1>

            <h2>
              Book a demo and discovery call to get a look at:
            </h2>

            <div className="contact-points">
              <p>✓ How Adborn Solutions Works</p>

              <p>
                ✓ Drive Scalable Marketing That’s Faster, Smarter,
                and More Affordable.
              </p>

              <p>
                ✓ Why We’re Different: 15x Faster Results Than Agencies,
                Freelancers, or In-House Teams.
              </p>

              <p>
                ✓ Find the Subscription That Maximizes Your Value.
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="contact-form-wrapper">

            <h2>BOOK A CALL WITH US</h2>

            <p className="form-note">
              (please wait 5 seconds for the calendar to load after clicking
              the button)
            </p>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <input
                  type="text"
                  name="first_name"
                  placeholder="First Name"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="last_name"
                  placeholder="Last Name"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                />
              </div>

              <div className="phone-row">
                <div className="country-code">
                  🇮🇳 <span>▼</span> &nbsp; +91
                </div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                />
              </div>

              <div className="form-group textarea-group">
                <textarea
                  name="message"
                  placeholder="What tasks would you like to solve?"
                  required
                />
              </div>

              <button
                type="submit"
                className="book-demo-btn"
                disabled={loading}
              >
                {loading ? "Sending..." : "Book a demo"}
              </button>

              {status && <p className="email-status">{status}</p>}

              <p className="privacy-text">
                Clicking Next confirms your consent to receive updates from
                Adborn Solutions as per our Privacy Policy.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <Footer />

      <style>{`

        /* =========================================
           PAGE
        ========================================= */

        .contact-page {
          width: 100%;
          min-height: 100vh;
          background: #000;
          color: #fff;
          overflow: hidden;
        }


        /* =========================================
           CONTACT SECTION
        ========================================= */

        .contact-section {
          width: 100%;
          background: #000;

          /* 👇 NAVBAR SE MORE GAP */
          padding: 105px 0 48px;

          box-sizing: border-box;
        }


        .contact-container {
          width: calc(100% - 130px);
          max-width: 1310px;

          margin: 0 auto;

          display: grid;

          grid-template-columns:
            1.65fr 0.9fr;

          gap: 65px;

          align-items: center;
        }


        /* =========================================
           LEFT CONTENT
        ========================================= */

        .contact-content {
          padding-left: 0;
        }


        .contact-content h1 {
          margin: 0 0 28px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 40px;

          line-height: 1.22;

          font-weight: 400;

          letter-spacing: -0.4px;
        }


        .contact-content h2 {
          margin: 0 0 18px;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 25px;

          line-height: 1.35;

          font-weight: 400;
        }


        .contact-points {
          width: 100%;
          max-width: 760px;
        }


        .contact-points p {
          margin: 0 0 9px;

          color: #d1d1d1;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          line-height: 1.45;

          font-weight: 400;
        }


        /* =========================================
           FORM CARD
        ========================================= */

        .contact-form-wrapper {
          width: 100%;
          max-width: 420px;

          margin-left: auto;

          background: #fff;

          color: #000;

          border-radius: 30px;

          padding: 25px 24px 28px;

          box-sizing: border-box;
        }


        .contact-form-wrapper h2 {
          margin: 0;

          color: #111;

          text-align: center;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 24px;

          line-height: 1.2;

          font-weight: 400;
        }


        .form-note {
          width: 100%;
          max-width: 350px;

          margin: 10px auto 18px;

          color: #777;

          text-align: center;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 13px;

          line-height: 1.45;
        }


        /* =========================================
           INPUTS
        ========================================= */

        .form-group {
          width: 100%;
          margin: 0;
        }


        .form-group input,
        .form-group textarea {
          width: 100%;

          box-sizing: border-box;

          border: none;

          border-bottom: 1px solid #d5d5d5;

          outline: none;

          background: transparent;

          color: #111;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          border-radius: 0;
        }


        .form-group input {
          height: 40px;
          padding: 0 10px;
        }


        .form-group textarea {
          height: 85px;

          padding: 15px 10px 8px;

          resize: none;
        }


        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: #8b8b8b;
          opacity: 1;
        }


        .form-group input:focus,
        .form-group textarea:focus {
          border-bottom-color: #8a63e8;
        }


        /* =========================================
           PHONE
        ========================================= */

        .phone-row {
          width: 100%;

          height: 40px;

          border-bottom: 1px solid #d5d5d5;

          display: flex;

          align-items: center;

          box-sizing: border-box;
        }


        .country-code {
          padding-left: 10px;

          color: #333;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 15px;
        }


        .country-code span {
          font-size: 9px;
          color: #777;
        }

        .phone-row input {
          flex: 1;
          min-width: 0;
          height: 38px;
          padding: 0 10px;
          border: none;
          outline: none;
          background: transparent;
          color: #111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
        }

        .email-status {
          margin: 10px auto 0;
          color: #333;
          text-align: center;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1.4;
        }

        .book-demo-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }


        /* =========================================
           TEXTAREA
        ========================================= */

        .textarea-group {
          margin-top: 0;
        }


        /* =========================================
           BUTTON
        ========================================= */

        .book-demo-btn {
          width: 100%;

          height: 41px;

          margin-top: 10px;

          border: none;

          border-radius: 12px;

          background:
            linear-gradient(
              90deg,
              #7354e9 0%,
              #4e9fe8 48%,
              #09e88d 100%
            );

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          font-weight: 500;

          cursor: pointer;

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }


        .book-demo-btn:hover {
          transform: translateY(-2px);

          box-shadow:
            0 8px 25px rgba(100, 90, 240, 0.3);
        }


        /* =========================================
           PRIVACY
        ========================================= */

        .privacy-text {
          margin: 15px auto 0;

          max-width: 350px;

          color: #333;

          text-align: center;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 11px;

          line-height: 1.45;
        }


        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 1000px) {

          .contact-section {
            padding: 90px 0 55px;
          }

          .contact-container {
            width: calc(100% - 80px);

            grid-template-columns:
              minmax(0, 1fr)
              390px;

            gap: 40px;
          }

          .contact-content h1 {
            font-size: 34px;
          }

          .contact-content h2 {
            font-size: 22px;
          }

          .contact-points p {
            font-size: 15px;
          }

        }


        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 760px) {

          .contact-section {
            padding: 75px 0 60px;
          }

          .contact-container {
            width: calc(100% - 40px);

            display: flex;

            flex-direction: column;

            gap: 40px;

            align-items: stretch;
          }

          .contact-content {
            width: 100%;
          }

          .contact-content h1 {
            font-size: 32px;
            line-height: 1.2;
          }

          .contact-content h2 {
            font-size: 21px;
          }

          .contact-points p {
            font-size: 14px;
          }

          .contact-form-wrapper {
            width: 100%;

            max-width: none;

            border-radius: 25px;

            padding: 25px 20px 28px;
          }

        }


        @media (max-width: 480px) {

          .contact-container {
            width: calc(100% - 30px);
          }

          .contact-content h1 {
            font-size: 28px;
          }

          .contact-content h2 {
            font-size: 19px;
          }

          .contact-points p {
            font-size: 13px;
          }

          .contact-form-wrapper h2 {
            font-size: 21px;
          }

        }

      `}</style>
    </div>
  );
}

export default Contact;