
import { useRef, useEffect, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesCombined,
  Megaphone,
  Network,
  Lightbulb,
  Users,
  Handshake,
  Target,
} from "lucide-react";

function B2BMarketingSolutions() {
  const sliderRef = useRef(null);
  const resetTimeoutRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  const cards = [
    {
      title: "InvestorSync & Relations Hub",
      description:
        "Enhance investor trust and streamline shareholder communication with strategic solutions.",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Media & Influencer Connect",
      description:
        "Elevate your brand’s reach through strategic PR and influencer partnerships.",
      icon: Megaphone,
    },
    {
      title: "Strategic Growth",
      description:
        "A tailored roadmap to accelerate business growth through strategic marketing initiatives.",
      icon: ChartNoAxesCombined,
    },
    {
      title: "InvestorSync Solutions",
      description:
        "Strengthen shareholder engagement and elevate investor trust strategically.",
      icon: Network,
    },
    {
      title: "Digital Dynamics",
      description:
        "Accelerate B2B growth with data-driven marketing and high-impact digital strategies.",
      icon: Lightbulb,
    },
    {
      title: "Creative Brand Solutions",
      description:
        "Transform your brand presence with creative strategies and impactful digital experiences.",
      icon: Target,
    },
    {
      title: "Business Partnerships",
      description:
        "Build meaningful business relationships and create opportunities for sustainable growth.",
      icon: Handshake,
    },
    {
      title: "Audience Engagement",
      description:
        "Connect with your ideal audience through meaningful communication and targeted campaigns.",
      icon: Users,
    },
  ];

  // CARD SLIDE FUNCTION
  const slide = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".b2b-solution-card");
    if (!card) return;

    const gap = parseFloat(
      window.getComputedStyle(slider).columnGap
    ) || 22;

    const amount = card.offsetWidth + gap;
    const setWidth = slider.scrollWidth / 2;

    if (direction > 0 && slider.scrollLeft + amount >= setWidth) {
      slider.scrollTo({
        left: setWidth,
        behavior: "smooth",
      });

      window.setTimeout(() => {
        if (sliderRef.current) {
          sliderRef.current.scrollTo({
            left: 0,
            behavior: "instant",
          });
        }
      }, 650);

      return;
    }

    if (direction < 0 && slider.scrollLeft <= 0) {
      slider.scrollTo({
        left: setWidth,
        behavior: "instant",
      });
    }

    slider.scrollBy({
      left: direction * amount,
      behavior: "smooth",
    });
  };

  // AUTOMATIC SLIDING
  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(() => {
      const slider = sliderRef.current;
      if (!slider) return;

      const card = slider.querySelector(".b2b-solution-card");
      if (!card) return;

      const gap = parseFloat(
        window.getComputedStyle(slider).columnGap
      ) || 22;

      const amount = card.offsetWidth + gap;
      const setWidth = slider.scrollWidth / 2;

      if (slider.scrollLeft + amount >= setWidth - 2) {
        slider.scrollTo({
          left: setWidth,
          behavior: "smooth",
        });

        resetTimeoutRef.current = window.setTimeout(() => {
          if (sliderRef.current) {
            sliderRef.current.scrollTo({
              left: 0,
              behavior: "instant",
            });
          }
        }, 650);
      } else {
        slider.scrollBy({
          left: amount,
          behavior: "smooth",
        });
      }
    }, 2800);

    return () => {
      window.clearInterval(interval);

      if (resetTimeoutRef.current) {
        window.clearTimeout(resetTimeoutRef.current);
      }
    };
  }, [isPaused]);

  // DUPLICATED CARDS FOR CONTINUOUS LOOP
  const repeatedCards = [...cards, ...cards];

  return (
    <section className="b2b-marketing-solutions">

      <div className="b2b-solutions-container">

        {/* HEADING */}
        <div className="b2b-solutions-heading">
          <h2>
            Scaling brands worldwide with data-driven digital
            <br className="b2b-solutions-break" />
            marketing and unmatched B2B expertise.
          </h2>

          <p>
            We’ve solved challenges like yours countless times crafting compelling
            <br className="b2b-solutions-break" />
            B2B campaigns that build powerful brands.
          </p>
        </div>

        {/* AUTO SLIDING CARDS */}
        <div
          className="b2b-solutions-slider"
          ref={sliderRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          {repeatedCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <article
                className="b2b-solution-card"
                key={`${card.title}-${index}`}
              >

                {/* ICON */}
                <div className="b2b-solution-icon">
                  <Icon
                    size={43}
                    strokeWidth={1.35}
                  />
                </div>

                {/* CONTENT */}
                <div className="b2b-solution-content">
                  <h3>{card.title}</h3>

                  <p>{card.description}</p>
                </div>

              </article>
            );
          })}
        </div>

        {/* SLIDER ARROWS */}
        <div className="b2b-solutions-controls">

          <button
            type="button"
            aria-label="Previous cards"
            onClick={() => slide(-1)}
          >
            <ArrowLeft size={21} strokeWidth={2.5} />
          </button>

          <button
            type="button"
            aria-label="Next cards"
            onClick={() => slide(1)}
          >
            <ArrowRight size={21} strokeWidth={2.5} />
          </button>

        </div>

      </div>

      <style>{`

        .b2b-marketing-solutions {
          width: 100%;
          padding: 65px 0 55px;
          background: #000000;
          color: #ffffff;
          overflow: hidden;
          box-sizing: border-box;
        }

        .b2b-solutions-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        /* HEADING */

        .b2b-solutions-heading {
          text-align: center;
          padding: 0 25px;
          margin-bottom: 78px;
        }

        .b2b-solutions-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 30px;
          line-height: 1.6;
          font-weight: 400;
        }

        .b2b-solutions-heading p {
          margin: 3px 0 0;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 2.1;
          font-weight: 400;
        }

        /* HORIZONTAL SLIDER */

        .b2b-solutions-slider {
          width: 100%;
          display: flex;
          gap: 22px;
          overflow-x: auto;
          overflow-y: hidden;
          padding: 0 12px;
          scroll-behavior: smooth;
          scrollbar-width: none;
          box-sizing: border-box;
          scroll-snap-type: x mandatory;
          cursor: grab;
        }

        .b2b-solutions-slider:active {
          cursor: grabbing;
        }

        .b2b-solutions-slider::-webkit-scrollbar {
          display: none;
        }

        /* CARDS */

        .b2b-solution-card {
          flex: 0 0 calc((100% - 56px) / 2.5);
          min-width: 0;
          height: 220px;
          padding: 30px;
          border-radius: 29px;
          background: #1d1d1d;
          display: flex;
          align-items: center;
          gap: 42px;
          box-sizing: border-box;
          scroll-snap-align: start;
          transition:
            background 0.3s ease,
            transform 0.3s ease;
        }

        .b2b-solution-card:hover {
          background: #242424;
          transform: translateY(-3px);
        }

        /* ICON CIRCLE */

        .b2b-solution-icon {
          flex: 0 0 102px;
          width: 102px;
          height: 102px;
          border: 2px solid rgba(255,255,255,0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          transition:
            color 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        .b2b-solution-card:hover .b2b-solution-icon {
          color: #c39aff;
          border-color: #a66aff;
          box-shadow: 0 0 16px rgba(151, 75, 255, 0.25);
        }

        /* CARD CONTENT */

        .b2b-solution-content {
          flex: 1;
          min-width: 0;
        }

        .b2b-solution-content h3 {
          margin: 0 0 9px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 29px;
          line-height: 1.35;
          font-weight: 400;
        }

        .b2b-solution-content p {
          margin: 0;
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          line-height: 1.6;
          font-weight: 400;
        }

        /* ARROW CONTROLS */

        .b2b-solutions-controls {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 22px;
          padding: 0 48px;
          margin-top: 100px;
        }

        .b2b-solutions-controls button {
          width: 25px;
          height: 25px;
          padding: 0;
          border: none;
          background: transparent;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition:
            color 0.25s ease,
            transform 0.25s ease;
        }

        .b2b-solutions-controls button:hover {
          color: #a879ff;
          transform: scale(1.15);
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .b2b-solution-card {
            flex-basis: calc((100% - 35px) / 1.8);
            gap: 22px;
            padding: 25px;
          }

          .b2b-solution-icon {
            flex-basis: 82px;
            width: 82px;
            height: 82px;
          }

          .b2b-solution-icon svg {
            width: 37px;
            height: 37px;
          }

          .b2b-solution-content h3 {
            font-size: 23px;
          }

          .b2b-solution-content p {
            font-size: 15px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .b2b-marketing-solutions {
            padding: 45px 0;
          }

          .b2b-solutions-heading {
            margin-bottom: 45px;
            padding: 0 20px;
          }

          .b2b-solutions-heading h2 {
            font-size: 25px;
            line-height: 1.4;
          }

          .b2b-solutions-heading p {
            font-size: 13px;
            line-height: 1.7;
            margin-top: 12px;
          }

          .b2b-solutions-break {
            display: none;
          }

          .b2b-solutions-slider {
            gap: 15px;
            padding: 0 12px;
          }

          .b2b-solution-card {
            flex-basis: 88%;
            height: 190px;
            gap: 20px;
            padding: 20px;
            border-radius: 23px;
          }

          .b2b-solution-icon {
            flex: 0 0 72px;
            width: 72px;
            height: 72px;
          }

          .b2b-solution-icon svg {
            width: 32px;
            height: 32px;
          }

          .b2b-solution-content h3 {
            font-size: 21px;
          }

          .b2b-solution-content p {
            font-size: 14px;
            line-height: 1.5;
          }

          .b2b-solutions-controls {
            padding: 0 25px;
            margin-top: 45px;
            gap: 20px;
          }
        }

      `}</style>

    </section>
  );
}

export default B2BMarketingSolutions;
