
import  { useEffect, useRef, useState } from "react";

function WebDevelopmentSolutions() {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef(null);

  const solutions = [
    {
      title: "Execution",
      description:
        "We build and manage your website seamlessly from concept to launch.",
      icon: "execution",
    },
    {
      title: "Accountability",
      description:
        "We provide transparent reporting with clear, measurable performance metrics.",
      icon: "accountability",
    },
    {
      title: "Growth",
      description:
        "We optimize every aspect to scale your brand through web development.",
      icon: "growth",
    },
    {
      title: "Discovery",
      description:
        "We identify the ideal web solutions to resonate with your audience.",
      icon: "discovery",
    },
    {
      title: "Strategy",
      description:
        "We create data-driven web development strategies to maximize impact.",
      icon: "strategy",
    },
    {
      title: "Creativity",
      description:
        "We design intuitive, visually stunning websites that captivate and engage.",
      icon: "creativity",
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % solutions.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + solutions.length) % solutions.length
    );
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % solutions.length);
    }, 3500);

    return () => clearInterval(intervalRef.current);
  }, [solutions.length]);

  const handleManualNavigation = (direction) => {
    clearInterval(intervalRef.current);

    if (direction === "next") {
      nextSlide();
    } else {
      prevSlide();
    }

    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % solutions.length);
    }, 3500);
  };

  const renderIcon = (icon) => {
    const commonProps = {
      viewBox: "0 0 80 80",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    };

    switch (icon) {
      case "execution":
        return (
          <svg {...commonProps}>
            <circle cx="37" cy="37" r="17" />
            <circle cx="37" cy="37" r="7" />
            <path d="M37 13V8M37 66v-5M13 37H8M66 37h-5" />
            <path d="M23 17l-4-4M55 57l4 4M57 19l4-4" />
            <path d="M51 17l7 1-1 7" />
            <path d="M50 51l7 5-6 6" />
            <circle cx="57" cy="58" r="12" />
            <path d="M52 58l4 4 7-9" />
          </svg>
        );

      case "accountability":
        return (
          <svg {...commonProps}>
            <circle cx="37" cy="25" r="7" />
            <path d="M23 51c0-9 6-15 14-15s14 6 14 15" />
            <path d="M13 42a27 27 0 0 0 4 23" />
            <path d="M8 55l9 10 2-12" />
            <path d="M61 33a27 27 0 0 0-6-19" />
            <path d="M65 25l-10-11-2 12" />
            <rect x="48" y="47" width="5" height="11" />
            <rect x="57" y="40" width="5" height="18" />
            <path d="M45 63h22" />
          </svg>
        );

      case "growth":
        return (
          <svg {...commonProps}>
            <path d="M12 64h56" />
            <rect x="18" y="48" width="9" height="16" />
            <rect x="35" y="37" width="9" height="27" />
            <rect x="52" y="25" width="9" height="39" />
            <path d="M16 35l16-11 12 4 20-17" />
            <path d="M52 11h12v12" />
          </svg>
        );

      case "discovery":
        return (
          <svg {...commonProps}>
            <path d="M29 49h18M31 56h14M34 63h8" />
            <path d="M29 42c-9-10-3-25 9-25s18 15 9 25c-3 3-4 5-4 7H33c0-2-1-4-4-7Z" />
            <circle cx="55" cy="43" r="13" />
            <path d="M64 52l8 8" />
            <path d="M49 38h12M49 43h12M49 48h8" />
            <path d="M17 28l-4-4M21 16l-1-6M48 12l3-5" />
          </svg>
        );

      case "strategy":
        return (
          <svg {...commonProps}>
            <path d="M12 62h56" />
            <path d="M18 53l12-12 10 5 22-26" />
            <path d="M50 20h12v12" />
            <circle cx="18" cy="53" r="3" />
            <circle cx="30" cy="41" r="3" />
            <circle cx="40" cy="46" r="3" />
          </svg>
        );

      case "creativity":
        return (
          <svg {...commonProps}>
            <path d="M18 48c-8-1-12-8-9-15 2-5 8-8 14-6 2-10 13-14 21-8 5 4 6 10 4 15" />
            <path d="M14 48h37c7 0 11 5 11 11H18c-5 0-8-5-4-11Z" />
            <path d="M50 15l7-7 7 7-7 7z" />
            <path d="M55 28l-7 7M64 35l-7 7" />
            <path d="M23 56l5-8M36 56l5-8" />
            <path d="M13 16l-3-5M20 10V5M8 25H3" />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <section className="webdev-solutions-section">
        <div className="webdev-solutions-container">

          {/* SECTION HEADING */}
          <div className="webdev-solutions-heading">
            <h2>
              All-in-One Web Development Solutions Under
              <br />
              One Roof
            </h2>
          </div>

          {/* CAROUSEL */}
          <div className="webdev-carousel">
            <div className="webdev-carousel-window">
              <div
                className="webdev-carousel-track"
                style={{
                  transform: `translateX(calc(${activeIndex} * (var(--card-width) + var(--card-gap)) * -1))`,
                }}
              >
                {solutions.map((item, ) => (
                  <div
                    className="webdev-solution-card"
                    key={item.title}
                  >
                    <div className="webdev-card-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <div className="webdev-card-icon">
                      {renderIcon(item.icon)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ARROW CONTROLS */}
            <div className="webdev-carousel-controls">
              <button
                type="button"
                onClick={() => handleManualNavigation("prev")}
                aria-label="Previous solutions"
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M19 12H5M12 19l-7-7 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleManualNavigation("next")}
                aria-label="Next solutions"
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14m-7-7 7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

        </div>
      </section>

      <style>{`
        /* MAIN SECTION */
        .webdev-solutions-section {
          --card-width: 520px;
          --card-gap: 22px;

          width: 100%;
          min-height: 510px;
          background: #000;
          color: #fff;
          padding: 65px 0 45px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .webdev-solutions-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
        }

        /* HEADING */
        .webdev-solutions-heading {
          text-align: center;
          padding: 0 25px;
          margin-bottom: 62px;
        }

        .webdev-solutions-heading h2 {
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(34px, 3vw, 40px);
          font-weight: 400;
          line-height: 1.25;
          margin: 0;
        }

        /* CAROUSEL */
        .webdev-carousel {
          width: 100%;
          position: relative;
        }

        .webdev-carousel-window {
          width: 100%;
          overflow: hidden;
          padding: 0 12px;
          box-sizing: border-box;
        }

        .webdev-carousel-track {
          display: flex;
          gap: var(--card-gap);
          width: max-content;
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        /* CARDS */
        .webdev-solution-card {
          width: var(--card-width);
          height: 200px;
          flex: 0 0 var(--card-width);
          position: relative;
          background: #1b1b1b;
          border-radius: 27px;
          padding: 22px 24px;
          box-sizing: border-box;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          overflow: hidden;
        }

        .webdev-card-content {
          max-width: calc(100% - 115px);
          position: relative;
          z-index: 1;
        }

        .webdev-card-content h3 {
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 31px;
          font-weight: 400;
          line-height: 1.2;
          margin: 0 0 10px;
        }

        .webdev-card-content p {
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.55;
          margin: 0;
        }

        /* CIRCULAR ICON */
        .webdev-card-icon {
          width: 100px;
          height: 100px;
          flex-shrink: 0;
          border: 1.5px solid #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .webdev-card-icon svg {
          width: 75px;
          height: 75px;
        }

        /* ARROWS */
        .webdev-carousel-controls {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 22px;
          padding: 25px 30px 0;
        }

        .webdev-carousel-controls button {
          width: 24px;
          height: 24px;
          padding: 0;
          border: none;
          background: transparent;
          color: #fff;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .webdev-carousel-controls button:hover {
          opacity: 0.65;
          transform: scale(1.15);
        }

        .webdev-carousel-controls svg {
          width: 22px;
          height: 22px;
        }

        /* TABLET */
        @media (max-width: 1100px) {
          .webdev-solutions-section {
            --card-width: 440px;
          }

          .webdev-solution-card {
            height: 190px;
          }

          .webdev-card-content h3 {
            font-size: 27px;
          }

          .webdev-card-content p {
            font-size: 15px;
          }

          .webdev-card-icon {
            width: 85px;
            height: 85px;
          }

          .webdev-card-icon svg {
            width: 65px;
            height: 65px;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .webdev-solutions-section {
            --card-width: calc(100vw - 40px);
            --card-gap: 15px;
            min-height: 430px;
            padding: 50px 0 35px;
          }

          .webdev-solutions-heading {
            margin-bottom: 38px;
          }

          .webdev-solutions-heading h2 {
            font-size: 28px;
          }

          .webdev-solutions-heading h2 br {
            display: none;
          }

          .webdev-carousel-window {
            padding: 0 12px;
          }

          .webdev-solution-card {
            height: 185px;
            padding: 22px 18px;
            border-radius: 23px;
          }

          .webdev-card-content {
            max-width: calc(100% - 85px);
          }

          .webdev-card-content h3 {
            font-size: 25px;
          }

          .webdev-card-content p {
            font-size: 14px;
          }

          .webdev-card-icon {
            width: 68px;
            height: 68px;
          }

          .webdev-card-icon svg {
            width: 53px;
            height: 53px;
          }

          .webdev-carousel-controls {
            padding: 22px 22px 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .webdev-carousel-track {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}

export default WebDevelopmentSolutions;
