
import { useEffect, useRef } from "react";
import {
  Lightbulb,
  BrainCircuit,
  Atom,
  Settings,
  UsersRound,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function EmailMarketingSolutions() {
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);

  const cards = [
    {
      title: "Discovery",
      description:
        "We pinpoint the perfect email strategies to connect with your audience.",
      icon: Lightbulb,
    },
    {
      title: "Strategy",
      description:
        "We create data-driven email plans to maximize campaign impact.",
      icon: BrainCircuit,
    },
    {
      title: "Creativity",
      description:
        "We design engaging email content that captures attention and drives action.",
      icon: Atom,
    },
    {
      title: "Execution",
      description:
        "We manage your email campaigns seamlessly from start to finish.",
      icon: Settings,
    },
    {
      title: "Accountability",
      description:
        "We provide transparent reporting with clear, measurable ROI.",
      icon: UsersRound,
    },
    {
      title: "Growth",
      description:
        "We optimize every step to scale your business through email marketing.",
      icon: TrendingUp,
    },
  ];

  // Duplicate cards for continuous looping
  const infiniteCards = [...cards, ...cards];

  const getCardWidth = () => {
    const slider = sliderRef.current;
    if (!slider) return 0;

    const card = slider.querySelector(".email-solution-card");
    if (!card) return 0;

    return card.getBoundingClientRect().width + 20;
  };

  const moveNext = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cardWidth = getCardWidth();

    if (
      slider.scrollLeft + slider.clientWidth >=
      slider.scrollWidth - 10
    ) {
      slider.scrollTo({
        left: 0,
        behavior: "smooth",
      });
    } else {
      slider.scrollBy({
        left: cardWidth,
        behavior: "smooth",
      });
    }
  };

  const movePrevious = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cardWidth = getCardWidth();

    if (slider.scrollLeft <= 5) {
      slider.scrollTo({
        left: slider.scrollWidth / 2,
        behavior: "smooth",
      });
    } else {
      slider.scrollBy({
        left: -cardWidth,
        behavior: "smooth",
      });
    }
  };

  // Automatic slider
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      moveNext();
    }, 3500);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, );

  // Pause automatic movement while user interacts
  const pauseSlider = () => {
    clearInterval(intervalRef.current);
  };

  const resumeSlider = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      moveNext();
    }, 3500);
  };

  return (
    <section className="email-solutions-section">

      <div className="email-solutions-container">

        {/* SECTION HEADING */}

        <div className="email-solutions-heading">
          <h2>
            All-in-one email marketing solutions under
            <br />
            one roof.
          </h2>
        </div>


        {/* CARDS SLIDER */}

        <div
          className="email-solutions-slider"
          ref={sliderRef}
          onMouseEnter={pauseSlider}
          onMouseLeave={resumeSlider}
          onTouchStart={pauseSlider}
          onTouchEnd={resumeSlider}
        >

          {infiniteCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                className="email-solution-card"
                key={`${item.title}-${index}`}
              >

                <div className="email-solution-card-content">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>

                <div className="email-solution-icon">
                  <Icon
                    size={43}
                    strokeWidth={1.5}
                  />
                </div>

              </div>
            );
          })}

        </div>


        {/* NAVIGATION ARROWS */}

        <div className="email-solutions-controls">

          <button
            type="button"
            onClick={movePrevious}
            aria-label="Previous card"
            className="email-solutions-arrow"
          >
            <ChevronLeft size={23} />
          </button>

          <button
            type="button"
            onClick={moveNext}
            aria-label="Next card"
            className="email-solutions-arrow"
          >
            <ChevronRight size={23} />
          </button>

        </div>

      </div>


      <style>{`

        /* ===================================
           MAIN SECTION
        =================================== */

        .email-solutions-section {
          width: 100%;
          background: #000000;
          color: #ffffff;
          padding: 0 0 30px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .email-solutions-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 12px;
          box-sizing: border-box;
        }


        /* ===================================
           HEADING
        =================================== */

        .email-solutions-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 62px;
          padding: 0 15px;
          box-sizing: border-box;
        }

        .email-solutions-heading h2 {
          margin: 0;
          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 38px;
          line-height: 1.3;
          font-weight: 400;
        }


        /* ===================================
           SLIDER
        =================================== */

        .email-solutions-slider {
          width: 100%;
          display: flex;
          align-items: stretch;
          gap: 20px;

          overflow-x: auto;
          overflow-y: hidden;

          scroll-behavior: smooth;
          scroll-snap-type: x mandatory;

          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .email-solutions-slider::-webkit-scrollbar {
          display: none;
        }


        /* ===================================
           CARDS
        =================================== */

        .email-solution-card {
          position: relative;

          flex: 0 0 39%;
          min-width: 0;
          height: 200px;

          padding: 20px 25px;

          border-radius: 28px;

          background: #1c1c1c;
          color: #ffffff;

          box-sizing: border-box;
          overflow: hidden;

          scroll-snap-align: start;
        }

        .email-solution-card-content {
          position: relative;
          z-index: 1;
          width: calc(100% - 100px);
        }

        .email-solution-card h3 {
          margin: 0 0 10px;

          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 29px;
          line-height: 1.2;
          font-weight: 400;
        }

        .email-solution-card p {
          margin: 0;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 18px;
          line-height: 1.55;
          font-weight: 400;
        }


        /* ===================================
           CIRCULAR ICON
        =================================== */

        .email-solution-icon {
          position: absolute;

          top: 15px;
          right: 24px;

          width: 100px;
          height: 100px;

          border: 1.5px solid #ffffff;
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          color: #ffffff;
          box-sizing: border-box;
        }


        /* ===================================
           NAVIGATION
        =================================== */

        .email-solutions-controls {
          display: flex;
          justify-content: flex-end;
          align-items: center;

          gap: 18px;

          margin-top: 115px;
          padding: 0 18px;
        }

        .email-solutions-arrow {
          width: 25px;
          height: 25px;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 0;

          border: none;
          background: transparent;

          color: #ffffff;

          cursor: pointer;

          transition:
            transform 0.3s ease,
            opacity 0.3s ease;
        }

        .email-solutions-arrow:hover {
          transform: scale(1.2);
          opacity: 0.7;
        }


        /* ===================================
           TABLET
        =================================== */

        @media(max-width: 1024px) {

          .email-solutions-heading {
            margin-bottom: 45px;
          }

          .email-solutions-heading h2 {
            font-size: 34px;
          }

          .email-solution-card {
            flex-basis: 48%;
            height: 200px;
          }

          .email-solution-card h3 {
            font-size: 25px;
          }

          .email-solution-card p {
            font-size: 15px;
          }

          .email-solution-icon {
            width: 80px;
            height: 80px;
            right: 17px;
          }

          .email-solution-card-content {
            width: calc(100% - 85px);
          }

          .email-solutions-controls {
            margin-top: 75px;
          }
        }


        /* ===================================
           MOBILE
        =================================== */

        @media(max-width: 600px) {

          .email-solutions-section {
            padding-bottom: 30px;
          }

          .email-solutions-container {
            padding: 0 12px;
          }

          .email-solutions-heading {
            margin-bottom: 35px;
          }

          .email-solutions-heading h2 {
            font-size: 27px;
            line-height: 1.35;
          }

          .email-solutions-slider {
            gap: 15px;
          }

          .email-solution-card {
            flex-basis: 88%;
            height: 190px;
            padding: 20px;
            border-radius: 22px;
          }

          .email-solution-card h3 {
            font-size: 25px;
          }

          .email-solution-card p {
            font-size: 15px;
            line-height: 1.5;
          }

          .email-solution-card-content {
            width: calc(100% - 75px);
          }

          .email-solution-icon {
            width: 65px;
            height: 65px;
            top: 17px;
            right: 14px;
          }

          .email-solution-icon svg {
            width: 32px;
            height: 32px;
          }

          .email-solutions-controls {
            margin-top: 65px;
            padding: 0 10px;
            gap: 16px;
          }

        }


        /* ===================================
           SMALL MOBILE
        =================================== */

        @media(max-width: 380px) {

          .email-solutions-heading h2 {
            font-size: 24px;
          }

          .email-solution-card {
            flex-basis: 92%;
            height: 185px;
          }

          .email-solution-card h3 {
            font-size: 23px;
          }

          .email-solution-card p {
            font-size: 14px;
          }

        }

      `}</style>

    </section>
  );
}

export default EmailMarketingSolutions;
