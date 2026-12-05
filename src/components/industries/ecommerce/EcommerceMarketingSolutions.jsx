
import { useEffect, useRef, useState } from "react";
import {
  Palette,
  Cpu,
  Lightbulb,
  Megaphone,
  Trophy,
  MonitorPlay,
} from "lucide-react";

function EcommerceMarketingSolutions() {
  const [index, setIndex] = useState(2);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  const intervalRef = useRef(null);

  const cards = [
    {
      title: "Marketing & Creative",
      description:
        "We craft compelling visuals and campaigns that grab attention and convert visitors into loyal customers.",
      Icon: Palette,
    },
    {
      title: "Creative Impact",
      description:
        "We craft engaging digital experiences with eye-catching visuals that make your eCommerce brand stand out and drive conversions.",
      Icon: Cpu,
    },
    {
      title: "Smart Strategy",
      description:
        "Data-driven strategies tailored for your online store, targeting the right customers for measurable growth.",
      Icon: Lightbulb,
    },
    {
      title: "Digital Advertising",
      description:
        "Targeted PPC and social ads designed to increase traffic, sales, and ROI for your eCommerce store.",
      Icon: Megaphone,
    },
    {
      title: "Customer Loyalty",
      description:
        "Retention and referral campaigns to turn first-time buyers into repeat customers and brand advocates.",
      Icon: Trophy,
    },
    {
      title: "Digital Experiences",
      description:
        "Transform your online store with engaging digital experiences that improve customer engagement and conversions.",
      Icon: MonitorPlay,
    },
  ];

  const cloneCount = 2;

  const carouselCards = [
    ...cards.slice(-cloneCount),
    ...cards,
    ...cards.slice(0, cloneCount),
  ];

  // NEXT / PREVIOUS
  const moveSlider = (direction) => {
    setIndex((previous) =>
      direction === "next" ? previous + 1 : previous - 1
    );
  };

  // INFINITE LOOP RESET
  const handleTransitionEnd = () => {
    if (index >= cards.length + cloneCount) {
      setTransitionEnabled(false);
      setIndex(cloneCount);

      requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    }

    if (index < cloneCount) {
      setTransitionEnabled(false);
      setIndex(cards.length + cloneCount - 1);

      requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    }
  };

  // AUTO SLIDE
  const startAutoSlide = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setIndex((previous) => previous + 1);
    }, 3500);
  };

  const pauseAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  const resumeAutoSlide = () => {
    startAutoSlide();
  };

  useEffect(() => {
    startAutoSlide();

    return () => {
      clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section className="ecommerce-solutions-section">
      <div className="ecommerce-solutions-container">

        {/* SECTION HEADING */}
        <div className="ecommerce-solutions-heading">
          <h2>
            Comprehensive Marketing Solutions, Expertly
            <br />
            Delivered Under One Roof
          </h2>
        </div>

        {/* INFINITE CAROUSEL */}
        <div
          className="ecommerce-solutions-slider"
          onMouseEnter={pauseAutoSlide}
          onMouseLeave={resumeAutoSlide}
          onTouchStart={pauseAutoSlide}
          onTouchEnd={resumeAutoSlide}
        >
          <div
            className="ecommerce-solutions-track"
            style={{
              "--slide-index": index,
              transition: transitionEnabled
                ? "transform 0.65s ease-in-out"
                : "none",
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {carouselCards.map((card, cardIndex) => {
              const Icon = card.Icon;

              return (
                <article
                  className="ecommerce-solution-card"
                  key={`${card.title}-${cardIndex}`}
                >
                  <div className="ecommerce-solution-text">
                    <h3>{card.title}</h3>

                    <p>{card.description}</p>
                  </div>

                  <div className="ecommerce-solution-icon">
                    <Icon
                      size={43}
                      strokeWidth={1.35}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* NAVIGATION ARROWS */}
        <div className="ecommerce-solutions-controls">
          <button
            type="button"
            aria-label="Previous cards"
            onClick={() => moveSlider("prev")}
          >
            <span>←</span>
          </button>

          <button
            type="button"
            aria-label="Next cards"
            onClick={() => moveSlider("next")}
          >
            <span>→</span>
          </button>
        </div>

      </div>

      <style>{`

        .ecommerce-solutions-section {
          width: 100%;
          padding: 75px 0 45px;
          background: #000;
          color: #fff;
          overflow: hidden;
          box-sizing: border-box;
        }

        .ecommerce-solutions-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
        }

        /* HEADING */

        .ecommerce-solutions-heading {
          text-align: center;
          margin-bottom: 62px;
          padding: 0 25px;
        }

        .ecommerce-solutions-heading h2 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          font-weight: 400;
          line-height: 1.45;
        }

        /* SLIDER */

        .ecommerce-solutions-slider {
          width: 100%;
          overflow: hidden;
          padding: 0 12px;
          box-sizing: border-box;
        }

        .ecommerce-solutions-track {
          display: flex;
          gap: 20px;
          width: max-content;

          transform: translateX(
            calc(
              var(--slide-index) *
              -1 *
              (var(--card-width) + 20px)
            )
          );
        }

        /* CARDS */

        .ecommerce-solution-card {
          flex: 0 0 var(--card-width);
          width: var(--card-width);
          min-width: 0;
          min-height: 200px;
          padding: 20px 24px;
          border-radius: 30px;
          background: #1c1c1c;

          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 18px;

          box-sizing: border-box;
          transition: background 0.3s ease;
        }

        .ecommerce-solution-card:hover {
          background: #242424;
        }

        /* CARD TEXT */

        .ecommerce-solution-text {
          flex: 1;
          min-width: 0;
        }

        .ecommerce-solution-text h3 {
          margin: 0 0 10px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 27px;
          line-height: 1.3;
          font-weight: 400;
        }

        .ecommerce-solution-text p {
          margin: 0;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* ICON CIRCLE */

        .ecommerce-solution-icon {
          flex: 0 0 100px;
          width: 100px;
          height: 100px;
          border: 1.5px solid #fff;
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          color: #fff;
          box-sizing: border-box;
        }

        /* ARROWS */

        .ecommerce-solutions-controls {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 22px;
          padding: 0 42px;
          margin-top: 105px;
        }

        .ecommerce-solutions-controls button {
          width: 28px;
          height: 28px;
          padding: 0;
          border: none;
          background: transparent;
          color: #fff;
          cursor: pointer;

          display: flex;
          align-items: center;
          justify-content: center;

          transition: transform 0.2s ease;
        }

        .ecommerce-solutions-controls button:hover {
          transform: scale(1.2);
        }

        .ecommerce-solutions-controls button span {
          font-family: Arial, sans-serif;
          font-size: 27px;
          line-height: 1;
          font-weight: 400;
        }

        /* DESKTOP CARD WIDTH */

        .ecommerce-solutions-section {
          --card-width: calc((min(100vw, 1440px) - 64px) / 2.5);
        }

        /* TABLET */

        @media (max-width: 1000px) {

          .ecommerce-solutions-section {
            --card-width: calc((100vw - 50px) / 1.5);
          }

          .ecommerce-solutions-heading h2 {
            font-size: 29px;
          }

          .ecommerce-solutions-controls {
            margin-top: 65px;
          }

        }

        /* MOBILE */

        @media (max-width: 600px) {

          .ecommerce-solutions-section {
            --card-width: 88vw;
            padding: 55px 0 35px;
          }

          .ecommerce-solutions-heading {
            margin-bottom: 38px;
          }

          .ecommerce-solutions-heading h2 {
            font-size: 25px;
            line-height: 1.4;
          }

          .ecommerce-solutions-heading h2 br {
            display: none;
          }

          .ecommerce-solutions-slider {
            padding: 0 15px;
          }

          .ecommerce-solutions-track {
            gap: 15px;
            transform: translateX(
              calc(
                var(--slide-index) *
                -1 *
                (var(--card-width) + 15px)
              )
            );
          }

          .ecommerce-solution-card {
            min-height: 190px;
            padding: 20px;
            border-radius: 23px;
            gap: 12px;
          }

          .ecommerce-solution-text h3 {
            font-size: 22px;
          }

          .ecommerce-solution-text p {
            font-size: 15px;
            line-height: 1.5;
          }

          .ecommerce-solution-icon {
            flex-basis: 68px;
            width: 68px;
            height: 68px;
          }

          .ecommerce-solution-icon svg {
            width: 34px;
            height: 34px;
          }

          .ecommerce-solutions-controls {
            padding: 0 25px;
            margin-top: 45px;
            gap: 20px;
          }

        }

      `}</style>
    </section>
  );
}

export default EcommerceMarketingSolutions;
