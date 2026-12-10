// import { BookOpen, Globe2 } from "lucide-react";

// function CareerApplication() {
//   return (
//     <section className="career-application">
//       {/* ================= BENEFITS ================= */}
//       <div className="career-benefits">
//         <div className="career-benefit">
//           <div className="benefit-icon red-icon">
//             <BookOpen size={38} strokeWidth={1.5} />
//           </div>
//           <h3>Learning Opportunities</h3>
//         </div>

//         <div className="career-benefit">
//           <div className="benefit-icon purple-icon">
//             <Globe2 size={38} strokeWidth={1.5} />
//           </div>
//           <h3>Flexible Work Environment</h3>
//         </div>

//         <div className="career-benefit">
//           <div className="benefit-icon red-icon">
//             <BookOpen size={38} strokeWidth={1.5} />
//           </div>
//           <h3>Referral Program</h3>
//         </div>
//       </div>

//       {/* ================= INTRO ================= */}
//       <div className="career-application-intro">
//         <h2>
//           Join Adborn Solution and be a part
//           <br />
//           of a great company
//         </h2>

//         <p>
//           We would happily <span>discuss the details on a video call.</span>
//           <br />
//           Apply for a position below to get started.
//         </p>
//       </div>

//       {/* ================= FORM ================= */}
//       <div className="career-form-wrapper">
//         <div className="career-form-card">

//           {/* Logo */}
//           <div className="career-form-logo">
//             <div className="logo-circle">A</div>

//             <div className="logo-text">
//               <strong>Adborn</strong>
//               <small>Solutions</small>
//             </div>
//           </div>

//           {/* Description */}
//           <div className="career-form-description">
//             <p>
//               Passionate about all things marketing?
//               <br />
//               Have ambitious ideas and are aspiring for a creative approach?
//               <br />
//               Dreaming of making a contribution to world-famous Web3 companies?
//               <br />
//               Join MindPromo and be a part of a great company – contribute your
//               experience to a new world of blockchain and design!
//             </p>
//           </div>

//           <form className="career-form">

//             {/* Desired Position */}
//             <div className="career-field">
//               <label>
//                 Choose your desired position<span>*</span>
//               </label>

//               <select defaultValue="">
//                 <option value="" disabled></option>
//                 <option>Digital Marketing Strategist</option>
//                 <option>Sales Manager</option>
//                 <option>Account Manager</option>
//                 <option>SMM Manager</option>
//                 <option>Graphic Designer</option>
//                 <option>Head of Public Relations</option>
//                 <option>Content Writer</option>
//               </select>
//             </div>

//             {/* First Name */}
//             <div className="career-field">
//               <label>
//                 First name<span>*</span>
//               </label>
//               <input type="text" />
//             </div>

//             {/* Last Name */}
//             <div className="career-field">
//               <label>
//                 Last name<span>*</span>
//               </label>
//               <input type="text" />
//             </div>

//             {/* Phone */}
//             <div className="career-field">
//               <label>
//                 Phone number<span>*</span>
//               </label>
//               <input type="tel" />
//             </div>

//             {/* Email */}
//             <div className="career-field">
//               <label>
//                 Email<span>*</span>
//               </label>
//               <input type="email" />
//             </div>

//             {/* Resume */}
//             <div className="career-field">
//               <label>
//                 Link your resume here<span>*</span>
//               </label>
//               <input type="url" />
//             </div>

//             {/* Portfolio */}
//             <div className="career-field">
//               <label>Link your portfolio here</label>
//               <input type="url" />
//             </div>

//             {/* Skills Test */}
//             <div className="career-radio-field">
//               <label>
//                 Are you willing to undertake a skills proficiency test?<span>*</span>
//               </label>

//               <div className="radio-options">
//                 <label>
//                   <input type="radio" name="skillsTest" value="yes" />
//                   <span>Yes</span>
//                 </label>

//                 <label>
//                   <input type="radio" name="skillsTest" value="no" />
//                   <span>No</span>
//                 </label>
//               </div>
//             </div>

//             {/* Salary */}
//             <div className="career-field">
//               <label>
//                 What are your salary expectations?<span>*</span>
//               </label>
//               <input type="text" />
//             </div>

//             {/* Joining */}
//             <div className="career-field">
//               <label>
//                 How soon can you start working in Adborn Solutions?<span>*</span>
//               </label>
//               <input type="text" />
//             </div>

//             {/* Submit */}
//             <div className="career-submit-wrapper">
//               <button type="submit">Submit</button>
//             </div>

//           </form>
//         </div>
//       </div>

//       <style>{`
//         /* MAIN SECTION */

//         .career-application {
//           width: 100%;
//           background: #000;
//           color: #fff;
//           padding: 0 0 35px;
//           box-sizing: border-box;
//           overflow: hidden;
//         }

//         /* BENEFITS */

//         .career-benefits {
//           width: 100%;
//           max-width: 1280px;
//           margin: 0 auto;
//           padding: 0 55px;
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           box-sizing: border-box;
//         }

//         .career-benefit {
//           min-height: 400px;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: flex-start;
//           padding-top: 145px;
//           box-sizing: border-box;
//           border-right: 1px solid #fff;
//         }

//         .career-benefit:first-child {
//           border-left: none;
//         }

//         .career-benefit:last-child {
//           border-right: none;
//         }

//         .benefit-icon {
//           width: 96px;
//           height: 96px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: #fff;
//           margin-bottom: 20px;
//           box-sizing: border-box;
//         }

//         .red-icon {
//           border: 2px solid #d9434d;
//         }

//         .purple-icon {
//           border: 2px solid #7257e8;
//         }

//         .career-benefit h3 {
//           margin: 0;
//           color: #fff;
//           font-family: Georgia, "Times New Roman", serif;
//           font-size: 28px;
//           line-height: 1.2;
//           font-weight: 400;
//           text-align: center;
//         }

//         /* INTRO */

//         .career-application-intro {
//           width: 100%;
//           text-align: center;
//           padding: 45px 20px 70px;
//           box-sizing: border-box;
//         }

//         .career-application-intro h2 {
//           margin: 0 0 15px;
//           color: #fff;
//           font-family: Georgia, "Times New Roman", serif;
//           font-size: 27px;
//           line-height: 1.25;
//           font-weight: 400;
//         }

//         .career-application-intro p {
//           margin: 0;
//           color: #777;
//           font-family: Arial, Helvetica, sans-serif;
//           font-size: 14px;
//           line-height: 1.55;
//           font-weight: 400;
//         }

//         .career-application-intro p span {
//           color: #fff;
//         }

//         /* FORM WRAPPER - WIDTH REDUCED */

//         .career-form-wrapper {
//           width: 100%;
//           max-width: 1000px;
//           margin: 0 auto;
//           padding: 0 20px;
//           box-sizing: border-box;
//         }

//         /* WHITE FORM CARD */

//         .career-form-card {
//           width: 100%;
//           background: #fff;
//           color: #000;
//           border-radius: 8px;
//           padding: 28px 42px 30px;
//           box-sizing: border-box;
//         }

//         /* LOGO */

//         .career-form-logo {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 5px;
//           margin-bottom: 24px;
//         }

//         .logo-circle {
//           width: 31px;
//           height: 31px;
//           border: 3px solid #0786bd;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: #0786bd;
//           font-family: Arial, Helvetica, sans-serif;
//           font-size: 17px;
//           font-weight: 700;
//         }

//         .logo-text {
//           display: flex;
//           flex-direction: column;
//           line-height: 0.85;
//         }

//         .logo-text strong {
//           color: #07547e;
//           font-family: Arial, Helvetica, sans-serif;
//           font-size: 27px;
//           line-height: 0.9;
//           font-weight: 700;
//         }

//         .logo-text small {
//           color: #0786bd;
//           font-family: Georgia, "Times New Roman", serif;
//           font-size: 7px;
//           text-align: right;
//           font-style: italic;
//         }

//         /* DESCRIPTION */

//         .career-form-description {
//           width: 100%;
//           margin-bottom: 22px;
//         }

//         .career-form-description p {
//           margin: 0;
//           color: #111;
//           font-family: Arial, Helvetica, sans-serif;
//           font-size: 15px;
//           line-height: 1.5;
//         }

//         /* FORM */

//         .career-form {
//           width: 100%;
//         }

//         .career-field {
//           width: 100%;
//           margin-bottom: 16px;
//         }

//         .career-field label,
//         .career-radio-field > label {
//           display: block;
//           margin-bottom: 8px;
//           color: #111;
//           font-family: Arial, Helvetica, sans-serif;
//           font-size: 14px;
//           line-height: 1.3;
//           font-weight: 400;
//         }

//         .career-field label span,
//         .career-radio-field > label span {
//           color: #000;
//         }

//         .career-field input,
//         .career-field select {
//           width: 100%;
//           height: 40px;
//           padding: 7px 10px;
//           border: 1px solid #c8c8c8;
//           border-radius: 4px;
//           outline: none;
//           background: #fff;
//           color: #111;
//           font-family: Arial, Helvetica, sans-serif;
//           font-size: 15px;
//           box-sizing: border-box;
//         }

//         .career-field input:focus,
//         .career-field select:focus {
//           border-color: #7541ee;
//         }

//         .career-field select {
//           cursor: pointer;
//         }

//         /* RADIO */

//         .career-radio-field {
//           width: 100%;
//           margin: 5px 0 18px;
//         }

//         .radio-options {
//           display: flex;
//           align-items: center;
//           gap: 18px;
//         }

//         .radio-options label {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           color: #111;
//           font-family: Arial, Helvetica, sans-serif;
//           font-size: 14px;
//           cursor: pointer;
//         }

//         .radio-options input {
//           margin: 0;
//           width: 14px;
//           height: 14px;
//         }

//         /* SUBMIT */

//         .career-submit-wrapper {
//           display: flex;
//           justify-content: center;
//           padding-top: 5px;
//         }

//         .career-submit-wrapper button {
//           width: 160px;
//           height: 42px;
//           border: none;
//           border-radius: 5px;
//           background: #6239ee;
//           color: #fff;
//           font-family: Arial, Helvetica, sans-serif;
//           font-size: 14px;
//           font-weight: 600;
//           cursor: pointer;
//           transition:
//             transform 0.2s ease,
//             background 0.2s ease;
//         }

//         .career-submit-wrapper button:hover {
//           background: #5430d6;
//           transform: translateY(-1px);
//         }

//         /* TABLET */

//         @media (max-width: 900px) {
//           .career-benefits {
//             padding: 0 30px;
//           }

//           .career-benefit {
//             min-height: 350px;
//             padding-top: 115px;
//           }

//           .career-benefit h3 {
//             font-size: 23px;
//           }

//           .career-form-wrapper {
//             max-width: 95%;
//           }
//         }

//         /* MOBILE */

//         @media (max-width: 650px) {
//           .career-benefits {
//             grid-template-columns: 1fr;
//             padding: 0 20px;
//           }

//           .career-benefit {
//             min-height: 240px;
//             padding-top: 70px;
//             border-right: none;
//             border-bottom: 1px solid #fff;
//           }

//           .career-benefit:last-child {
//             border-bottom: none;
//           }

//           .benefit-icon {
//             width: 82px;
//             height: 82px;
//           }

//           .career-benefit h3 {
//             font-size: 22px;
//           }

//           .career-application-intro {
//             padding: 45px 20px 50px;
//           }

//           .career-application-intro h2 {
//             font-size: 23px;
//           }

//           .career-application-intro p {
//             font-size: 13px;
//           }

//           .career-form-wrapper {
//             max-width: 100%;
//             padding: 0 15px;
//           }

//           .career-form-card {
//             padding: 22px 20px 25px;
//           }

//           .career-form-description p {
//             font-size: 13px;
//           }

//           .career-field label,
//           .career-radio-field > label {
//             font-size: 13px;
//           }

//           .career-field input,
//           .career-field select {
//             height: 40px;
//             font-size: 14px;
//           }

//           .radio-options label {
//             font-size: 13px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

// export default CareerApplication;

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { BookOpen, Globe2 } from "lucide-react";

function CareerApplication() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);
    setStatus("");

    const formData = new FormData(form);
    const firstName = formData.get("first_name")?.toString().trim() || "";
    const lastName = formData.get("last_name")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";

    const templateParams = {
      form_type: "Career Application",
      from_name: `${firstName} ${lastName}`.trim(),
      from_email: email,
      reply_to: email,
      phone: formData.get("phone") || "",
      position: formData.get("position") || "",
      resume_link: formData.get("resume_link") || "",
      portfolio_link: formData.get("portfolio_link") || "Not provided",
      skills_test: formData.get("skills_test") || "",
      salary_expectations: formData.get("salary_expectations") || "",
      joining_time: formData.get("joining_time") || "",
      message: "New career application received from the AdBorn Solutions website.",
    };

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_CAREER_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS configuration is missing. Please check your .env file.");
      }

      await emailjs.send(serviceId, templateId, templateParams, { publicKey });
      setStatus("Your application has been submitted successfully!");
      form.reset();
    } catch (error) {
      console.error("Career application EmailJS error:", error);
      setStatus(error?.text || error?.message || "Your application could not be submitted. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="career-application">
      {/* ================= BENEFITS ================= */}
      <div className="career-benefits">
        <div className="career-benefit">
          <div className="benefit-icon red-icon">
            <BookOpen size={38} strokeWidth={1.5} />
          </div>
          <h3>Learning Opportunities</h3>
        </div>

        <div className="career-benefit">
          <div className="benefit-icon purple-icon">
            <Globe2 size={38} strokeWidth={1.5} />
          </div>
          <h3>Flexible Work Environment</h3>
        </div>

        <div className="career-benefit">
          <div className="benefit-icon red-icon">
            <BookOpen size={38} strokeWidth={1.5} />
          </div>
          <h3>Referral Program</h3>
        </div>
      </div>

      {/* ================= INTRO ================= */}
      <div className="career-application-intro">
        <h2>
          Join Adborn Solution and be a part
          <br />
          of a great company
        </h2>

        <p>
          We would happily <span>discuss the details on a video call.</span>
          <br />
          Apply for a position below to get started.
        </p>
      </div>

      {/* ================= FORM ================= */}
      <div className="career-form-wrapper">
        <div className="career-form-card">

          {/* Logo */}
          <div className="career-form-logo">
            <div className="logo-circle">A</div>

            <div className="logo-text">
              <strong>Adborn</strong>
              <small>Solutions</small>
            </div>
          </div>

          {/* Description */}
          <div className="career-form-description">
            <p>
              Passionate about all things marketing?
              <br />
              Have ambitious ideas and are aspiring for a creative approach?
              <br />
              Dreaming of making a contribution to world-famous Web3 companies?
              <br />
              Join MindPromo and be a part of a great company – contribute your
              experience to a new world of blockchain and design!
            </p>
          </div>

          <form className="career-form" onSubmit={handleSubmit}>

            {/* Desired Position */}
            <div className="career-field">
              <label>
                Choose your desired position<span>*</span>
              </label>

              <select name="position" defaultValue="" required>
                <option value="" disabled></option>
                <option>Digital Marketing Strategist</option>
                <option>Sales Manager</option>
                <option>Account Manager</option>
                <option>SMM Manager</option>
                <option>Graphic Designer</option>
                <option>Head of Public Relations</option>
                <option>Content Writer</option>
              </select>
            </div>

            {/* First Name */}
            <div className="career-field">
              <label>
                First name<span>*</span>
              </label>
              <input type="text" name="first_name" autoComplete="given-name" required />
            </div>

            {/* Last Name */}
            <div className="career-field">
              <label>
                Last name<span>*</span>
              </label>
              <input type="text" name="last_name" autoComplete="family-name" required />
            </div>

            {/* Phone */}
            <div className="career-field">
              <label>
                Phone number<span>*</span>
              </label>
              <input type="tel" name="phone" autoComplete="tel" required />
            </div>

            {/* Email */}
            <div className="career-field">
              <label>
                Email<span>*</span>
              </label>
              <input type="email" name="email" autoComplete="email" required />
            </div>

            {/* Resume */}
            <div className="career-field">
              <label>
                Link your resume here<span>*</span>
              </label>
              <input type="url" name="resume_link" placeholder="https://" required />
            </div>

            {/* Portfolio */}
            <div className="career-field">
              <label>Link your portfolio here</label>
              <input type="url" name="portfolio_link" placeholder="https://" />
            </div>

            {/* Skills Test */}
            <div className="career-radio-field">
              <label>
                Are you willing to undertake a skills proficiency test?<span>*</span>
              </label>

              <div className="radio-options">
                <label>
                  <input type="radio" name="skills_test" value="Yes" required />
                  <span>Yes</span>
                </label>

                <label>
                  <input type="radio" name="skills_test" value="No" />
                  <span>No</span>
                </label>
              </div>
            </div>

            {/* Salary */}
            <div className="career-field">
              <label>
                What are your salary expectations?<span>*</span>
              </label>
              <input type="text" name="salary_expectations" required />
            </div>

            {/* Joining */}
            <div className="career-field">
              <label>
                How soon can you start working in Adborn Solutions?<span>*</span>
              </label>
              <input type="text" name="joining_time" required />
            </div>

            {/* Submit */}
            <div className="career-submit-wrapper">
              <button type="submit" disabled={loading}>{loading ? "Submitting..." : "Submit"}</button>
            </div>
            {status && (
              <p role="status" aria-live="polite" style={{ color: "#222", textAlign: "center", marginTop: "14px", fontSize: "14px" }}>
                {status}
              </p>
            )}

          </form>
        </div>
      </div>

      <style>{`
        /* MAIN SECTION */

        .career-application {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 0 0 35px;
          box-sizing: border-box;
          overflow: hidden;
        }

        /* BENEFITS */

        .career-benefits {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 55px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          box-sizing: border-box;
        }

        .career-benefit {
          min-height: 400px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding-top: 145px;
          box-sizing: border-box;
          border-right: 1px solid #fff;
        }

        .career-benefit:first-child {
          border-left: none;
        }

        .career-benefit:last-child {
          border-right: none;
        }

        .benefit-icon {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          margin-bottom: 20px;
          box-sizing: border-box;
        }

        .red-icon {
          border: 2px solid #d9434d;
        }

        .purple-icon {
          border: 2px solid #7257e8;
        }

        .career-benefit h3 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 28px;
          line-height: 1.2;
          font-weight: 400;
          text-align: center;
        }

        /* INTRO */

        .career-application-intro {
          width: 100%;
          text-align: center;
          padding: 45px 20px 70px;
          box-sizing: border-box;
        }

        .career-application-intro h2 {
          margin: 0 0 15px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 27px;
          line-height: 1.25;
          font-weight: 400;
        }

        .career-application-intro p {
          margin: 0;
          color: #777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 400;
        }

        .career-application-intro p span {
          color: #fff;
        }

        /* FORM WRAPPER - WIDTH REDUCED */

        .career-form-wrapper {
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        /* WHITE FORM CARD */

        .career-form-card {
          width: 100%;
          background: #fff;
          color: #000;
          border-radius: 8px;
          padding: 28px 42px 30px;
          box-sizing: border-box;
        }

        /* LOGO */

        .career-form-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          margin-bottom: 24px;
        }

        .logo-circle {
          width: 31px;
          height: 31px;
          border: 3px solid #0786bd;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0786bd;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          font-weight: 700;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 0.85;
        }

        .logo-text strong {
          color: #07547e;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 27px;
          line-height: 0.9;
          font-weight: 700;
        }

        .logo-text small {
          color: #0786bd;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 7px;
          text-align: right;
          font-style: italic;
        }

        /* DESCRIPTION */

        .career-form-description {
          width: 100%;
          margin-bottom: 22px;
        }

        .career-form-description p {
          margin: 0;
          color: #111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.5;
        }

        /* FORM */

        .career-form {
          width: 100%;
        }

        .career-field {
          width: 100%;
          margin-bottom: 16px;
        }

        .career-field label,
        .career-radio-field > label {
          display: block;
          margin-bottom: 8px;
          color: #111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1.3;
          font-weight: 400;
        }

        .career-field label span,
        .career-radio-field > label span {
          color: #000;
        }

        .career-field input,
        .career-field select {
          width: 100%;
          height: 40px;
          padding: 7px 10px;
          border: 1px solid #c8c8c8;
          border-radius: 4px;
          outline: none;
          background: #fff;
          color: #111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          box-sizing: border-box;
        }

        .career-field input:focus,
        .career-field select:focus {
          border-color: #7541ee;
        }

        .career-field select {
          cursor: pointer;
        }

        /* RADIO */

        .career-radio-field {
          width: 100%;
          margin: 5px 0 18px;
        }

        .radio-options {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .radio-options label {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          cursor: pointer;
        }

        .radio-options input {
          margin: 0;
          width: 14px;
          height: 14px;
        }

        /* SUBMIT */

        .career-submit-wrapper {
          display: flex;
          justify-content: center;
          padding-top: 5px;
        }

        .career-submit-wrapper button {
          width: 160px;
          height: 42px;
          border: none;
          border-radius: 5px;
          background: #6239ee;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition:
            transform 0.2s ease,
            background 0.2s ease;
        }

        .career-submit-wrapper button:hover {
          background: #5430d6;
          transform: translateY(-1px);
        }

        /* TABLET */

        @media (max-width: 900px) {
          .career-benefits {
            padding: 0 30px;
          }

          .career-benefit {
            min-height: 350px;
            padding-top: 115px;
          }

          .career-benefit h3 {
            font-size: 23px;
          }

          .career-form-wrapper {
            max-width: 95%;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .career-benefits {
            grid-template-columns: 1fr;
            padding: 0 20px;
          }

          .career-benefit {
            min-height: 240px;
            padding-top: 70px;
            border-right: none;
            border-bottom: 1px solid #fff;
          }

          .career-benefit:last-child {
            border-bottom: none;
          }

          .benefit-icon {
            width: 82px;
            height: 82px;
          }

          .career-benefit h3 {
            font-size: 22px;
          }

          .career-application-intro {
            padding: 45px 20px 50px;
          }

          .career-application-intro h2 {
            font-size: 23px;
          }

          .career-application-intro p {
            font-size: 13px;
          }

          .career-form-wrapper {
            max-width: 100%;
            padding: 0 15px;
          }

          .career-form-card {
            padding: 22px 20px 25px;
          }

          .career-form-description p {
            font-size: 13px;
          }

          .career-field label,
          .career-radio-field > label {
            font-size: 13px;
          }

          .career-field input,
          .career-field select {
            height: 40px;
            font-size: 14px;
          }

          .radio-options label {
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}

export default CareerApplication;