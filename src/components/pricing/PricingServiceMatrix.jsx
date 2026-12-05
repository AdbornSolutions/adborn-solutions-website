import { useEffect, useState } from "react";
import {
  PencilRuler,
  ClipboardCheck,
  Code2,
  BarChart3,
} from "lucide-react";

function PricingServiceCarousel() {
  const services = [
    {
      title: "Growth",
      description:
        "We optimize every step to scale your brand exponentially.",
      icon: PencilRuler,
    },
    {
      title: "Design & Creative",
      description:
        "We transform ideas into visually striking, on-brand experiences that grab attention, engage audiences, and convert across all platforms.",
      icon: PencilRuler,
    },
    {
      title: "Strategy",
      description:
        "We design data-driven roadmaps that maximize campaign impact.",
      icon: BarChart3,
    },
    {
      title: "Technology & Support",
      description:
        "Your eCommerce store runs on reliable, scalable, and secure technology. From integrations to ongoing support, we make sure your store never stops performing.",
      icon: PencilRuler,
    },
    {
      title: "Content Marketing",
      description:
        "Craft SEO-optimized content to drive traffic, establish authority, and boost engagement for your software.",
      icon: ClipboardCheck,
    },
    {
      title: "Development",
      description:
        "Enhance website SEO, speed, intuitive design to boost engagement, conversions for software brands.",
      icon: Code2,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  /*
    Desktop:
    3 cards visible at once.

    We move one card at a time.
  */
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= services.length - 3) {
          return 0;
        }

        return prev + 1;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, services.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      if (prev >= services.length - 3) {
        return 0;
      }

      return prev + 1;
    });
  };

  const previousSlide = () => {
    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return services.length - 3;
      }

      return prev - 1;
    });
  };

  return (
    <section className="pricing-service-carousel">
      <div className="pricing-service-container">

        {/* HEADING */}
        <div className="pricing-service-heading">
          <h2>
            All-in-one email marketing solutions under one roof.
          </h2>
        </div>

        {/* CARDS WINDOW */}
        <div
          className="pricing-service-window"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="pricing-service-track"
            style={{
              transform: `translateX(
                calc(
                  -${currentIndex} * (
                    (100% - 40px) / 3 + 20px
                  )
                )
              )`,
            }}
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className="pricing-service-card"
                  key={service.title}
                >
                  <div className="pricing-service-content">
                    <h3>{service.title}</h3>

                    <p>{service.description}</p>
                  </div>

                  <div className="pricing-service-icon">
                    <Icon
                      size={38}
                      strokeWidth={2}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* ARROWS */}
        <div className="pricing-carousel-controls">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous slide"
          >
            ←
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            →
          </button>
        </div>
      </div>

      <style>{`
        .pricing-service-carousel {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 95px 0 95px;
          overflow: hidden;
        }

        .pricing-service-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        /* =========================
           HEADING
        ========================= */

        .pricing-service-heading {
          width: 100%;
          text-align: center;
          padding: 0 30px;
          margin-bottom: 58px;
          box-sizing: border-box;
        }

        .pricing-service-heading h2 {
          margin: 0 auto;

          max-width: 900px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 39px;
          line-height: 1.2;
          font-weight: 400;

          letter-spacing: -0.5px;
        }

        /* =========================
           EXACT 3 CARD WINDOW
        ========================= */

        .pricing-service-window {
          width: calc(100% - 24px);
          margin: 0 auto;

          overflow: hidden;

          box-sizing: border-box;
        }

        .pricing-service-track {
          display: flex;

          gap: 20px;

          width: 100%;

          transition:
            transform 0.75s cubic-bezier(
              0.22,
              1,
              0.36,
              1
            );

          will-change: transform;
        }

        /* =========================
           CARD
        ========================= */

        .pricing-service-card {
          position: relative;

          /*
            EXACTLY 3 CARDS
            + 20px + 20px gaps
          */
          flex: 0 0 calc(
            (100% - 40px) / 3
          );

          height: 220px;

          padding: 22px 24px;

          background: #1b1b1b;

          border: 1px solid
            rgba(255, 255, 255, 0.035);

          border-radius: 25px;

          box-sizing: border-box;

          display: flex;
          justify-content: space-between;
          align-items: flex-start;

          overflow: hidden;

          transition:
            background 0.3s ease,
            transform 0.3s ease;
        }

        .pricing-service-card:hover {
          background: #202020;
          transform: translateY(-3px);
        }

        /* =========================
           CARD CONTENT
        ========================= */

        .pricing-service-content {
          width: calc(100% - 120px);

          padding-right: 10px;

          box-sizing: border-box;
        }

        .pricing-service-content h3 {
          margin: 0 0 12px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 30px;
          line-height: 1.15;
          font-weight: 400;

          letter-spacing: -0.3px;
        }

        .pricing-service-content p {
          margin: 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 18px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* =========================
           CIRCLE ICON
        ========================= */

        .pricing-service-icon {
          width: 96px;
          height: 96px;

          flex: 0 0 96px;

          border: 1px solid
            rgba(255, 255, 255, 0.9);

          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          color: #fff;

          box-sizing: border-box;
        }

        /* =========================
           ARROWS
        ========================= */

        .pricing-carousel-controls {
          width: 100%;

          display: flex;
          justify-content: flex-end;
          align-items: center;

          gap: 24px;

          padding: 108px 55px 0 0;

          box-sizing: border-box;
        }

        .pricing-carousel-controls button {
          padding: 0;

          border: 0;
          outline: none;

          background: transparent;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 27px;
          line-height: 1;

          cursor: pointer;

          transition:
            opacity 0.2s ease,
            transform 0.2s ease;
        }

        .pricing-carousel-controls button:hover {
          opacity: 0.6;
        }

        .pricing-carousel-controls button:first-child:hover {
          transform: translateX(-3px);
        }

        .pricing-carousel-controls button:last-child:hover {
          transform: translateX(3px);
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 900px) {
          .pricing-service-carousel {
            padding: 80px 0 85px;
          }

          .pricing-service-heading {
            margin-bottom: 48px;
          }

          .pricing-service-heading h2 {
            font-size: 34px;
          }

          .pricing-service-card {
            height: 215px;
          }

          .pricing-service-content h3 {
            font-size: 27px;
          }

          .pricing-service-content p {
            font-size: 16px;
          }

          .pricing-service-icon {
            width: 82px;
            height: 82px;
            flex-basis: 82px;
          }

          .pricing-service-content {
            width: calc(100% - 105px);
          }

          .pricing-carousel-controls {
            padding-top: 80px;
            padding-right: 40px;
          }
        }

        /* =========================
           MOBILE - 1 CARD
        ========================= */

        @media (max-width: 600px) {
          .pricing-service-carousel {
            padding: 65px 0 70px;
          }

          .pricing-service-heading {
            padding: 0 20px;
            margin-bottom: 40px;
          }

          .pricing-service-heading h2 {
            font-size: 29px;
            line-height: 1.2;
          }

          .pricing-service-window {
            width: calc(100% - 24px);
          }

          .pricing-service-track {
            gap: 14px;
          }

          .pricing-service-card {
            flex-basis: 100%;

            height: 220px;

            padding: 20px 19px;

            border-radius: 20px;
          }

          .pricing-service-content {
            width: calc(100% - 78px);
          }

          .pricing-service-content h3 {
            font-size: 23px;
            margin-bottom: 10px;
          }

          .pricing-service-content p {
            font-size: 14px;
            line-height: 1.5;
          }

          .pricing-service-icon {
            width: 62px;
            height: 62px;
            flex-basis: 62px;
          }

          .pricing-service-icon svg {
            width: 28px;
            height: 28px;
          }

          .pricing-carousel-controls {
            padding: 60px 25px 0 0;
            gap: 20px;
          }

          .pricing-carousel-controls button {
            font-size: 24px;
          }
        }
      `}</style>
    </section>
  );
}

export default PricingServiceCarousel;