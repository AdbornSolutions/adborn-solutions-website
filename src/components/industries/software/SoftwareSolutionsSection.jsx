
import { useEffect, useState } from "react";
import {
  Megaphone,
  Settings,
  HandHeart,
  PenTool,
  BrainCircuit,
} from "lucide-react";

function SoftwareSolutionsSection() {
  const solutions = [
    {
      title: "Digital Advertising",
      description:
        "Targeted PPC, social ads optimized to drive leads, conversions, and measurable ROI for software.",
      Icon: Megaphone,
    },
    {
      title: "Website Optimization",
      description:
        "Enhance website SEO, speed, intuitive design to boost engagement, conversions for software brands.",
      Icon: Settings,
    },
    {
      title: "Customer Loyalty",
      description:
        "Retention and referral campaigns to foster loyalty, turning users into advocates for your software.",
      Icon: HandHeart,
    },
    {
      title: "Content Marketing",
      description:
        "Craft SEO-optimized content to drive traffic, establish authority, and boost engagement for your software.",
      Icon: PenTool,
    },
    {
      title: "Smart Strategy",
      description:
        "Data-driven, tailored strategies to scale software businesses, targeting audiences for measurable ROI.",
      Icon: BrainCircuit,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((previous) => (previous + 2) % solutions.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [solutions.length]);

  const visibleCards = [
    solutions[activeIndex],
    solutions[(activeIndex + 1) % solutions.length],
  ];

  return (
    <section className="software-solutions-section">
      <div className="software-solutions-container">

        {/* Heading */}
        <h2 className="software-solutions-heading">
          Comprehensive Software
          <br />
          Marketing Solutions
        </h2>

        {/* Automatic Swapping Cards */}
        <div className="software-solutions-grid">

          {visibleCards.map((item, index) => {
            const Icon = item.Icon;

            return (
              <article
                className="software-solution-card"
                key={`${item.title}-${activeIndex}`}
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >
                <div className="software-solution-text">
                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>

                <div className="software-solution-icon">
                  <Icon
                    size={52}
                    strokeWidth={1.5}
                  />
                </div>
              </article>
            );
          })}

        </div>

      </div>

      <style>{`

        .software-solutions-section {
          width: 100%;
          padding: 75px 4.5% 100px;
          background: #000000;
          color: #ffffff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .software-solutions-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
        }

        /* HEADING */

        .software-solutions-heading {
          margin: 0 auto;
          text-align: center;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.3;
          font-weight: 400;
        }

        /* CARDS GRID */

        .software-solutions-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
          width: 100%;
          margin-top: 68px;
        }

        /* CARD */

        .software-solution-card {
          position: relative;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 18px;
          min-height: 253px;
          padding: 20px 26px;
          background: #1d1d1d;
          border: 1px solid rgba(255,255,255,0.025);
          border-radius: 30px;
          box-sizing: border-box;
          overflow: hidden;

          animation: softwareCardEnter 0.65s ease both;

          transition:
            background 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease,
            transform 0.35s ease;
        }

        @keyframes softwareCardEnter {
          from {
            opacity: 0;
            transform: translateX(35px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .software-solution-card:hover {
          transform: translateY(-6px);
          background: #222222;
          border-color: rgba(110, 190, 255, 0.3);
          box-shadow:
            0 12px 35px rgba(0,0,0,0.35),
            0 0 18px rgba(60, 160, 255, 0.08);
        }

        /* TEXT */

        .software-solution-text {
          flex: 1;
          min-width: 0;
        }

        .software-solution-text h3 {
          margin: 0 0 13px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          line-height: 1.2;
          font-weight: 400;
        }

        .software-solution-text p {
          margin: 0;
          max-width: 455px;
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 19px;
          line-height: 1.65;
          font-weight: 400;
        }

        /* CIRCULAR ICON */

        .software-solution-icon {
          flex-shrink: 0;
          width: 110px;
          height: 110px;
          margin-top: -3px;
          border: 2px solid #e8e8e8;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;

          transition:
            transform 0.4s ease,
            border-color 0.4s ease,
            box-shadow 0.4s ease,
            color 0.4s ease;
        }

        .software-solution-card:hover .software-solution-icon {
          transform: scale(1.08);
          border-color: #9c8aff;
          color: #b8a9ff;
          box-shadow:
            0 0 15px rgba(139, 92, 246, 0.3),
            inset 0 0 12px rgba(139, 92, 246, 0.1);
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .software-solutions-section {
            padding: 65px 35px 80px;
          }

          .software-solutions-heading {
            font-size: 35px;
          }

          .software-solutions-grid {
            gap: 18px;
            margin-top: 50px;
          }

          .software-solution-card {
            min-height: 235px;
            padding: 22px;
          }

          .software-solution-text h3 {
            font-size: 27px;
          }

          .software-solution-text p {
            font-size: 16px;
          }

          .software-solution-icon {
            width: 85px;
            height: 85px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .software-solutions-section {
            padding: 55px 20px 65px;
          }

          .software-solutions-heading {
            font-size: 29px;
          }

          .software-solutions-grid {
            grid-template-columns: 1fr;
            gap: 18px;
            margin-top: 38px;
          }

          .software-solution-card {
            min-height: 210px;
            padding: 22px 18px;
            border-radius: 23px;
          }

          .software-solution-text h3 {
            font-size: 25px;
          }

          .software-solution-text p {
            font-size: 15px;
            line-height: 1.6;
          }

          .software-solution-icon {
            width: 72px;
            height: 72px;
          }

          .software-solution-icon svg {
            width: 38px;
            height: 38px;
          }
        }

        @media (max-width: 380px) {
          .software-solution-card {
            gap: 10px;
            padding: 19px 14px;
          }

          .software-solution-text h3 {
            font-size: 22px;
          }

          .software-solution-icon {
            width: 60px;
            height: 60px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .software-solution-card {
            animation: none;
            transition: none;
          }
        }

      `}</style>
    </section>
  );
}

export default SoftwareSolutionsSection;
