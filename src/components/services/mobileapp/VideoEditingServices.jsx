

function VideoEditingServices() {
  const services = [
    {
      title: "Promotional Videos",
      description:
        "Eye-catching promotional videos designed to engage your audience, build brand awareness, and drive conversions.",
      icon: (
        <svg viewBox="0 0 48 48">
          <rect x="9" y="5" width="28" height="36" rx="3" />
          <rect x="13" y="10" width="20" height="24" rx="1" />
          <path d="M20 17v10l9-5z" />
          <path d="M5 13v30h29M39 12v28" />
          <path d="M18 7h10" />
        </svg>
      ),
    },
    {
      title: "Ecommerce Product Videos",
      description:
        "High-quality product showcase videos that highlight features, build trust, and increase online sales.",
      icon: (
        <svg viewBox="0 0 48 48">
          <path d="M7 12h34v29H7z" />
          <path d="M7 12l3-6h28l3 6" />
          <path d="M7 18h34" />
          <path d="M19 25h10v8H19z" />
        </svg>
      ),
    },
    {
      title: "Social Media Content",
      description:
        "Short-form, impactful videos tailored for platforms like Instagram, TikTok, and YouTube to boost reach and engagement.",
      icon: (
        <svg viewBox="0 0 48 48">
          <path d="M5 15h24v19H5z" />
          <path d="M29 21l13-8v23l-13-8" />
          <path d="M13 20l9 5-9 5z" />
          <path d="M18 38h24v-9" />
          <path d="M34 8l5 5" />
        </svg>
      ),
    },
    {
      title: "Corporate & Training Videos",
      description:
        "Professional corporate videos, tutorials, and training materials that communicate your brand’s message effectively.",
      icon: (
        <svg viewBox="0 0 48 48">
          <circle cx="12" cy="10" r="3" />
          <path d="M12 15v18M6 21h13M12 33l-5 10M12 33l6 10" />
          <rect x="22" y="7" width="21" height="20" rx="1" />
          <path d="M26 12h13M26 17h13M26 22h8" />
          <path d="M32 27v7M26 34h13" />
        </svg>
      ),
    },
  ];

  return (
    <section className="video-services-section">
      <div className="video-services-container">

        {/* Section Heading */}
        <div className="video-services-heading">
          <h2>
            Achieve your business goals
            <br />
            with <span>video editing solutions</span>
          </h2>

          <p>
            Our skilled video editors specialize in a wide range of
            editing services. Here's what we deliver.
          </p>
        </div>

        {/* Service Cards */}
        <div className="video-services-grid">
          {services.map((service, index) => (
            <div
              className={`video-service-card video-card-${index + 1}`}
              key={service.title}
            >
              <div className="video-service-card-top">
                <h3>{service.title}</h3>

                <div className="video-service-icon">
                  {service.icon}
                </div>
              </div>

              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .video-services-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 85px 0 75px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .video-services-container {
          width: 100%;
          max-width: 1440px;
          padding: 0 4.5%;
          margin: 0 auto;
          box-sizing: border-box;
        }

        /* Heading Layout */

        .video-services-heading {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 45px;
          align-items: start;
          margin-bottom: 65px;
        }

        .video-services-heading h2 {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(32px, 3vw, 42px);
          font-weight: 400;
          line-height: 1.22;
          color: #fff;
        }

        .video-services-heading h2 span {
          color: #7651e8;
        }

        .video-services-heading > p {
          margin: 4px 0 0;
          max-width: 420px;
          color: #858585;
          font-family: Arial, sans-serif;
          font-size: 16px;
          line-height: 1.65;
        }

        /* Cards */

        .video-services-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
          align-items: start;
        }

        .video-service-card {
          position: relative;
          min-width: 0;
          min-height: 300px;
          padding: 25px 24px;
          border: 2px solid #e7ffff;
          border-radius: 5px;
          background: #000;
          box-sizing: border-box;

          box-shadow:
            0 0 5px rgba(92, 231, 255, 0.65),
            0 0 12px rgba(92, 231, 255, 0.18);

          transition:
            box-shadow 0.3s ease,
            transform 0.3s ease;
        }

        .video-service-card:hover {
          box-shadow:
            0 0 8px rgba(92, 231, 255, 0.9),
            0 0 22px rgba(92, 231, 255, 0.35);
          transform: translateY(-5px);
        }

        /* Staggered Card Positions */

        .video-card-1 {
          margin-top: 150px;
        }

        .video-card-2 {
          margin-top: 100px;
        }

        .video-card-3 {
          margin-top: 50px;
        }

        .video-card-4 {
          margin-top: 0;
        }

        .video-service-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 22px;
        }

        .video-service-card h3 {
          margin: 0;
          max-width: 75%;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 22px;
          font-weight: 400;
          line-height: 1.35;
          color: #fff;
        }

        .video-service-icon {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .video-service-icon svg {
          width: 100%;
          height: 100%;
          fill: none;
          stroke: #fff;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .video-service-card > p {
          margin: 0;
          color: #f3f3f3;
          font-family: Arial, sans-serif;
          font-size: 15.5px;
          line-height: 1.8;
        }

        /* Tablet */

        @media (max-width: 1050px) {
          .video-services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 25px;
          }

          .video-card-1,
          .video-card-2,
          .video-card-3,
          .video-card-4 {
            margin-top: 0;
          }

          .video-card-2,
          .video-card-4 {
            transform: translateY(35px);
          }

          .video-service-card {
            min-height: 280px;
          }
        }

        /* Mobile */

        @media (max-width: 650px) {
          .video-services-section {
            padding: 60px 0;
          }

          .video-services-container {
            padding: 0 20px;
          }

          .video-services-heading {
            grid-template-columns: 1fr;
            gap: 18px;
            margin-bottom: 35px;
          }

          .video-services-heading h2 {
            font-size: 32px;
          }

          .video-services-heading > p {
            font-size: 14px;
          }

          .video-services-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .video-card-1,
          .video-card-2,
          .video-card-3,
          .video-card-4 {
            transform: none;
            margin-top: 0;
          }

          .video-service-card {
            min-height: 245px;
            padding: 23px 20px;
          }

          .video-service-card h3 {
            font-size: 23px;
          }

          .video-service-card > p {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}

export default VideoEditingServices;
