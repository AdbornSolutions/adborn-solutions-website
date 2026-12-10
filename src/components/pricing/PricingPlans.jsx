// import { useState } from "react";
// function Pricing() {
//   const [showQuotation, setShowQuotation] = useState(false);
//   const [selectedPlan, setSelectedPlan] = useState("");
//   const [hoveredPlan, setHoveredPlan] = useState(null);

//   const openQuotation = (plan) => {
//     setSelectedPlan(plan);
//     setShowQuotation(true);
//   };

//   const plans = [
//     {
//       name: "Get started plan",
//       price: "25,000/-",
//       type: "standard",
//     },
//     {
//       name: "Boost plan",
//       price: "50,000/-",
//       type: "standard",
//     },
//     {
//       name: "All form plan",
//       price: "1,00,000/-",
//       type: "standard",
//     },
//     {
//       name: "Custom Plan",
//       price: "Custom",
//       subtitle: "25,000/- to 1,00,000/-",
//       type: "custom",
//     },
//   ];

//   return (
//     <section className="pricing-section">
//       <div className="pricing-container">

//         {/* Heading */}
//         <h2>
//           Choose the plan that works for you
//           <br />
//           and switch it up whenever you need to
//         </h2>

//         {/* Description */}
//         <p className="pricing-description">
//           Low prices often attract price-sensitive customers, commonly referred
//           to as "cheap" or "difficult" customers, who prioritize cost over
//           quality, are less loyal, and are more likely to complain or demand
//           extra services. This strategy frequently leads to lower profits,
//           higher stress, and a challenging client experience, as low prices can
//           signal low
//         </p>

//         {/* Plans */}
//         <div className="plans-grid">
//           {plans.map((plan, index) => (
//             <div
//               key={plan.name}
//               className={`plan-card ${
//                 hoveredPlan === index ? "active-plan" : ""
//               }`}
//               onMouseEnter={() => setHoveredPlan(index)}
//               onMouseLeave={() => setHoveredPlan(null)}
//             >
//               <p className="plan-name">{plan.name}</p>

//               <h3>{plan.price}</h3>

//               {plan.subtitle ? (
//                 <p className="plan-subtitle">{plan.subtitle}</p>
//               ) : (
//                 <p className="month">/month</p>
//               )}

//               <button
//                 onClick={() =>
//                   openQuotation(`${plan.name} - ₹${plan.price}`)
//                 }
//               >
//                 Get Quotation
//               </button>
//             </div>
//           ))}
//         </div>

//         {/* All Plans Include */}
//         <div className="included-box">

//           <h3>All plans include:</h3>

//           <div className="included-column">
//             <p>✓ Access to entire team</p>
//             <p>✓ Customize work plan</p>
//             <p>✓ Real-time management</p>
//           </div>

//           <div className="included-column">
//             <p>✓ Dedicated marketing strategist</p>
//             <p>✓ Detailed monthly reports</p>
//             <p>✓ 24/5 timezone coverage</p>
//           </div>

//           <div className="included-column">
//             <p>✓ Access to all services</p>
//             <p>✓ Dedicated project manager</p>
//             <p>✓ Weekly calls</p>
//           </div>

//         </div>
//       </div>

//       {/* Quotation Modal */}
//       {showQuotation && (
//         <div
//           className="quotation-overlay"
//           onClick={() => setShowQuotation(false)}
//         >
//           <div
//             className="quotation-modal"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               className="close-btn"
//               onClick={() => setShowQuotation(false)}
//             >
//               ×
//             </button>

//             <h2>Get Quotation</h2>

//             <label>Plan Selected</label>
//             <input value={selectedPlan} readOnly />

//             <label>Full Name *</label>
//             <input type="text" />

//             <label>Email *</label>
//             <input type="email" />

//             <label>Contact Number *</label>
//             <input type="tel" />

//             <label>Company Name (Optional)</label>
//             <input type="text" />

//             <button className="quotation-submit">
//               Get Quotation
//             </button>
//           </div>
//         </div>
//       )}

//       <style>{`
//         .pricing-section {
//           width: 100%;
//           background: #000;
//           color: #fff;
//           padding: 80px 0 100px;
//           font-family: Arial, Helvetica, sans-serif;
//         }

//         .pricing-container {
//           width: 82%;
//           max-width: 1200px;
//           margin: 0 auto;
//         }

//         /* =========================
//            HEADING
//         ========================= */

//         .pricing-section h2 {
//           text-align: center;
//           font-family: Georgia, "Times New Roman", serif;
//           font-size: 38px;
//           line-height: 1.45;
//           margin: 0 auto 20px;
//           color: #fff;
//           font-weight: 700;
//         }

//         .pricing-description {
//           max-width: 650px;
//           margin: 0 auto 45px;
//           text-align: center;
//           color: #999;
//           font-size: 14px;
//           line-height: 1.55;
//         }

//         /* =========================
//            PLANS
//         ========================= */

//         .plans-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//           margin-bottom: 45px;
//         }

//         .plan-card {
//           min-height: 200px;

//           background: #171717;

//           border: 1px solid #333;
//           border-radius: 18px;

//           padding: 25px 20px;

//           text-align: center;

//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: flex-start;

//           /* Smooth purple hover */
//           transition:
//             background 0.35s ease,
//             border-color 0.35s ease,
//             transform 0.35s ease,
//             box-shadow 0.35s ease;
//         }

//         /* =========================
//            HOVER PURPLE CARD
//         ========================= */

//         .plan-card.active-plan {
//           background: linear-gradient(
//             135deg,
//             #6b14df 0%,
//             #a83eea 45%,
//             #d46cf5 100%
//           );

//           border-color: transparent;

//           box-shadow: 0 10px 35px rgba(150, 70, 255, 0.25);
//         }

//         .plan-name {
//           margin: 0 0 12px;
//           color: #aaa;
//           font-size: 14px;
//           transition: color 0.35s ease;
//         }

//         .active-plan .plan-name {
//           color: #ddd;
//         }

//         .plan-card h3 {
//           margin: 0;

//           font-family: Georgia, "Times New Roman", serif;
//           font-size: 30px;

//           color: #fff;

//           font-weight: 700;
//         }

//         .month,
//         .plan-subtitle {
//           margin: 8px 0 0;
//           color: #fff;
//           font-size: 16px;
//         }

//         /* =========================
//            GET QUOTATION BUTTON
//         ========================= */

//         .plan-card button {
//           margin-top: auto;

//           border: none;
//           border-radius: 30px;

//           background: linear-gradient(
//             90deg,
//             #665cff,
//             #a965f5
//           );

//           color: #fff;

//           padding: 12px 28px;

//           font-size: 14px;
//           font-weight: 600;

//           cursor: pointer;

//           transition:
//             transform 0.25s ease,
//             opacity 0.25s ease;
//         }

//         .plan-card button:hover {
//           transform: translateY(-2px);
//         }

//         .plan-card:not(.active-plan) button {
//           margin-top: 20px;
//         }

//         /* =========================
//            INCLUDED BOX
//         ========================= */

//         .included-box {
//           background: #181818;
//           border-radius: 15px;

//           padding: 35px 70px;

//           display: grid;

//           grid-template-columns:
//             1.2fr
//             1fr
//             1fr
//             1fr;

//           gap: 25px;
//         }

//         .included-box h3 {
//           margin: 0;

//           font-family: Georgia, "Times New Roman", serif;

//           font-size: 20px;

//           color: #fff;
//         }

//         .included-column p {
//           margin: 0 0 14px;

//           color: #fff;

//           font-size: 13px;
//         }

//         /* =========================
//            QUOTATION OVERLAY
//         ========================= */

//         .quotation-overlay {
//           position: fixed;
//           inset: 0;

//           background: rgba(0, 0, 0, 0.75);

//           backdrop-filter: blur(8px);

//           display: flex;
//           align-items: center;
//           justify-content: center;

//           z-index: 9999;
//         }

//         /* =========================
//            QUOTATION MODAL
//         ========================= */

//         .quotation-modal {
//           position: relative;

//           width: 450px;

//           background: #191919;

//           border: 1px solid #333;

//           border-radius: 20px;

//           padding: 35px;
//         }

//         .quotation-modal h2 {
//           text-align: left;

//           margin-bottom: 25px;

//           font-family: Georgia, "Times New Roman", serif;
//         }

//         .quotation-modal label {
//           display: block;

//           color: #aaa;

//           font-size: 13px;

//           margin: 15px 0 7px;
//         }

//         .quotation-modal input {
//           width: 100%;
//           height: 43px;

//           background: #000;

//           border: 1px solid #444;

//           border-radius: 9px;

//           color: #fff;

//           padding: 0 13px;

//           outline: none;
//         }

//         .quotation-submit {
//           width: 100%;

//           margin-top: 22px;

//           height: 48px;

//           border: none;

//           border-radius: 9px;

//           background: linear-gradient(
//             90deg,
//             #665cff,
//             #a965f5
//           );

//           color: #fff;

//           font-weight: 600;

//           cursor: pointer;
//         }

//         .close-btn {
//           position: absolute;

//           top: 15px;
//           right: 20px;

//           border: none;

//           background: transparent;

//           color: #aaa;

//           font-size: 28px;

//           cursor: pointer;
//         }

//         /* =========================
//            TABLET
//         ========================= */

//         @media (max-width: 900px) {
//           .plans-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .included-box {
//             grid-template-columns: repeat(2, 1fr);
//             padding: 30px;
//           }
//         }

//         /* =========================
//            MOBILE
//         ========================= */

//         @media (max-width: 600px) {
//           .pricing-container {
//             width: 90%;
//           }

//           .pricing-section h2 {
//             font-size: 28px;
//           }

//           .plans-grid {
//             grid-template-columns: 1fr;
//           }

//           .included-box {
//             grid-template-columns: 1fr;
//             padding: 25px;
//           }

//           .quotation-modal {
//             width: 90%;
//             padding: 25px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

// export default Pricing;


import { useState } from "react";
import emailjs from "@emailjs/browser";

function Pricing() {
  const [showQuotation, setShowQuotation] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [hoveredPlan, setHoveredPlan] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  const openQuotation = (plan) => {
    setSelectedPlan(plan);
    setFormStatus("");
    setShowQuotation(true);
  };

  const handleQuotationSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const form = e.currentTarget;
    setIsSending(true);
    setFormStatus("");

    const templateParams = {
      form_type: "Get Quotation",
      selected_plan: selectedPlan,
      from_name: form.elements.from_name.value.trim(),
      from_email: form.elements.from_email.value.trim(),
      phone: form.elements.phone.value.trim(),
      company: form.elements.company.value.trim() || "Not provided",
      message: `Quotation request for ${selectedPlan}. Company: ${form.elements.company.value.trim() || "Not provided"}`,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );

      setFormStatus("Quotation request sent successfully!");
      form.reset();
      setTimeout(() => {
        setShowQuotation(false);
        setFormStatus("");
      }, 1800);
    } catch (error) {
      console.error("EmailJS quotation error:", error);
      setFormStatus(error?.text || "Unable to send your request. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const plans = [
    {
      name: "Get started plan",
      price: "25,000/-",
      type: "standard",
    },
    {
      name: "Boost plan",
      price: "50,000/-",
      type: "standard",
    },
    {
      name: "All form plan",
      price: "1,00,000/-",
      type: "standard",
    },
    {
      name: "Custom Plan",
      price: "Custom",
      subtitle: "25,000/- to 1,00,000/-",
      type: "custom",
    },
  ];

  return (
    <section className="pricing-section">
      <div className="pricing-container">

        {/* Heading */}
        <h2>
          Choose the plan that works for you
          <br />
          and switch it up whenever you need to
        </h2>

        {/* Description */}
        <p className="pricing-description">
          Low prices often attract price-sensitive customers, commonly referred
          to as "cheap" or "difficult" customers, who prioritize cost over
          quality, are less loyal, and are more likely to complain or demand
          extra services. This strategy frequently leads to lower profits,
          higher stress, and a challenging client experience, as low prices can
          signal low
        </p>

        {/* Plans */}
        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`plan-card ${
                hoveredPlan === index ? "active-plan" : ""
              }`}
              onMouseEnter={() => setHoveredPlan(index)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              <p className="plan-name">{plan.name}</p>

              <h3>{plan.price}</h3>

              {plan.subtitle ? (
                <p className="plan-subtitle">{plan.subtitle}</p>
              ) : (
                <p className="month">/month</p>
              )}

              <button
                onClick={() =>
                  openQuotation(`${plan.name} - ₹${plan.price}`)
                }
              >
                Get Quotation
              </button>
            </div>
          ))}
        </div>

        {/* All Plans Include */}
        <div className="included-box">

          <h3>All plans include:</h3>

          <div className="included-column">
            <p>✓ Access to entire team</p>
            <p>✓ Customize work plan</p>
            <p>✓ Real-time management</p>
          </div>

          <div className="included-column">
            <p>✓ Dedicated marketing strategist</p>
            <p>✓ Detailed monthly reports</p>
            <p>✓ 24/5 timezone coverage</p>
          </div>

          <div className="included-column">
            <p>✓ Access to all services</p>
            <p>✓ Dedicated project manager</p>
            <p>✓ Weekly calls</p>
          </div>

        </div>
      </div>

      {/* Quotation Modal */}
      {showQuotation && (
        <div
          className="quotation-overlay"
          onClick={() => setShowQuotation(false)}
        >
          <div
            className="quotation-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="close-btn"
              onClick={() => setShowQuotation(false)}
              disabled={isSending}
            >
              ×
            </button>

            <h2>Get Quotation</h2>

            <form onSubmit={handleQuotationSubmit}>
              <label>Plan Selected</label>
              <input name="selected_plan_display" value={selectedPlan} readOnly />

              <label>Full Name *</label>
              <input type="text" name="from_name" autoComplete="name" required />

              <label>Email *</label>
              <input type="email" name="from_email" autoComplete="email" required />

              <label>Contact Number *</label>
              <input type="tel" name="phone" autoComplete="tel" required />

              <label>Company Name (Optional)</label>
              <input type="text" name="company" autoComplete="organization" />

              <button className="quotation-submit" type="submit" disabled={isSending}>
                {isSending ? "Sending..." : "Get Quotation"}
              </button>

              {formStatus && (
                <p role="status" aria-live="polite" className={`quotation-status ${formStatus.includes("successfully") ? "success" : "error"}`}>
                  {formStatus}
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      <style>{`
        .pricing-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 80px 0 100px;
          font-family: Arial, Helvetica, sans-serif;
        }

        .pricing-container {
          width: 82%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* =========================
           HEADING
        ========================= */

        .pricing-section h2 {
          text-align: center;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 38px;
          line-height: 1.45;
          margin: 0 auto 20px;
          color: #fff;
          font-weight: 700;
        }

        .pricing-description {
          max-width: 650px;
          margin: 0 auto 45px;
          text-align: center;
          color: #999;
          font-size: 14px;
          line-height: 1.55;
        }

        /* =========================
           PLANS
        ========================= */

        .plans-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 45px;
        }

        .plan-card {
          min-height: 200px;

          background: #171717;

          border: 1px solid #333;
          border-radius: 18px;

          padding: 25px 20px;

          text-align: center;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;

          /* Smooth purple hover */
          transition:
            background 0.35s ease,
            border-color 0.35s ease,
            transform 0.35s ease,
            box-shadow 0.35s ease;
        }

        /* =========================
           HOVER PURPLE CARD
        ========================= */

        .plan-card.active-plan {
          background: linear-gradient(
            135deg,
            #6b14df 0%,
            #a83eea 45%,
            #d46cf5 100%
          );

          border-color: transparent;

          box-shadow: 0 10px 35px rgba(150, 70, 255, 0.25);
        }

        .plan-name {
          margin: 0 0 12px;
          color: #aaa;
          font-size: 14px;
          transition: color 0.35s ease;
        }

        .active-plan .plan-name {
          color: #ddd;
        }

        .plan-card h3 {
          margin: 0;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 30px;

          color: #fff;

          font-weight: 700;
        }

        .month,
        .plan-subtitle {
          margin: 8px 0 0;
          color: #fff;
          font-size: 16px;
        }

        /* =========================
           GET QUOTATION BUTTON
        ========================= */

        .plan-card button {
          margin-top: auto;

          border: none;
          border-radius: 30px;

          background: linear-gradient(
            90deg,
            #665cff,
            #a965f5
          );

          color: #fff;

          padding: 12px 28px;

          font-size: 14px;
          font-weight: 600;

          cursor: pointer;

          transition:
            transform 0.25s ease,
            opacity 0.25s ease;
        }

        .plan-card button:hover {
          transform: translateY(-2px);
        }

        .plan-card:not(.active-plan) button {
          margin-top: 20px;
        }

        /* =========================
           INCLUDED BOX
        ========================= */

        .included-box {
          background: #181818;
          border-radius: 15px;

          padding: 35px 70px;

          display: grid;

          grid-template-columns:
            1.2fr
            1fr
            1fr
            1fr;

          gap: 25px;
        }

        .included-box h3 {
          margin: 0;

          font-family: Georgia, "Times New Roman", serif;

          font-size: 20px;

          color: #fff;
        }

        .included-column p {
          margin: 0 0 14px;

          color: #fff;

          font-size: 13px;
        }

        /* =========================
           QUOTATION OVERLAY
        ========================= */

        .quotation-overlay {
          position: fixed;
          inset: 0;

          background: rgba(0, 0, 0, 0.75);

          backdrop-filter: blur(8px);

          display: flex;
          align-items: center;
          justify-content: center;

          z-index: 9999;
        }

        /* =========================
           QUOTATION MODAL
        ========================= */

        .quotation-modal {
          position: relative;

          width: 450px;

          background: #191919;

          border: 1px solid #333;

          border-radius: 20px;

          padding: 35px;
        }

        .quotation-modal h2 {
          text-align: left;

          margin-bottom: 25px;

          font-family: Georgia, "Times New Roman", serif;
        }

        .quotation-modal label {
          display: block;

          color: #aaa;

          font-size: 13px;

          margin: 15px 0 7px;
        }

        .quotation-modal input {
          width: 100%;
          height: 43px;

          background: #000;

          border: 1px solid #444;

          border-radius: 9px;

          color: #fff;

          padding: 0 13px;

          outline: none;
        }

        .quotation-submit {
          width: 100%;

          margin-top: 22px;

          height: 48px;

          border: none;

          border-radius: 9px;

          background: linear-gradient(
            90deg,
            #665cff,
            #a965f5
          );

          color: #fff;

          font-weight: 600;

          cursor: pointer;
        }

        .quotation-submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .quotation-status {
          margin: 12px 0 0;
          text-align: center;
          font-size: 13px;
          line-height: 1.4;
        }

        .quotation-status.success { color: #16c784; }
        .quotation-status.error { color: #ff7777; }

        .close-btn {
          position: absolute;

          top: 15px;
          right: 20px;

          border: none;

          background: transparent;

          color: #aaa;

          font-size: 28px;

          cursor: pointer;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 900px) {
          .plans-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .included-box {
            grid-template-columns: repeat(2, 1fr);
            padding: 30px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {
          .pricing-container {
            width: 90%;
          }

          .pricing-section h2 {
            font-size: 28px;
          }

          .plans-grid {
            grid-template-columns: 1fr;
          }

          .included-box {
            grid-template-columns: 1fr;
            padding: 25px;
          }

          .quotation-modal {
            width: 90%;
            padding: 25px;
          }
        }
      `}</style>
    </section>
  );
}

export default Pricing;