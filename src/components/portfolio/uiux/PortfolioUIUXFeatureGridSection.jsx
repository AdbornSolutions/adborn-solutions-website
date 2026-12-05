import {
  Monitor,
  LayoutTemplate,
  PanelsTopLeft,
  MousePointerClick,
  Image as ImageIcon,
  Code2,
  List,
  Newspaper,
  FilePlus2,
  MonitorCheck,
  SunMoon,
  ScrollText,
  Type,
  CodeXml,
  Cuboid,
} from "lucide-react";

const features = [
  {
    icon: Monitor,
    title: "Responsive",
    subtitle: "Layout",
  },
  {
    icon: LayoutTemplate,
    title: "Header & Footer",
  },
  {
    icon: PanelsTopLeft,
    title: "Pre Built",
    subtitle: "Offcanvas",
  },
  {
    icon: MousePointerClick,
    title: "Creative",
    subtitle: "sliders",
  },
  {
    icon: ImageIcon,
    title: "Animation",
    subtitle: "Builder",
  },
  {
    icon: Code2,
    title: "CSS with",
    subtitle: "superpowers",
  },
  {
    icon: List,
    title: "Unique",
    subtitle: "Mega Menu",
  },
  {
    icon: Newspaper,
    title: "Unique blog",
    subtitle: "styles",
  },
  {
    icon: FilePlus2,
    title: "Unique",
    subtitle: "Archive Page",
  },
  {
    icon: MonitorCheck,
    title: "Marketing",
    subtitle: "popup",
  },
  {
    icon: SunMoon,
    title: "Dark and",
    subtitle: "Light Version",
  },
  {
    icon: ScrollText,
    title: "Smooth",
    subtitle: "Scrolling",
  },
  {
    icon: Type,
    title: "Advanced",
    subtitle: "Typography",
  },
  {
    icon: CodeXml,
    title: "Browser",
    subtitle: "Friendly Code",
  },
  {
    icon: Cuboid,
    title: "Animated",
    subtitle: "particles",
  },
];

function PortfolioUIUXFeatureGridSection() {
  return (
    <section className="uiux-feature-grid-section">
      <div className="uiux-feature-heading">
        <p>Features Included</p>

        <h2>
          Top-Notch
          <br />
          Features Included
        </h2>
      </div>

      <div className="uiux-feature-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div
              className="uiux-feature-card"
              key={index}
            >
              <div className="uiux-feature-icon">
                <Icon size={48} strokeWidth={1.8} />
              </div>

              <div className="uiux-feature-text">
                <span>{feature.title}</span>

                {feature.subtitle && (
                  <span>{feature.subtitle}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .uiux-feature-grid-section {
          width: 100%;
          min-height: 100vh;
          padding: 70px 0 100px;
          background: #000;
          color: #fff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .uiux-feature-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 54px;
        }

        .uiux-feature-heading p {
          margin: 0 0 20px;
          color: #ffffff;
          font-family:
            Arial,
            Helvetica,
            sans-serif;
          font-size: 16px;
          line-height: 1;
          font-weight: 400;
        }

        .uiux-feature-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family:
            Georgia,
            "Times New Roman",
            serif;
          font-size: 58px;
          line-height: 1.05;
          font-weight: 400;
          letter-spacing: -1px;
        }

        .uiux-feature-grid {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;

          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 22px 18px;
        }

        .uiux-feature-card {
          height: 175px;
          min-width: 0;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          background: #000;

          border: 2px solid rgba(90, 230, 255, 0.85);
          border-radius: 12px;

          box-shadow:
            0 0 8px rgba(66, 225, 255, 0.85),
            0 0 18px rgba(66, 225, 255, 0.45),
            inset 0 0 8px rgba(66, 225, 255, 0.08);

          box-sizing: border-box;
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .uiux-feature-card:hover {
          transform: translateY(-5px);

          box-shadow:
            0 0 12px rgba(66, 225, 255, 1),
            0 0 28px rgba(66, 225, 255, 0.65),
            inset 0 0 12px rgba(66, 225, 255, 0.12);
        }

        .uiux-feature-icon {
          height: 62px;
          display: flex;
          align-items: center;
          justify-content: center;

          color: #ffffff;

          filter:
            drop-shadow(0 0 4px rgba(115, 240, 255, 1))
            drop-shadow(0 0 9px rgba(60, 220, 255, 0.9));
        }

        .uiux-feature-text {
          margin-top: 10px;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 19px;
          line-height: 1.35;
          font-weight: 400;

          text-align: center;

          text-shadow:
            0 0 4px rgba(90, 235, 255, 1),
            0 0 9px rgba(70, 220, 255, 0.8);
        }

        .uiux-feature-text span {
          display: block;
        }

        @media (max-width: 1000px) {
          .uiux-feature-grid {
            grid-template-columns: repeat(3, 1fr);
            max-width: 760px;
          }

          .uiux-feature-heading h2 {
            font-size: 48px;
          }
        }

        @media (max-width: 700px) {
          .uiux-feature-grid {
            grid-template-columns: repeat(2, 1fr);
            max-width: 520px;
            gap: 18px;
          }

          .uiux-feature-card {
            height: 165px;
          }

          .uiux-feature-heading {
            margin-bottom: 40px;
          }

          .uiux-feature-heading h2 {
            font-size: 40px;
          }

          .uiux-feature-text {
            font-size: 17px;
          }
        }

        @media (max-width: 480px) {
          .uiux-feature-grid {
            grid-template-columns: 1fr;
            max-width: 300px;
          }

          .uiux-feature-heading {
            padding: 0 20px;
          }

          .uiux-feature-heading h2 {
            font-size: 34px;
          }

          .uiux-feature-card {
            height: 160px;
          }
        }
      `}</style>
    </section>
  );
}

export default PortfolioUIUXFeatureGridSection;