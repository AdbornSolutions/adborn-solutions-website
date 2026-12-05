
import  { useEffect, useRef, useState } from "react";

const services = [
  {
    title: "Strategy & Growth",
    description:
      "We go beyond coding—helping you define the right app strategy, monetization model, and growth roadmap for long-term success.",
    tags: [
      "App Consulting",
      "Product Roadmaps",
      "Monetization Strategy",
      "Growth Hacking",
      "Analytics Setup",
      "KPI Tracking",
    ],
    icon: "♧",
  },
  {
    title: "Maintenance & Support",
    description:
      "We keep your app updated, optimized, and bug-free—ensuring peak performance, security, and continuous improvements after launch.",
    tags: [
      "App Updates",
      "Security Patches",
      "Bug Fixes",
      "Performance Monitoring",
      "Feature Upgrades",
      "Technical Support",
    ],
    icon: "⚒",
  },
  {
    title: "Native & Cross-Platform",
    description:
      "We build high-performance apps with Swift, Kotlin, Java, and Flutter—engineered for speed, security, and seamless functionality across devices.",
    tags: [
      "iOS Apps",
      "Android Apps",
      "Flutter Apps",
      "Hybrid Development",
      "API Integration",
      "App Optimization",
    ],
    icon: "▣",
  },
  {
    title: "UI/UX Design",
    description:
      "We create intuitive, user-first interfaces that look stunning and deliver smooth, engaging experiences to keep users coming back.",
    tags: [
      "Wireframing",
      "Prototyping",
      "App Interface Design",
      "Interaction Flows",
      "Motion Design",
      "Usability Testing",
    ],
    icon: "✎",
  },
];

export default function MobileAppServices() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const next = () => {
    setIndex((prev) => (prev + 1) % services.length);
  };

  const previous = () => {
    setIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  useEffect(() => {
    if (paused) return;

    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % services.length);
    }, 3000);

    return () => clearInterval(timerRef.current);
  }, [paused]);

  const visibleCards = [0, 1, 2].map(
    (offset) => services[(index + offset) % services.length]
  );

  return (
    <section
      className="mobile-services-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mobile-services-heading">
        <h2>Mobile App Development Under One Roof</h2>
      </div>

      <div className="mobile-services-track">
        {visibleCards.map((service, ) => (
          <article className="mobile-service-card" key={service.title}>
            <div className="mobile-service-top">
              <div className="mobile-service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <div className="mobile-service-icon">
                {service.icon}
              </div>
            </div>

            <div className="mobile-service-tags">
              {service.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mobile-services-controls">
        <button
          type="button"
          onClick={previous}
          aria-label="Previous services"
        >
          ←
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next services"
        >
          →
        </button>
      </div>

      <style>{`
        .mobile-services-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 35px 12px 55px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .mobile-services-heading {
          text-align: center;
          margin-bottom: 60px;
        }

        .mobile-services-heading h2 {
          color: #fff;
          font-family: Georgia, serif;
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 400;
          margin: 0;
        }

        .mobile-services-track {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          width: 100%;
          transition: opacity 0.3s ease;
        }

        .mobile-service-card {
          min-height: 300px;
          background: #1c1c1c;
          border-radius: 28px;
          padding: 22px 24px;
          box-sizing: border-box;
          overflow: hidden;
          animation: mobileCardEnter 0.45s ease both;
        }

        @keyframes mobileCardEnter {
          from {
            opacity: 0.5;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mobile-service-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
        }

        .mobile-service-content {
          flex: 1;
          min-width: 0;
        }

        .mobile-service-content h3 {
          color: #fff;
          font-family: Georgia, serif;
          font-size: clamp(22px, 2.1vw, 30px);
          font-weight: 400;
          line-height: 1.2;
          margin: 0 0 10px;
        }

        .mobile-service-content p {
          color: #fff;
          font-family: Arial, sans-serif;
          font-size: 15px;
          line-height: 1.55;
          margin: 0;
        }

        .mobile-service-icon {
          width: 100px;
          height: 100px;
          min-width: 100px;
          border: 1.5px solid #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 48px;
          font-family: Arial, sans-serif;
          flex-shrink: 0;
        }

        .mobile-service-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 28px;
        }

        .mobile-service-tags span {
          background: #101010;
          color: #fff;
          padding: 9px 12px;
          border-radius: 30px;
          font-family: Arial, sans-serif;
          font-size: 12px;
          white-space: nowrap;
        }

        .mobile-services-controls {
          display: flex;
          justify-content: flex-end;
          gap: 18px;
          margin: 25px 15px 0 0;
        }

        .mobile-services-controls button {
          background: transparent;
          border: none;
          color: #fff;
          font-size: 27px;
          cursor: pointer;
          padding: 2px;
          transition: transform 0.2s ease;
        }

        .mobile-services-controls button:hover {
          transform: scale(1.2);
        }

        @media (max-width: 900px) {
          .mobile-services-track {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .mobile-service-card {
            min-height: 290px;
          }
        }

        @media (max-width: 600px) {
          .mobile-services-section {
            padding: 35px 16px 45px;
          }

          .mobile-services-heading {
            margin-bottom: 30px;
          }

          .mobile-services-track {
            grid-template-columns: 1fr;
          }

          .mobile-service-card {
            min-height: 260px;
            padding: 22px 18px;
          }

          .mobile-service-icon {
            width: 75px;
            height: 75px;
            min-width: 75px;
            font-size: 36px;
          }

          .mobile-service-content h3 {
            font-size: 24px;
          }

          .mobile-service-content p {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}
