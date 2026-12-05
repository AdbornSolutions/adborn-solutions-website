
import { useEffect, useRef } from "react";
import {
  Target,
  Link2,
  Settings,
  ShieldCheck,
  BarChart3,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

function SEOServiceCarousel() {
  const carouselRef = useRef(null);

  const services = [
    {
      title: "Targeting",
      description:
        "Identify relevant keywords that user are searching for and optimize content, headings, and meta tags around them to drive targeted traffic.",
      Icon: Target,
    },
    {
      title: "On-Page SEO",
      description:
        "Improve website structure, internal linking, URL optimization, and content readability to ensure search engines and users can easily navigate and understand the site.",
      Icon: Link2,
    },
    {
      title: "Technical SEO",
      description:
        "Fix issues like site speed, mobile responsiveness, crawl errors, XML sitemaps, and structured data to help search engines index and rank the site properly.",
      Icon: Settings,
    },
    {
      title: "Authority",
      description:
        "Create high-quality, engaging content that provides value and earn backlinks from authoritative websites to boost domain authority and trustworthiness.",
      Icon: ShieldCheck,
    },
    {
      title: "Insights",
      description:
        "Track key metrics like traffic, rankings, bounce rates, and conversions using tools like Google Analytics and Search Console, and refine strategies based on data insights.",
      Icon: BarChart3,
    },
  ];

  const repeatedServices = [
    ...services,
    ...services,
    ...services,
  ];

  // INITIAL POSITION AND AUTOMATIC INFINITE SLIDER
  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    let interval;

    const getStep = () => {
      const firstCard = carousel.firstElementChild;

      if (!firstCard) return 0;

      const cardWidth = firstCard.getBoundingClientRect().width;
      const gap = parseFloat(
        window.getComputedStyle(carousel).columnGap
      ) || 20;

      return cardWidth + gap;
    };

    const setInitialPosition = () => {
      const step = getStep();

      if (step) {
        carousel.scrollLeft = step * services.length;
      }
    };

    const startCarousel = () => {
      interval = setInterval(() => {
        const step = getStep();

        if (step) {
          carousel.scrollBy({
            left: step,
            behavior: "smooth",
          });
        }
      }, 3500);
    };

    const resetPosition = () => {
      const step = getStep();
      const oneSetWidth = step * services.length;

      if (!step) return;

      if (carousel.scrollLeft >= oneSetWidth * 2) {
        carousel.scrollLeft = oneSetWidth;
      }

      if (carousel.scrollLeft <= 0) {
        carousel.scrollLeft = oneSetWidth;
      }
    };

    setInitialPosition();
    startCarousel();

    carousel.addEventListener("scroll", resetPosition);

    return () => {
      clearInterval(interval);
      carousel.removeEventListener("scroll", resetPosition);
    };
  }, );

  // MANUAL PREVIOUS BUTTON
  const handlePrevious = () => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const firstCard = carousel.firstElementChild;

    if (!firstCard) return;

    const gap =
      parseFloat(window.getComputedStyle(carousel).columnGap) || 20;

    const step = firstCard.getBoundingClientRect().width + gap;

    carousel.scrollBy({
      left: -step,
      behavior: "smooth",
    });
  };

  // MANUAL NEXT BUTTON
  const handleNext = () => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const firstCard = carousel.firstElementChild;

    if (!firstCard) return;

    const gap =
      parseFloat(window.getComputedStyle(carousel).columnGap) || 20;

    const step = firstCard.getBoundingClientRect().width + gap;

    carousel.scrollBy({
      left: step,
      behavior: "smooth",
    });
  };

  return (
    <section className="seo-services-carousel">

      {/* SECTION HEADING */}
      <div className="seo-services-heading">
        <h2>
          Every SEO Service You Could Wish for
          <br />
          All Under One Roof
        </h2>
      </div>

      {/* CAROUSEL */}
      <div
        className="seo-services-track"
        ref={carouselRef}
      >
        {repeatedServices.map((service, index) => {
          const Icon = service.Icon;

          return (
            <div
              className="seo-service-card"
              key={`${service.title}-${index}`}
            >

              {/* CARD CONTENT */}
              <div className="seo-service-content">

                <h3>{service.title}</h3>

                <p>{service.description}</p>

              </div>

              {/* CIRCULAR ICON */}
              <div className="seo-service-icon">
                <Icon
                  size={49}
                  strokeWidth={2}
                />
              </div>

            </div>
          );
        })}
      </div>

      {/* CAROUSEL ARROWS */}
      <div className="seo-carousel-controls">

        <button
          type="button"
          onClick={handlePrevious}
          aria-label="Previous SEO services"
          className="seo-carousel-arrow"
        >
          <ArrowLeft size={22} strokeWidth={2.5} />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next SEO services"
          className="seo-carousel-arrow"
        >
          <ArrowRight size={22} strokeWidth={2.5} />
        </button>

      </div>

      <style>{`

        /* =====================================
           MAIN SECTION
        ===================================== */

        .seo-services-carousel {
          width: 100%;
          background: #000000;
          color: #ffffff;
          padding: 75px 0 65px;
          box-sizing: border-box;
          overflow: hidden;
        }

        /* =====================================
           HEADING
        ===================================== */

        .seo-services-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 62px;
          padding: 0 20px;
          box-sizing: border-box;
        }

        .seo-services-heading h2 {
          margin: 0;
          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 40px;
          font-weight: 400;
          line-height: 1.25;
        }

        /* =====================================
           CAROUSEL TRACK
        ===================================== */

        .seo-services-track {
          width: 100%;
          display: flex;
          gap: 20px;

          overflow-x: auto;
          overflow-y: hidden;

          padding: 0 12px;

          box-sizing: border-box;

          scroll-behavior: smooth;
          scroll-snap-type: x mandatory;

          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .seo-services-track::-webkit-scrollbar {
          display: none;
        }

        /* =====================================
           SERVICE CARD
        ===================================== */

        .seo-service-card {
          position: relative;

          flex: 0 0 clamp(400px, 38vw, 548px);

          height: 230px;
          min-height: 230px;

          box-sizing: border-box;

          background: #1b1b1b;

          border-radius: 27px;

          padding: 23px 25px;

          display: flex;
          align-items: flex-start;

          overflow: hidden;

          scroll-snap-align: start;

          transition:
            background 0.3s ease,
            transform 0.3s ease;
        }

        .seo-service-card:hover {
          background: #202020;
          transform: translateY(-2px);
        }

        /* =====================================
           CARD CONTENT
        ===================================== */

        .seo-service-content {
          width: calc(100% - 105px);
          position: relative;
          z-index: 2;
        }

        .seo-service-content h3 {
          margin: 0 0 12px;

          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 30px;
          line-height: 1.2;
          font-weight: 400;
        }

        .seo-service-content p {
          margin: 0;

          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 19px;
          line-height: 1.5;
          font-weight: 400;
        }

        /* =====================================
           CIRCULAR ICON
        ===================================== */

        .seo-service-icon {
          position: absolute;

          top: 15px;
          right: 24px;

          width: 101px;
          height: 101px;

          border: 2px solid #ffffff;
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          color: #ffffff;

          box-sizing: border-box;

          flex-shrink: 0;
        }

        /* =====================================
           ARROW CONTROLS
        ===================================== */

        .seo-carousel-controls {
          width: 100%;

          display: flex;
          align-items: center;
          justify-content: flex-end;

          gap: 18px;

          padding: 0 45px;
          margin-top: 90px;

          box-sizing: border-box;
        }

        .seo-carousel-arrow {
          width: 30px;
          height: 30px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: none;
          outline: none;

          background: transparent;

          color: #ffffff;

          padding: 0;

          cursor: pointer;

          transition:
            color 0.25s ease,
            transform 0.25s ease;
        }

        .seo-carousel-arrow:hover {
          color: #9564ed;
          transform: scale(1.15);
        }

        /* =====================================
           TABLET
        ===================================== */

        @media (max-width: 900px) {

          .seo-services-carousel {
            padding: 60px 0 50px;
          }

          .seo-services-heading {
            margin-bottom: 45px;
          }

          .seo-services-heading h2 {
            font-size: 32px;
          }

          .seo-service-card {
            flex-basis: 440px;
            height: 220px;
            min-height: 220px;
            padding: 22px;
          }

          .seo-service-content {
            width: calc(100% - 95px);
          }

          .seo-service-content h3 {
            font-size: 25px;
          }

          .seo-service-content p {
            font-size: 16px;
          }

          .seo-service-icon {
            width: 85px;
            height: 85px;
            right: 18px;
          }

          .seo-carousel-controls {
            margin-top: 65px;
            padding: 0 30px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 600px) {

          .seo-services-carousel {
            padding: 50px 0 40px;
          }

          .seo-services-heading {
            margin-bottom: 35px;
            padding: 0 18px;
          }

          .seo-services-heading h2 {
            font-size: 25px;
            line-height: 1.3;
          }

          .seo-services-track {
            gap: 16px;
            padding: 0 12px;
          }

          .seo-service-card {
            flex-basis: 86vw;
            height: 225px;
            min-height: 225px;

            padding: 22px 18px;

            border-radius: 21px;
          }

          .seo-service-content {
            width: calc(100% - 75px);
          }

          .seo-service-content h3 {
            font-size: 23px;
            margin-bottom: 13px;
          }

          .seo-service-content p {
            font-size: 15px;
            line-height: 1.55;
          }

          .seo-service-icon {
            width: 67px;
            height: 67px;

            top: 17px;
            right: 14px;
          }

          .seo-service-icon svg {
            width: 34px;
            height: 34px;
          }

          .seo-carousel-controls {
            gap: 15px;
            padding: 0 22px;
            margin-top: 45px;
          }

          .seo-carousel-arrow {
            width: 32px;
            height: 32px;
          }
        }

        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {

          .seo-services-heading h2 {
            font-size: 22px;
          }

          .seo-service-card {
            flex-basis: 88vw;
            height: 230px;
            min-height: 230px;
            padding: 20px 15px;
          }

          .seo-service-content {
            width: calc(100% - 65px);
          }

          .seo-service-content h3 {
            font-size: 21px;
          }

          .seo-service-content p {
            font-size: 14px;
          }

          .seo-service-icon {
            width: 58px;
            height: 58px;
            right: 11px;
          }

          .seo-service-icon svg {
            width: 29px;
            height: 29px;
          }
        }

      `}</style>

    </section>
  );
}

export default SEOServiceCarousel;
