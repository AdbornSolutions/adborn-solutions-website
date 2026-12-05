
function EcommerceSubscriptionBenefitsSection() {
  const benefits = [
    {
      title: "Data-Driven Decisions",
      subtitle: "Insights That Boost Sales",
      description:
        "We use analytics to guide every marketing action and drive measurable growth.",
    },
    {
      title: "Faster Go-to-Market",
      subtitle: "Launch Products with Confidence",
      description:
        "Our team helps you launch new products quickly and efficiently.",
    },
    {
      title: "Consistent Brand Experience",
      subtitle: "Across All Channels",
      description:
        "We keep your brand voice and design consistent across every platform.",
    },
    {
      title: "Cost-Effective Growth",
      subtitle: "One Subscription, Multiple Services.",
      description:
        "Get a full marketing team under one subscription, focused on results.",
    },
  ];

  return (
    <section className="ecommerce-benefits-section">
      <div className="ecommerce-benefits-container">

        {/* Heading */}
        <div className="ecommerce-benefits-heading">
          <h2>
            Why Subscription-Based Digital Marketing Works Better
            <br />
            Than Traditional Agencies?
          </h2>
        </div>

        {/* Benefits */}
        <div className="ecommerce-benefits-grid">
          {benefits.map((item, index) => (
            <article
              className={`ecommerce-benefit-card benefit-card-${index + 1}`}
              key={item.title}
              tabIndex={0}
            >
              <div className="ecommerce-benefit-content">
                <h3>{item.title}</h3>

                <div className="ecommerce-benefit-subtitle">
                  {item.subtitle}
                </div>

                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="ecommerce-benefits-message">
          You don’t need a full-time team, just results. Our subscription
          gives your store a dedicated team focused on growth.
        </div>

      </div>

      <style>{`

        .ecommerce-benefits-section {
          width: 100%;
          padding: 65px 0 85px;
          background: #000;
          color: #fff;
          overflow: hidden;
          box-sizing: border-box;
        }

        .ecommerce-benefits-container {
          width: 100%;
          max-width: 1370px;
          margin: 0 auto;
          padding: 0 32px;
          box-sizing: border-box;
        }

        /* HEADING */

        .ecommerce-benefits-heading {
          text-align: center;
          margin-bottom: 48px;
        }

        .ecommerce-benefits-heading h2 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          line-height: 1.25;
          font-weight: 400;
        }

        /* FOUR COLUMN GRID */

        .ecommerce-benefits-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          align-items: stretch;
        }

        /* INDIVIDUAL COLUMN */

        .ecommerce-benefit-card {
          position: relative;
          min-width: 0;
          height: 495px;
          padding: 0 15px;
          border-left: 1px solid rgba(255, 255, 255, 0.85);
          display: flex;
          align-items: flex-end;
          box-sizing: border-box;
          cursor: pointer;
          outline: none;
        }

        .ecommerce-benefit-card:last-child {
          border-right: 1px solid rgba(255, 255, 255, 0.85);
        }

        /* CONTENT POSITIONING */

        .ecommerce-benefit-content {
          width: 100%;
          padding-bottom: 90px;
        }

        .benefit-card-1 .ecommerce-benefit-content {
          padding-bottom: 90px;
        }

        .benefit-card-2 .ecommerce-benefit-content {
          padding-bottom: 190px;
        }

        .benefit-card-3 .ecommerce-benefit-content {
          padding-bottom: 225px;
        }

        .benefit-card-4 .ecommerce-benefit-content {
          padding-bottom: 270px;
        }

        /* TITLE */

        .ecommerce-benefit-content h3 {
          margin: 0 0 12px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.55;
          font-weight: 700;
        }

        /* PURPLE SUBTITLE */

        .ecommerce-benefit-subtitle {
          color: #9652ef;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.5;
          font-weight: 400;
        }

        /* DESCRIPTION - HOVER REVEAL */

        .ecommerce-benefit-content p {
          max-height: 0;
          margin: 0;
          overflow: hidden;
          opacity: 0;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.6;
          font-weight: 400;
          transition:
            max-height 0.35s ease,
            opacity 0.3s ease,
            margin 0.3s ease;
        }

        .ecommerce-benefit-card:hover
        .ecommerce-benefit-content p,
        .ecommerce-benefit-card:focus-visible
        .ecommerce-benefit-content p {
          max-height: 130px;
          margin-top: 18px;
          opacity: 1;
        }

        /* BOTTOM MESSAGE */

        .ecommerce-benefits-message {
          width: 91%;
          min-height: 128px;
          margin: 60px auto 0;
          padding: 25px 40px;
          border: 2px solid #51318c;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 20px;
          line-height: 1.6;
          font-weight: 400;
          text-align: center;
          box-sizing: border-box;
        }

        /* TABLET */

        @media (max-width: 1000px) {

          .ecommerce-benefits-container {
            padding: 0 25px;
          }

          .ecommerce-benefits-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            row-gap: 35px;
          }

          .ecommerce-benefit-card {
            height: 340px;
          }

          .ecommerce-benefit-content,
          .benefit-card-1 .ecommerce-benefit-content,
          .benefit-card-2 .ecommerce-benefit-content,
          .benefit-card-3 .ecommerce-benefit-content,
          .benefit-card-4 .ecommerce-benefit-content {
            padding-bottom: 65px;
          }

          .ecommerce-benefit-card:nth-child(2) {
            border-right: 1px solid rgba(255, 255, 255, 0.85);
          }

          .ecommerce-benefit-card:nth-child(3) {
            border-left: 1px solid rgba(255, 255, 255, 0.85);
          }

          .ecommerce-benefits-message {
            width: 100%;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {

          .ecommerce-benefits-section {
            padding: 50px 0 60px;
          }

          .ecommerce-benefits-container {
            padding: 0 20px;
          }

          .ecommerce-benefits-heading {
            margin-bottom: 35px;
          }

          .ecommerce-benefits-heading h2 {
            font-size: 25px;
            line-height: 1.35;
          }

          .ecommerce-benefits-heading h2 br {
            display: none;
          }

          .ecommerce-benefits-grid {
            grid-template-columns: 1fr;
            row-gap: 0;
          }

          .ecommerce-benefit-card {
            height: 250px;
            padding: 0 20px;
            border-left: 1px solid rgba(255, 255, 255, 0.85);
            border-right: 1px solid rgba(255, 255, 255, 0.85);
            align-items: flex-end;
          }

          .ecommerce-benefit-card:nth-child(2),
          .ecommerce-benefit-card:nth-child(3) {
            border-right: 1px solid rgba(255, 255, 255, 0.85);
            border-left: 1px solid rgba(255, 255, 255, 0.85);
          }

          .ecommerce-benefit-content,
          .benefit-card-1 .ecommerce-benefit-content,
          .benefit-card-2 .ecommerce-benefit-content,
          .benefit-card-3 .ecommerce-benefit-content,
          .benefit-card-4 .ecommerce-benefit-content {
            padding-bottom: 45px;
          }

          .ecommerce-benefit-content h3 {
            font-size: 21px;
            line-height: 1.4;
          }

          .ecommerce-benefit-subtitle {
            font-size: 15px;
          }

          .ecommerce-benefit-content p {
            font-size: 14px;
          }

          .ecommerce-benefits-message {
            min-height: 120px;
            margin-top: 40px;
            padding: 22px;
            font-size: 16px;
            border-radius: 16px;
          }

        }

      `}</style>
    </section>
  );
}

export default EcommerceSubscriptionBenefitsSection;
 