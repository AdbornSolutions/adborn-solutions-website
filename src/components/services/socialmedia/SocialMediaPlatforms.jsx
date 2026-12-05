import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import instagramIcon from "../../../assets/images/services/instagram.png";
import facebookIcon from "../../../assets/images/services/facebook.png";
import twitterIcon from "../../../assets/images/services/twitter.png";
import youtubeIcon from "../../../assets/images/services/youtube.png";

function SocialMediaPlatforms() {
  const platforms = [
    {
      name: "Instagram",
      icon: instagramIcon,
      description:
        "We create stunning visuals and campaigns that engage, convert, and grow your brand on Instagram — from stories to paid ads.",
      tags: [
        "Visual Storytelling",
        "Reel Creation",
        "Strategic Caption Writing",
        "Paid Campaigns & Boosting",
        "Branded Content",
        "Feed Aesthetics & Design",
      ],
    },
    {
      name: "Twitter",
      icon: twitterIcon,
      description:
        "We craft impactful, real-time messaging that captures attention and sparks action — turning Twitter into a powerful growth engine for your brand.",
      tags: [
        "Trend Surfing",
        "Sharp Copy",
        "Real-Time Posts",
        "Hashtag Strategy",
        "Engagement Loops",
        "Virality Tactics",
        "Influencer Outreach",
      ],
    },
    {
      name: "Facebook",
      icon: facebookIcon,
      description:
        "We build engaging Facebook campaigns that connect your brand with the right audience, strengthen communities, and drive measurable growth.",
      tags: [
        "Content Strategy",
        "Community Building",
        "Paid Advertising",
        "Audience Targeting",
        "Campaign Management",
        "Lead Generation",
      ],
    },
    {
      name: "YouTube",
      icon: youtubeIcon,
      description:
        "We turn video content into a powerful growth channel through strategic storytelling, optimized content, and campaigns designed to capture attention.",
      tags: [
        "Video Strategy",
        "YouTube SEO",
        "Shorts Creation",
        "Channel Growth",
        "Video Advertising",
        "Audience Retention",
      ],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // AUTOMATIC INFINITE SWAP
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % platforms.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [platforms.length]);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % platforms.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + platforms.length) % platforms.length
    );
  };

  const visiblePlatforms = [
    platforms[activeIndex],
    platforms[(activeIndex + 1) % platforms.length],
  ];

  return (
    <section className="social-platforms-section">
      <div className="social-platforms-container">

        {/* HEADING */}
        <motion.h2
          className="social-platforms-title"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          What We Do Best And Stand
          <br />
          Responsible For
        </motion.h2>

        {/* CARDS */}
        <div className="platform-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              className="platform-track"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{
                duration: 0.45,
                ease: "easeOut",
              }}
            >
              {visiblePlatforms.map((platform) => (
                <div className="platform-card" key={platform.name}>

                  {/* LEFT CONTENT */}
                  <div className="platform-content">
                    <h3>{platform.name}</h3>

                    <p>{platform.description}</p>

                    <div className="platform-tags">
                      {platform.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  {/* ICON */}
                  <div className="platform-icon-wrapper">
                    <img
                      src={platform.icon}
                      alt={`${platform.name} icon`}
                      className="platform-icon"
                    />
                  </div>

                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ARROWS */}
        <div className="platform-controls">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous"
          >
            ←
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next"
          >
            →
          </button>
        </div>

      </div>

      <style>{`
        .social-platforms-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 80px 0 110px;
          overflow: hidden;
        }

        .social-platforms-container {
          width: 100%;
          max-width: 1140px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        /* HEADING */

        .social-platforms-title {
          margin: 0 auto 52px;
          text-align: center;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 32px;
          line-height: 1.2;
          font-weight: 400;

          letter-spacing: -0.2px;
        }

        /* SLIDER */

        .platform-slider {
          width: 100%;
          overflow: hidden;
        }

        .platform-track {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          width: 100%;
        }

        /* CARD */

        .platform-card {
          position: relative;

          min-height: 196px;

          padding: 16px 20px 17px;

          background: #1b1b1b;

          border-radius: 22px;

          display: flex;
          align-items: flex-start;
          justify-content: space-between;

          box-sizing: border-box;

          overflow: hidden;
        }

        /* CONTENT */

        .platform-content {
          width: calc(100% - 100px);
          padding-right: 8px;
        }

        .platform-content h3 {
          margin: 0 0 10px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 25px;
          line-height: 1.1;
          font-weight: 700;
        }

        .platform-content p {
          margin: 0;

          max-width: 455px;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 13px;
          line-height: 1.45;
          font-weight: 400;
        }

        /* TAGS */

        .platform-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 9px;

          margin-top: 18px;
        }

        .platform-tags span {
          display: inline-flex;
          align-items: center;

          min-height: 22px;

          padding: 4px 8px;

          background: #050505;

          border-radius: 999px;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 9px;
          line-height: 1;

          white-space: nowrap;
        }

        /* ICON */

        .platform-icon-wrapper {
          width: 78px;
          height: 78px;

          margin-top: -4px;

          flex: 0 0 78px;

          display: flex;
          align-items: center;
          justify-content: center;
        }

        .platform-icon {
          width: 100%;
          height: 100%;

          object-fit: contain;

          display: block;
        }

        /* CONTROLS */

        .platform-controls {
          display: flex;
          justify-content: flex-end;
          align-items: center;

          gap: 24px;

          margin-top: 58px;

          padding-right: 18px;
        }

        .platform-controls button {
          width: auto;
          height: auto;

          padding: 0;

          border: 0;
          outline: none;

          background: transparent;

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 25px;
          line-height: 1;

          cursor: pointer;

          transition:
            transform 0.2s ease,
            opacity 0.2s ease;
        }

        .platform-controls button:hover {
          transform: translateX(3px);
          opacity: 0.7;
        }

        .platform-controls button:first-child:hover {
          transform: translateX(-3px);
        }

        /* TABLET */

        @media (max-width: 900px) {
          .social-platforms-section {
            padding: 70px 0 90px;
          }

          .social-platforms-title {
            font-size: 30px;
            margin-bottom: 42px;
          }

          .platform-track {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .platform-card {
            min-height: 190px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .social-platforms-section {
            padding: 60px 0 80px;
          }

          .social-platforms-container {
            padding: 0 18px;
          }

          .social-platforms-title {
            font-size: 26px;
            line-height: 1.25;
            margin-bottom: 34px;
          }

          .platform-card {
            min-height: 230px;
            padding: 18px 16px;
            border-radius: 18px;
          }

          .platform-content {
            width: calc(100% - 70px);
          }

          .platform-content h3 {
            font-size: 22px;
          }

          .platform-content p {
            font-size: 12px;
            line-height: 1.5;
          }

          .platform-icon-wrapper {
            width: 58px;
            height: 58px;
            flex-basis: 58px;
          }

          .platform-tags {
            gap: 7px;
            margin-top: 15px;
          }

          .platform-tags span {
            font-size: 8px;
            padding: 4px 7px;
          }

          .platform-controls {
            margin-top: 35px;
            padding-right: 5px;
            gap: 20px;
          }
        }
      `}</style>
    </section>
  );
}

export default SocialMediaPlatforms;