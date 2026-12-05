
import { useEffect, useRef } from "react";
import {
  FileChartColumnIncreasing,
  FileVideo,
  PanelsTopLeft,
  MonitorCog,
  MessagesSquare,
} from "lucide-react";

function VideoEditingServices() {
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);

  const cards = [
    {
      title: "Performance Insights",
      description:
        "Monitor metrics like views, watch time, and engagement using analytics tools to refine video strategies.",
      icon: FileChartColumnIncreasing,
    },
    {
      title: "Video Content Optimization",
      description:
        "Research trending keywords and optimize video titles, descriptions, and tags to attract targeted viewers.",
      icon: FileVideo,
    },
    {
      title: "Video Structure Enhancement",
      description:
        "Streamline video flow, transitions, and captions to improve viewer engagement and accessibility.",
      icon: PanelsTopLeft,
    },
    {
      title: "Technical Video Optimization",
      description:
        "Ensure fast load times, proper formatting, mobile compatibility, and metadata for better platform indexing.",
      icon: MonitorCog,
    },
    {
      title: "Video Engagement Boost",
      description:
        "Create compelling, high-quality videos that deliver value, encouraging shares and boosting channel authority.",
      icon: MessagesSquare,
    },
  ];

  // Duplicate cards for infinite scrolling
  const infiniteCards = [...cards, ...cards];

  const getCardWidth = () => {
    const slider = sliderRef.current;
    if (!slider) return 0;

    const card = slider.querySelector(".video-service-card");

    if (!card) return 0;

    const gap = parseFloat(
      window.getComputedStyle(slider).columnGap
    ) || 20;

    return card.getBoundingClientRect().width + gap;
  };

  const moveNext = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cardWidth = getCardWidth();
    const halfWidth = slider.scrollWidth / 2;

    if (slider.scrollLeft >= halfWidth - 10) {
      slider.scrollTo({
        left: slider.scrollLeft - halfWidth,
        behavior: "instant",
      });
    }

    slider.scrollBy({
      left: cardWidth,
      behavior: "smooth",
    });
  };

  const movePrevious = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cardWidth = getCardWidth();
    const halfWidth = slider.scrollWidth / 2;

    if (slider.scrollLeft <= 5) {
      slider.scrollTo({
        left: halfWidth,
        behavior: "instant",
      });
    }

    slider.scrollBy({
      left: -cardWidth,
      behavior: "smooth",
    });
  };

  // Automatic movement
  const startAutoSlide = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      moveNext();
    }, 3500);
  };

  useEffect(() => {
    startAutoSlide();

    return () => {
      clearInterval(intervalRef.current);
    };
  },);

  return (
    <section className="video-services-section">

      <div className="video-services-container">

        {/* HEADING */}

        <div className="video-services-heading">
          <h2>
            Full stack influencer marketing
            <br />
            under one roof
          </h2>
        </div>


        {/* CAROUSEL */}

        <div
          className="video-services-slider"
          ref={sliderRef}
          onMouseEnter={() => clearInterval(intervalRef.current)}
          onMouseLeave={startAutoSlide}
          onTouchStart={() => clearInterval(intervalRef.current)}
          onTouchEnd={startAutoSlide}
        >

          {infiniteCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                className="video-service-card"
                key={`${card.title}-${index}`}
              >

                <div className="video-service-card-content">

                  <h3>{card.title}</h3>

                  <p>{card.description}</p>

                </div>

                <div className="video-service-icon">
                  <Icon
                    size={43}
                    strokeWidth={1.5}
                  />
                </div>

              </div>
            );
          })}

        </div>


        {/* ARROWS */}

        <div className="video-services-controls">

          <button
            type="button"
            aria-label="Previous card"
            onClick={() => {
              movePrevious();
              startAutoSlide();
            }}
          >
            ←
          </button>

          <button
            type="button"
            aria-label="Next card"
            onClick={() => {
              moveNext();
              startAutoSlide();
            }}
          >
            →
          </button>

        </div>

      </div>


      <style>{`

        /* MAIN SECTION */

        .video-services-section {
          width: 100%;
          background: #000000;
          color: #ffffff;
          padding: 45px 0 25px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .video-services-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 12px;
          box-sizing: border-box;
        }


        /* HEADING */

        .video-services-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 62px;
          padding: 0 15px;
        }

        .video-services-heading h2 {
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


        /* SLIDER */

        .video-services-slider {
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

        .video-services-slider::-webkit-scrollbar {
          display: none;
        }


        /* CARD */

        .video-service-card {
          position: relative;

          flex: 0 0 39%;
          min-width: 0;
          height: 200px;

          padding: 18px 25px;

          background: #1c1c1c;
          color: #ffffff;

          border-radius: 28px;

          box-sizing: border-box;
          overflow: hidden;

          scroll-snap-align: start;
        }

        .video-service-card-content {
          position: relative;
          z-index: 1;
          width: calc(100% - 100px);
        }

        .video-service-card h3 {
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

        .video-service-card p {
          margin: 0;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 16px;
          line-height: 1.55;
          font-weight: 400;
        }


        /* ICON */

        .video-service-icon {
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


        /* ARROWS */

        .video-services-controls {
          display: flex;
          justify-content: flex-end;
          align-items: center;

          gap: 18px;

          margin-top: 115px;
          padding: 0 18px;
        }

        .video-services-controls button {
          width: 25px;
          height: 25px;

          padding: 0;
          border: none;

          background: transparent;
          color: #ffffff;

          font-size: 24px;
          line-height: 1;

          cursor: pointer;

          transition: transform 0.3s ease;
        }

        .video-services-controls button:hover {
          transform: scale(1.2);
        }


        /* TABLET */

        @media (max-width: 1024px) {

          .video-services-heading {
            margin-bottom: 45px;
          }

          .video-services-heading h2 {
            font-size: 34px;
          }

          .video-service-card {
            flex-basis: 48%;
            height: 200px;
          }

          .video-service-card h3 {
            font-size: 25px;
          }

          .video-service-card p {
            font-size: 14px;
          }

          .video-service-card-content {
            width: calc(100% - 85px);
          }

          .video-service-icon {
            width: 80px;
            height: 80px;
            right: 17px;
          }

          .video-services-controls {
            margin-top: 75px;
          }

        }


        /* MOBILE */

        @media (max-width: 600px) {

          .video-services-section {
            padding: 35px 0 25px;
          }

          .video-services-heading {
            margin-bottom: 35px;
          }

          .video-services-heading h2 {
            font-size: 27px;
            line-height: 1.35;
          }

          .video-services-slider {
            gap: 15px;
          }

          .video-service-card {
            flex-basis: 88%;
            height: 190px;

            padding: 20px;
            border-radius: 22px;
          }

          .video-service-card h3 {
            font-size: 24px;
          }

          .video-service-card p {
            font-size: 14px;
            line-height: 1.5;
          }

          .video-service-card-content {
            width: calc(100% - 75px);
          }

          .video-service-icon {
            width: 65px;
            height: 65px;
            top: 17px;
            right: 14px;
          }

          .video-service-icon svg {
            width: 32px;
            height: 32px;
          }

          .video-services-controls {
            margin-top: 65px;
            padding: 0 10px;
          }

        }


        /* SMALL MOBILE */

        @media (max-width: 380px) {

          .video-services-heading h2 {
            font-size: 24px;
          }

          .video-service-card {
            flex-basis: 92%;
            height: 185px;
          }

          .video-service-card h3 {
            font-size: 22px;
          }

          .video-service-card p {
            font-size: 13px;
          }

        }

      `}</style>

    </section>
  );
}

export default VideoEditingServices;
