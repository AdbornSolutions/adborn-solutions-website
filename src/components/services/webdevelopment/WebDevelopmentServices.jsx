

function WebDevelopmentServices() {
  const services = [
    {
      title: "Website",
      description:
        "A thoughtfully crafted website serves as a potent marketing and communication asset, fostering trust and driving lead generation.",
      icon: "website",
    },
    {
      title: "Ecommerce",
      description:
        "With eCommerce solutions, businesses can run round-the-clock, 24/7, and connect with customers across all time zones.",
      icon: "ecommerce",
    },
    {
      title: "Web Applications",
      description:
        "Web applications can connect with a worldwide audience. They are interactive and captivating, effortlessly retaining users' attention.",
      icon: "applications",
    },
    {
      title: "Content Management Systems",
      description:
        "A tailored CMS crafted to meet your business's unique requirements will streamline internal workflows, saving both time and money.",
      icon: "cms",
    },
  ];

  const renderIcon = (icon) => {
    const props = {
      viewBox: "0 0 64 64",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };

    switch (icon) {
      case "website":
        return (
          <svg {...props}>
            <circle cx="32" cy="32" r="24" />
            <path d="M8 32h48M32 8c8 8 12 16 12 24S40 48 32 56M32 8c-8 8-12 16-12 24s4 16 12 24" />
            <path d="M13 19h38M13 45h38" />
          </svg>
        );

      case "ecommerce":
        return (
          <svg {...props}>
            <rect x="7" y="10" width="48" height="38" rx="2" />
            <path d="M7 18h48M14 14h2M20 14h2" />
            <path d="M16 40V31M25 40V27M34 40V23M43 40V19" />
            <path d="M14 44h36" />
            <path d="M34 13h8M38 10l4 3-4 3" />
          </svg>
        );

      case "applications":
        return (
          <svg {...props}>
            <rect x="9" y="8" width="46" height="48" rx="5" />
            <path d="M9 19h46" />
            <circle cx="16" cy="14" r="1" />
            <circle cx="22" cy="14" r="1" />
            <circle cx="28" cy="14" r="1" />
            <rect x="17" y="27" width="8" height="8" rx="1" />
            <rect x="29" y="27" width="8" height="8" rx="1" />
            <rect x="41" y="27" width="7" height="8" rx="1" />
            <rect x="17" y="40" width="8" height="8" rx="1" />
            <rect x="29" y="40" width="8" height="8" rx="1" />
            <rect x="41" y="40" width="7" height="8" rx="1" />
          </svg>
        );

      case "cms":
        return (
          <svg {...props}>
            <rect x="8" y="7" width="45" height="38" rx="2" />
            <path d="M8 16h45M14 11h2M20 11h2M26 11h2" />
            <path d="M15 23h30M15 29h30M15 35h20" />
            <circle cx="44" cy="47" r="10" />
            <path d="M44 41v12M38 47h12M40 43l8 8M48 43l-8 8" />
            <path d="M38 56l-2 5 8-3 8 3-2-5" />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <section className="webdev-services-section">
        <div className="webdev-services-container">

          {/* HEADER */}
          <div className="webdev-services-header">
            <div className="webdev-services-title">
              <h2>
                Elevate Your Business Success
                <br />
                with <span>Cutting-Edge Web</span>
                <br />
                <span>Development Solutions</span>
              </h2>
            </div>

            <div className="webdev-services-description">
              <p>
                Our seasoned developers excel in delivering a diverse
                array of web development services. Here's what we provide.
              </p>
            </div>
          </div>

          {/* SERVICE CARDS */}
          <div className="webdev-services-cards">
            {services.map((service, index) => (
              <div
                className={`webdev-service-card webdev-service-card-${index + 1}`}
                key={service.title}
              >
                <div className="webdev-service-card-top">
                  <h3>{service.title}</h3>

                  <div className="webdev-service-icon">
                    {renderIcon(service.icon)}
                  </div>
                </div>

                <p>{service.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <style>{`
        .webdev-services-section {
          width: 100%;
          min-height: 690px;
          background: #000;
          color: #fff;
          padding: 65px 4.5% 65px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .webdev-services-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
        }

        /* HEADER */
        .webdev-services-header {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: start;
          gap: 50px;
          margin-bottom: 35px;
        }

        .webdev-services-title h2 {
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(34px, 3.2vw, 42px);
          font-weight: 400;
          line-height: 1.25;
          margin: 0;
        }

        .webdev-services-title h2 span {
          color: #7658e9;
        }

        .webdev-services-description {
          padding-top: 4px;
          max-width: 620px;
        }

        .webdev-services-description p {
          color: #888;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.6;
          margin: 0;
        }

        /* CARDS */
        .webdev-services-cards {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          align-items: start;
          gap: 22px;
          width: 100%;
        }

        .webdev-service-card {
          position: relative;
          min-width: 0;
          min-height: 270px;
          padding: 25px 24px;
          box-sizing: border-box;
          background: #000;

          /* WHITE BORDER */
          border: 2px solid #fff;
          border-radius: 6px;

          /* WHITE GLOW */
          box-shadow:
            0 0 5px rgba(255, 255, 255, 0.35),
            inset 0 0 3px rgba(255, 255, 255, 0.15);

          color: #fff;
          transition: box-shadow 0.3s ease;
        }

        .webdev-service-card:hover {
          border-color: #fff;
          box-shadow:
            0 0 12px rgba(255, 255, 255, 0.5),
            0 0 24px rgba(255, 255, 255, 0.15),
            inset 0 0 5px rgba(255, 255, 255, 0.15);
        }

        /* STAGGERED POSITIONS */
        .webdev-service-card-1 {
          margin-top: 150px;
        }

        .webdev-service-card-2 {
          margin-top: 100px;
        }

        .webdev-service-card-3 {
          margin-top: 50px;
        }

        .webdev-service-card-4 {
          margin-top: 0;
        }

        /* CARD CONTENT */
        .webdev-service-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 12px;
        }

        .webdev-service-card h3 {
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          font-weight: 400;
          line-height: 1.3;
          margin: 0;
          flex: 1;
        }

        .webdev-service-icon {
          flex: 0 0 58px;
          width: 58px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .webdev-service-icon svg {
          width: 100%;
          height: 100%;
        }

        .webdev-service-card > p {
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.9;
          margin: 0;
        }

        /* TABLET */
        @media (max-width: 1050px) {
          .webdev-services-header {
            gap: 30px;
          }

          .webdev-services-cards {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 22px;
          }

          .webdev-service-card-1,
          .webdev-service-card-2,
          .webdev-service-card-3,
          .webdev-service-card-4 {
            margin-top: 0;
          }

          .webdev-service-card:nth-child(even) {
            margin-top: 35px;
          }

          .webdev-services-section {
            min-height: auto;
            padding-bottom: 65px;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .webdev-services-section {
            padding: 50px 6% 55px;
          }

          .webdev-services-header {
            grid-template-columns: 1fr;
            gap: 20px;
            margin-bottom: 35px;
          }

          .webdev-services-title h2 {
            font-size: 31px;
          }

          .webdev-services-title h2 br {
            display: none;
          }

          .webdev-services-description p {
            font-size: 14px;
          }

          .webdev-services-cards {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .webdev-service-card,
          .webdev-service-card:nth-child(even) {
            margin-top: 0;
            min-height: 220px;
            padding: 23px 20px;
          }

          .webdev-service-card h3 {
            font-size: 22px;
          }

          .webdev-service-card > p {
            font-size: 14px;
            line-height: 1.7;
          }
        }
      `}</style>
    </>
  );
}

export default WebDevelopmentServices;
