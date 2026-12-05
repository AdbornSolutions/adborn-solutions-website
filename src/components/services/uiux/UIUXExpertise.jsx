
import { useEffect, useRef, useState } from "react";

const expertiseData = [
  {
    title: "Pixel-Perfect Interfaces",
    description:
      "We craft visually stunning designs with unmatched precision, ensuring every detail speaks excellence. Our work isn’t just about aesthetics — it’s about creating digital experiences that truly perform.",
    tags: [
      "Social Creatives",
      "Landing Pages",
      "Branding Assets",
      "Ad banners",
      "Motion Graphics",
      "Email Design",
      "Reels & video",
    ],
    icon: "✎",
  },
  {
    title: "Intuitive Navigation",
    description:
      "Ensuring seamless user journeys with clarity and simplicity.",
    tags: [
      "Go-to-market",
      "Channel Planning",
      "Growth Mapping",
      "Funnel Architecture",
      "KPI Alignment",
      "Budget Modeling",
      "Execution Roadmaps",
    ],
    icon: "☷",
  },
  {
    title: "Micro-Interactions & Animations",
    description:
      "Adding subtle yet impactful details that enhance engagement.",
    tags: [
      "Performance Dashboards",
      "Funnel Reporting",
      "GA4 setup",
      "FB pixel",
      "API",
      "Attribution Models",
      "Conversion Tracking",
      "Paid Media Insights",
      "Weekly Reports",
    ],
    icon: "≫",
  },
  {
    title: "Consistency & Branding",
    description:
      "Designing interfaces that strengthen brand identity across platforms.",
    tags: [
      "SEO & PPC",
      "Social ads",
      "Email Flows",
      "Lead Generation",
      "Paid Scaling",
      "Traffic Growth",
      "Conversion Strategy",
    ],
    icon: "◉",
  },
  {
    title: "Responsive & Adaptive Layouts",
    description:
      "Delivering flawless experiences across all devices and screens.",
    tags: [
      "Webflow & WordPress",
      "Custom Integration",
      "Landing pages",
      "Speed Optimization",
      "KPI Alignment",
      "Mobile UX",
      "Tracking Setup",
      "E-commerce Builds",
    ],
    icon: "▣",
  },
];

const extendedData = [
  ...expertiseData,
  ...expertiseData,
];

function UIUXExpertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(2);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);

  useEffect(() => {
    const updateVisibleCards = () => {
      setVisibleCards(window.innerWidth <= 600 ? 1 : 2);
    };

    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);

    return () => {
      window.removeEventListener("resize", updateVisibleCards);
    };
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % expertiseData.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % expertiseData.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) =>
        (prev - 1 + expertiseData.length) % expertiseData.length
    );
  };

  const cardWidth = 100 / visibleCards;

  return (
    <>
      <section className="uiux-expertise">
        <div className="uiux-expertise-container">

          {/* Heading */}
          <div className="uiux-expertise-heading">
            <h2>
              Our Expertise. Our Responsibility.
              <br />
              What we excel at — and what we stand accountable for.
            </h2>
          </div>

          {/* Carousel */}
          <div
            className="uiux-expertise-carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const difference =
                touchStartX.current - e.changedTouches[0].clientX;

              if (Math.abs(difference) > 50) {
                difference > 0 ? nextSlide() : prevSlide();
              }
            }}
          >
            <div
              className="uiux-expertise-track"
              style={{
                transform: `translateX(-${activeIndex * cardWidth}%)`,
              }}
            >
              {extendedData.map((item, index) => (
                <div
                  className="uiux-expertise-slide"
                  style={{ flex: `0 0 ${cardWidth}%` }}
                  key={`${item.title}-${index}`}
                >
                  <div className="uiux-expertise-card">

                    <div className="uiux-expertise-card-top">
                      <div className="uiux-expertise-text">
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>

                      <div className="uiux-expertise-icon">
                        {item.icon}
                      </div>
                    </div>

                    <div className="uiux-expertise-tags">
                      {item.tags.map((tag, tagIndex) => (
                        <span key={tagIndex}>{tag}</span>
                      ))}
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="uiux-expertise-controls">
            <button
              type="button"
              onClick={prevSlide}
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
      </section>

      <style>{`
        .uiux-expertise {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 65px 4.5% 55px;
          overflow: hidden;
        }

        .uiux-expertise-container {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
        }

        /* Heading */
        .uiux-expertise-heading {
          text-align: center;
          margin-bottom: 60px;
        }

        .uiux-expertise-heading h2 {
          color: #fff;
          font-size: clamp(28px, 3.2vw, 38px);
          line-height: 1.3;
          font-weight: 400;
          margin: 0;
        }

        /* Carousel */
        .uiux-expertise-carousel {
          width: 100%;
          overflow: hidden;
        }

        .uiux-expertise-track {
          display: flex;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .uiux-expertise-slide {
          min-width: 0;
          padding: 0 10px;
          box-sizing: border-box;
        }

        /* Card */
        .uiux-expertise-card {
          width: 100%;
          min-height: 290px;
          height: 100%;
          background: #1c1c1c;
          border-radius: 30px;
          padding: 22px 24px 25px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-sizing: border-box;
          transition: background 0.3s ease;
        }

        .uiux-expertise-card:hover {
          background: #222;
        }

        .uiux-expertise-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
        }

        .uiux-expertise-text {
          flex: 1;
          min-width: 0;
        }

        .uiux-expertise-text h3 {
          color: #fff;
          font-size: clamp(21px, 2vw, 29px);
          font-weight: 400;
          line-height: 1.2;
          margin: 0 0 10px;
        }

        .uiux-expertise-text p {
          color: #fff;
          font-size: 15px;
          line-height: 1.55;
          margin: 0;
        }

        /* Circular Icon */
        .uiux-expertise-icon {
          flex-shrink: 0;
          width: 90px;
          height: 90px;
          border: 1.5px solid #fff;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #fff;
          font-size: 48px;
          line-height: 1;
          font-family: Arial, sans-serif;
        }

        /* Tags */
        .uiux-expertise-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 28px;
        }

        .uiux-expertise-tags span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #090909;
          color: #fff;
          font-size: 12px;
          line-height: 1.3;
          padding: 9px 11px;
          border-radius: 30px;
          white-space: nowrap;
        }

        /* Arrows */
        .uiux-expertise-controls {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 22px;
          margin-top: 28px;
          padding-right: 18px;
        }

        .uiux-expertise-controls button {
          border: none;
          outline: none;
          background: transparent;
          color: #fff;
          font-size: 27px;
          line-height: 1;
          cursor: pointer;
          padding: 3px;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .uiux-expertise-controls button:hover {
          color: #9a7aff;
          transform: scale(1.15);
        }

        /* Tablet */
        @media (max-width: 992px) {
          .uiux-expertise {
            padding: 55px 3% 45px;
          }

          .uiux-expertise-heading {
            margin-bottom: 40px;
          }

          .uiux-expertise-card {
            min-height: 310px;
            padding: 22px 18px;
          }

          .uiux-expertise-icon {
            width: 70px;
            height: 70px;
            font-size: 38px;
          }

          .uiux-expertise-tags {
            gap: 8px;
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .uiux-expertise {
            padding: 45px 4% 40px;
          }

          .uiux-expertise-heading {
            margin-bottom: 30px;
          }

          .uiux-expertise-heading h2 {
            font-size: 25px;
          }

          .uiux-expertise-heading h2 br {
            display: none;
          }

          .uiux-expertise-slide {
            padding: 0 5px;
          }

          .uiux-expertise-card {
            min-height: 300px;
            border-radius: 24px;
            padding: 22px 18px;
          }

          .uiux-expertise-text h3 {
            font-size: 23px;
          }

          .uiux-expertise-text p {
            font-size: 14px;
          }

          .uiux-expertise-icon {
            width: 62px;
            height: 62px;
            font-size: 32px;
          }

          .uiux-expertise-tags {
            gap: 8px;
            margin-top: 25px;
          }

          .uiux-expertise-tags span {
            font-size: 11px;
            padding: 8px 10px;
          }

          .uiux-expertise-controls {
            margin-top: 20px;
            padding-right: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .uiux-expertise-track {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}

export default UIUXExpertise;
