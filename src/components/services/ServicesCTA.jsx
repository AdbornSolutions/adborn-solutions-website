// import { useState } from "react";

// function ServicesCTA() {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("Form Submitted:", formData);

//     // Yahan baad mein tumhara existing Google Apps Script / API connect kar sakte hain.
//   };

//   return (
//     <section className="cta-section">
//       <div className="cta-container">

//         {/* ================= LEFT CONTENT ================= */}
//         <div className="cta-content">

//           <h2>
//             Are You Ready to Elevate Your
//             <br />
//             Marketing to the Next Level?
//           </h2>

//           <h3>
//             Book a demo and discovery call to get a look at:
//           </h3>

//           <div className="cta-points">
//             <p>✓ How Adborn SolutionsWorks</p>

//             <p>
//               ✓ Drive Scalable Marketing That's Faster, Smarter, and More
//               Affordable.
//             </p>

//             <p>
//               ✓ Why We're Different: 15x Faster Results Than Agencies,
//               Freelancers, or In-House Teams.
//             </p>

//             <p>
//               ✓ Find the Subscription That Maximizes Your Value
//             </p>
//           </div>

//         </div>

//         {/* ================= RIGHT FORM ================= */}
//         <div className="cta-form-card">

//           <h2>BOOK A CALL WITH US</h2>

//           <p className="form-note">
//             (please wait 5 seconds for the calendar to load after clicking
//             <br />
//             the button)
//           </p>

//           <form onSubmit={handleSubmit}>

//             {/* FIRST NAME */}
//             <input
//               type="text"
//               name="firstName"
//               placeholder="First Name"
//               value={formData.firstName}
//               onChange={handleChange}
//               required
//             />

//             {/* LAST NAME */}
//             <input
//               type="text"
//               name="lastName"
//               placeholder="Last Name"
//               value={formData.lastName}
//               onChange={handleChange}
//               required
//             />

//             {/* EMAIL */}
//             <input
//               type="email"
//               name="email"
//               placeholder="Email Address"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />

//             {/* PHONE */}
//             <div className="phone-wrapper">

//               <div className="country-code">
//                 <span className="flag">🇮🇳</span>
//                 <span className="arrow">▼</span>
//                 <span>+91</span>
//               </div>

//               <input
//                 type="tel"
//                 name="phone"
//                 placeholder=""
//                 value={formData.phone}
//                 onChange={handleChange}
//                 required
//               />

//             </div>

//             {/* MESSAGE */}
//             <textarea
//               name="message"
//               placeholder="What tasks would you like to solve?"
//               value={formData.message}
//               onChange={handleChange}
//               rows="2"
//             />

//             {/* BUTTON */}
//             <button type="submit">
//               Book a demo
//             </button>

//           </form>

//           <p className="privacy-text">
//             Clicking Next confirms your consent to receive updates from Aborn
//             <br />
//             Solutions as per our Privacy Policy.
//           </p>

//         </div>

//       </div>

//       <style>{`

//         /* ==========================================
//            MAIN SECTION
//         ========================================== */

//         .cta-section {
//           width: 100%;
//           background: #000000;
//           color: #ffffff;
//           font-family: Arial, Helvetica, sans-serif;
//           padding: 35px 0 70px;
//         }

//         .cta-container {
//           width: 91%;
//           max-width: 1320px;
//           margin: 0 auto;

//           display: flex;
//           justify-content: space-between;
//           align-items: flex-start;

//           gap: 70px;
//         }


//         /* ==========================================
//            LEFT CONTENT
//         ========================================== */

//         .cta-content {
//           flex: 1;
//           padding-top: 92px;
//           min-width: 0;
//         }

//         .cta-content h2 {
//           margin: 0;

//           color: #ffffff;

//           font-family:
//             Georgia,
//             "Times New Roman",
//             serif;

//           font-size: 40px;
//           font-weight: 400;

//           line-height: 1.16;

//           letter-spacing: -0.4px;
//         }

//         .cta-content h3 {
//           margin: 32px 0 20px;

//           color: #ffffff;

//           font-family: Arial, Helvetica, sans-serif;

//           font-size: 28px;
//           font-weight: 400;

//           line-height: 1.25;
//         }

//         .cta-points {
//           margin-top: 20px;
//           max-width: 720px;
//         }

//         .cta-points p {
//           margin: 0 0 5px;

//           color: #ffffff;

//           font-family: Arial, Helvetica, sans-serif;

//           font-size: 16px;
//           font-weight: 400;

//           line-height: 1.4;
//         }


//         /* ==========================================
//            FORM CARD
//         ========================================== */

//         .cta-form-card {
//           width: 420px;
//           min-width: 420px;

//           background: #ffffff;
//           color: #000000;

//           border-radius: 30px;

//           padding: 25px 24px 40px;

//           box-sizing: border-box;
//         }

//         .cta-form-card h2 {
//           margin: 0;

//           text-align: center;

//           color: #000000;

//           font-family:
//             Georgia,
//             "Times New Roman",
//             serif;

//           font-size: 24px;
//           font-weight: 400;

//           line-height: 1.2;
//         }

//         .form-note {
//           margin: 10px 0 20px;

//           text-align: center;

//           color: #40516a;

//           font-family: Arial, Helvetica, sans-serif;

//           font-size: 14px;
//           font-weight: 400;

//           line-height: 1.45;
//         }


//         /* ==========================================
//            FORM INPUTS
//         ========================================== */

//         .cta-form-card form {
//           width: 100%;
//         }

//         .cta-form-card input,
//         .cta-form-card textarea {
//           width: 100%;

//           border: none;
//           border-bottom: 1px solid #c9c9c9;

//           border-radius: 0;

//           outline: none;

//           background: transparent;

//           color: #222222;

//           font-family: Arial, Helvetica, sans-serif;

//           font-size: 16px;
//           font-weight: 400;

//           padding: 9px 10px;

//           box-sizing: border-box;

//           transition:
//             border-color 0.2s ease;
//         }

//         .cta-form-card input {
//           height: 40px;
//         }

//         .cta-form-card textarea {
//           min-height: 84px;

//           resize: vertical;

//           padding-top: 20px;
//         }

//         .cta-form-card input::placeholder,
//         .cta-form-card textarea::placeholder {
//           color: #718096;
//           opacity: 1;
//         }

//         .cta-form-card input:focus,
//         .cta-form-card textarea:focus {
//           border-bottom-color: #6c63ff;
//         }


//         /* ==========================================
//            PHONE
//         ========================================== */

//         .phone-wrapper {
//           display: flex;
//           align-items: center;

//           width: 100%;

//           border-bottom: 1px solid #c9c9c9;

//           height: 40px;
//         }

//         .country-code {
//           display: flex;
//           align-items: center;

//           gap: 7px;

//           height: 100%;

//           padding-left: 5px;

//           color: #222222;

//           font-size: 16px;

//           white-space: nowrap;
//         }

//         .flag {
//           font-size: 20px;
//           line-height: 1;
//         }

//         .arrow {
//           font-size: 9px;
//           color: #777777;
//         }

//         .phone-wrapper input {
//           border: none;
//           height: 100%;
//           padding-left: 8px;
//         }


//         /* ==========================================
//            BUTTON
//         ========================================== */

//         .cta-form-card button {
//           width: 100%;

//           height: 40px;

//           margin-top: 12px;

//           border: none;

//           border-radius: 10px;

//           background:
//             linear-gradient(
//               90deg,
//               #6861ff 0%,
//               #00ed91 100%
//             );

//           color: #ffffff;

//           font-family: Arial, Helvetica, sans-serif;

//           font-size: 16px;
//           font-weight: 400;

//           cursor: pointer;

//           transition:
//             transform 0.2s ease,
//             opacity 0.2s ease;
//         }

//         .cta-form-card button:hover {
//           opacity: 0.92;
//           transform: translateY(-1px);
//         }


//         /* ==========================================
//            PRIVACY TEXT
//         ========================================== */

//         .privacy-text {
//           margin: 16px 0 0;

//           text-align: center;

//           color: #000000;

//           font-family: Arial, Helvetica, sans-serif;

//           font-size: 12px;

//           line-height: 1.45;
//         }


//         /* ==========================================
//            TABLET
//         ========================================== */

//         @media (max-width: 1050px) {

//           .cta-container {
//             width: 90%;
//             gap: 40px;
//           }

//           .cta-content {
//             padding-top: 65px;
//           }

//           .cta-content h2 {
//             font-size: 34px;
//           }

//           .cta-content h3 {
//             font-size: 24px;
//           }

//           .cta-points p {
//             font-size: 15px;
//           }

//           .cta-form-card {
//             width: 390px;
//             min-width: 390px;
//           }

//         }


//         /* ==========================================
//            MOBILE
//         ========================================== */

//         @media (max-width: 800px) {

//           .cta-section {
//             padding: 30px 0 60px;
//           }

//           .cta-container {
//             width: 88%;

//             flex-direction: column;

//             align-items: stretch;

//             gap: 45px;
//           }

//           .cta-content {
//             padding-top: 20px;
//           }

//           .cta-content h2 {
//             font-size: 34px;
//           }

//           .cta-content h3 {
//             font-size: 23px;
//             margin-top: 28px;
//           }

//           .cta-form-card {
//             width: 100%;
//             min-width: 0;
//             max-width: 430px;

//             margin: 0 auto;

//             border-radius: 28px;
//           }

//         }


//         /* ==========================================
//            SMALL MOBILE
//         ========================================== */

//         @media (max-width: 500px) {

//           .cta-container {
//             width: 88%;
//           }

//           .cta-content h2 {
//             font-size: 29px;
//             line-height: 1.18;
//           }

//           .cta-content h3 {
//             font-size: 20px;
//             line-height: 1.3;
//           }

//           .cta-points p {
//             font-size: 14px;
//             line-height: 1.45;
//           }

//           .cta-form-card {
//             padding: 23px 20px 35px;
//             border-radius: 25px;
//           }

//           .cta-form-card h2 {
//             font-size: 22px;
//           }

//           .form-note {
//             font-size: 13px;
//           }

//         }

//       `}</style>
//     </section>
//   );
// }

// export default ServicesCTA;

import { useState } from "react";
import emailjs from "@emailjs/browser";

function ServicesCTA() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const templateParams = {
      form_type: "Contact / Book a Demo",
      from_name: `${formData.firstName} ${formData.lastName}`.trim(),
      from_email: formData.email,
      reply_to: formData.email,
      phone: formData.phone,
      message: formData.message,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("Thank you! Your message has been sent successfully.");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus(
        error?.text || "Message could not be sent. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="cta-section">
      <div className="cta-container">

        {/* ================= LEFT CONTENT ================= */}
        <div className="cta-content">

          <h2>
            Are You Ready to Elevate Your
            <br />
            Marketing to the Next Level?
          </h2>

          <h3>
            Book a demo and discovery call to get a look at:
          </h3>

          <div className="cta-points">
            <p>✓ How Adborn SolutionsWorks</p>

            <p>
              ✓ Drive Scalable Marketing That's Faster, Smarter, and More
              Affordable.
            </p>

            <p>
              ✓ Why We're Different: 15x Faster Results Than Agencies,
              Freelancers, or In-House Teams.
            </p>

            <p>
              ✓ Find the Subscription That Maximizes Your Value
            </p>
          </div>

        </div>

        {/* ================= RIGHT FORM ================= */}
        <div className="cta-form-card">

          <h2>BOOK A CALL WITH US</h2>

          <p className="form-note">
            (please wait 5 seconds for the calendar to load after clicking
            <br />
            the button)
          </p>

          <form onSubmit={handleSubmit}>

            {/* FIRST NAME */}
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            {/* LAST NAME */}
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            {/* PHONE */}
            <div className="phone-wrapper">

              <div className="country-code">
                <span className="flag">🇮🇳</span>
                <span className="arrow">▼</span>
                <span>+91</span>
              </div>

              <input
                type="tel"
                name="phone"
                placeholder=""
                value={formData.phone}
                onChange={handleChange}
                required
              />

            </div>

            {/* MESSAGE */}
            <textarea
              name="message"
              placeholder="What tasks would you like to solve?"
              value={formData.message}
              onChange={handleChange}
              rows="2"
            />

            {/* BUTTON */}
            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Book a demo"}
            </button>

            {status && (
              <p className="email-status" role="status">
                {status}
              </p>
            )}

          </form>

          <p className="privacy-text">
            Clicking Next confirms your consent to receive updates from Aborn
            <br />
            Solutions as per our Privacy Policy.
          </p>

        </div>

      </div>

      <style>{`

        /* ==========================================
           MAIN SECTION
        ========================================== */

        .cta-section {
          width: 100%;
          background: #000000;
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          padding: 35px 0 70px;
        }

        .cta-container {
          width: 91%;
          max-width: 1320px;
          margin: 0 auto;

          display: flex;
          justify-content: space-between;
          align-items: flex-start;

          gap: 70px;
        }


        /* ==========================================
           LEFT CONTENT
        ========================================== */

        .cta-content {
          flex: 1;
          padding-top: 92px;
          min-width: 0;
        }

        .cta-content h2 {
          margin: 0;

          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 40px;
          font-weight: 400;

          line-height: 1.16;

          letter-spacing: -0.4px;
        }

        .cta-content h3 {
          margin: 32px 0 20px;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 28px;
          font-weight: 400;

          line-height: 1.25;
        }

        .cta-points {
          margin-top: 20px;
          max-width: 720px;
        }

        .cta-points p {
          margin: 0 0 5px;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 16px;
          font-weight: 400;

          line-height: 1.4;
        }


        /* ==========================================
           FORM CARD
        ========================================== */

        .cta-form-card {
          width: 420px;
          min-width: 420px;

          background: #ffffff;
          color: #000000;

          border-radius: 30px;

          padding: 25px 24px 40px;

          box-sizing: border-box;
        }

        .cta-form-card h2 {
          margin: 0;

          text-align: center;

          color: #000000;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 24px;
          font-weight: 400;

          line-height: 1.2;
        }

        .form-note {
          margin: 10px 0 20px;

          text-align: center;

          color: #40516a;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 14px;
          font-weight: 400;

          line-height: 1.45;
        }


        /* ==========================================
           FORM INPUTS
        ========================================== */

        .cta-form-card form {
          width: 100%;
        }

        .cta-form-card input,
        .cta-form-card textarea {
          width: 100%;

          border: none;
          border-bottom: 1px solid #c9c9c9;

          border-radius: 0;

          outline: none;

          background: transparent;

          color: #222222;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 16px;
          font-weight: 400;

          padding: 9px 10px;

          box-sizing: border-box;

          transition:
            border-color 0.2s ease;
        }

        .cta-form-card input {
          height: 40px;
        }

        .cta-form-card textarea {
          min-height: 84px;

          resize: vertical;

          padding-top: 20px;
        }

        .cta-form-card input::placeholder,
        .cta-form-card textarea::placeholder {
          color: #718096;
          opacity: 1;
        }

        .cta-form-card input:focus,
        .cta-form-card textarea:focus {
          border-bottom-color: #6c63ff;
        }


        /* ==========================================
           PHONE
        ========================================== */

        .phone-wrapper {
          display: flex;
          align-items: center;

          width: 100%;

          border-bottom: 1px solid #c9c9c9;

          height: 40px;
        }

        .country-code {
          display: flex;
          align-items: center;

          gap: 7px;

          height: 100%;

          padding-left: 5px;

          color: #222222;

          font-size: 16px;

          white-space: nowrap;
        }

        .flag {
          font-size: 20px;
          line-height: 1;
        }

        .arrow {
          font-size: 9px;
          color: #777777;
        }

        .phone-wrapper input {
          border: none;
          height: 100%;
          padding-left: 8px;
        }


        /* ==========================================
           BUTTON
        ========================================== */

        .cta-form-card button {
          width: 100%;

          height: 40px;

          margin-top: 12px;

          border: none;

          border-radius: 10px;

          background:
            linear-gradient(
              90deg,
              #6861ff 0%,
              #00ed91 100%
            );

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 16px;
          font-weight: 400;

          cursor: pointer;

          transition:
            transform 0.2s ease,
            opacity 0.2s ease;
        }

        .cta-form-card button:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }

        .cta-form-card button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .email-status {
          margin: 12px 0 0;
          text-align: center;
          color: #333333;
          font-size: 13px;
          line-height: 1.4;
        }


        /* ==========================================
           PRIVACY TEXT
        ========================================== */

        .privacy-text {
          margin: 16px 0 0;

          text-align: center;

          color: #000000;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 12px;

          line-height: 1.45;
        }


        /* ==========================================
           TABLET
        ========================================== */

        @media (max-width: 1050px) {

          .cta-container {
            width: 90%;
            gap: 40px;
          }

          .cta-content {
            padding-top: 65px;
          }

          .cta-content h2 {
            font-size: 34px;
          }

          .cta-content h3 {
            font-size: 24px;
          }

          .cta-points p {
            font-size: 15px;
          }

          .cta-form-card {
            width: 390px;
            min-width: 390px;
          }

        }


        /* ==========================================
           MOBILE
        ========================================== */

        @media (max-width: 800px) {

          .cta-section {
            padding: 30px 0 60px;
          }

          .cta-container {
            width: 88%;

            flex-direction: column;

            align-items: stretch;

            gap: 45px;
          }

          .cta-content {
            padding-top: 20px;
          }

          .cta-content h2 {
            font-size: 34px;
          }

          .cta-content h3 {
            font-size: 23px;
            margin-top: 28px;
          }

          .cta-form-card {
            width: 100%;
            min-width: 0;
            max-width: 430px;

            margin: 0 auto;

            border-radius: 28px;
          }

        }


        /* ==========================================
           SMALL MOBILE
        ========================================== */

        @media (max-width: 500px) {

          .cta-container {
            width: 88%;
          }

          .cta-content h2 {
            font-size: 29px;
            line-height: 1.18;
          }

          .cta-content h3 {
            font-size: 20px;
            line-height: 1.3;
          }

          .cta-points p {
            font-size: 14px;
            line-height: 1.45;
          }

          .cta-form-card {
            padding: 23px 20px 35px;
            border-radius: 25px;
          }

          .cta-form-card h2 {
            font-size: 22px;
          }

          .form-note {
            font-size: 13px;
          }

        }

      `}</style>
    </section>
  );
}

export default ServicesCTA;