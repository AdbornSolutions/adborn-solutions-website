
import {
  Magnet,
  Clapperboard,
  Users,
  HandHeart,
} from "lucide-react";

function VideoEditingSolutions() {
  const services = [
    {
      title: "Promotional Videos",
      description:
        "Capture attention with stunning promotional video editing. Engage your audience with expertly edited promotional videos that tell your brand’s compelling story.",
      icon: Magnet,
    },
    {
      title: "Corporate Videos",
      description:
        "Professional corporate videos that inspire confidence. Craft compelling corporate videos that elevate your brand and engage stakeholders with professionalism.",
      icon: Clapperboard,
    },
    {
      title: "Training Videos",
      description:
        "Clear, engaging training videos that educate. Transform learning with professionally edited training videos that engage and empower your audience.",
      icon: Users,
    },
    {
      title: "Social Media Videos",
      description:
        "Boost engagement with dynamic social media videos. Create scroll-stopping social media videos that captivate audiences and amplify your brand’s reach.",
      icon: HandHeart,
    },
  ];

  return (
    <section className="video-solutions-section">
      <div className="video-solutions-container">

        {/* TOP CONTENT */}

        <div className="video-solutions-header">

          <h2>
            Achieve your business goals
            <br />
            with <span>video editing solutions</span>
          </h2>

          <p>
            Our skilled video editors specialize in a wide range of
            editing services. Here’s what we deliver:
          </p>

        </div>

        {/* SERVICE CARDS */}

        <div className="video-solutions-grid">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                className={`video-solution-card video-card-${index + 1}`}
                key={service.title}
              >

                <div className="video-solution-card-top">
                  <h3>{service.title}</h3>

                  <div className="video-solution-icon">
                    <Icon size={42} strokeWidth={1.6} />
                  </div>
                </div>

                <p>{service.description}</p>

              </div>
            );
          })}

        </div>

      </div>

      <style>{`

        .video-solutions-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 65px 0 80px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .video-solutions-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }

        /* HEADER */

        .video-solutions-header {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: start;
          gap: 60px;
          margin-bottom: 45px;
        }

        .video-solutions-header h2 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.2;
          font-weight: 400;
        }

        .video-solutions-header h2 span {
          color: #8060c9;
        }

        .video-solutions-header > p {
          margin: 16px 0 0;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 20px;
          line-height: 1.5;
          max-width: 500px;
        }

        /* CARDS GRID */

        .video-solutions-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          align-items: start;
          gap: 22px;
          padding-top: 0;
        }

        /* INDIVIDUAL CARD */

        .video-solution-card {
          position: relative;
          width: 100%;
          min-height: 300px;
          padding: 25px 24px;
          box-sizing: border-box;

          background: #000;
          border: 2px solid #b9faff;
          border-radius: 5px;

          box-shadow:
            0 0 5px rgba(100, 235, 255, 0.65),
            inset 0 0 4px rgba(100, 235, 255, 0.12);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        /* STAGGERED CARD POSITIONS */

        .video-card-1 {
          margin-top: 115px;
        }

        .video-card-2 {
          margin-top: 65px;
        }

        .video-card-3 {
          margin-top: 15px;
        }

        .video-card-4 {
          margin-top: -35px;
        }

        /* CARD HOVER */

        .video-solution-card:hover {
          box-shadow:
            0 0 12px rgba(100, 235, 255, 0.8),
            0 0 25px rgba(100, 235, 255, 0.2);
        }

        /* CARD TITLE + ICON */

        .video-solution-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 12px;
        }

        .video-solution-card h3 {
          margin: 0;
          max-width: 175px;
          color: #fff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.25;
          font-weight: 400;
        }

        .video-solution-icon {
          flex-shrink: 0;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* DESCRIPTION */

        .video-solution-card > p {
          margin: 0;
          color: #fff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.8;
          font-weight: 400;
        }

        /* TABLET */

        @media (max-width: 1050px) {

          .video-solutions-header {
            gap: 30px;
          }

          .video-solutions-header h2 {
            font-size: 34px;
          }

          .video-solutions-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 22px;
          }

          .video-card-1,
          .video-card-2,
          .video-card-3,
          .video-card-4 {
            margin-top: 0;
          }

          .video-card-2,
          .video-card-4 {
            transform: translateY(35px);
          }

        }

        /* MOBILE */

        @media (max-width: 650px) {

          .video-solutions-section {
            padding: 55px 0;
          }

          .video-solutions-container {
            padding: 0 18px;
          }

          .video-solutions-header {
            grid-template-columns: 1fr;
            gap: 15px;
            margin-bottom: 35px;
          }

          .video-solutions-header h2 {
            font-size: 30px;
          }

          .video-solutions-header > p {
            margin: 0;
            font-size: 16px;
          }

          .video-solutions-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .video-card-1,
          .video-card-2,
          .video-card-3,
          .video-card-4 {
            margin-top: 0;
            transform: none;
          }

          .video-solution-card {
            min-height: 230px;
            padding: 24px 20px;
          }

          .video-solution-card h3 {
            font-size: 22px;
          }

          .video-solution-card > p {
            font-size: 15px;
            line-height: 1.65;
          }

        }

      `}</style>
    </section>
  );
}

export default VideoEditingSolutions;
