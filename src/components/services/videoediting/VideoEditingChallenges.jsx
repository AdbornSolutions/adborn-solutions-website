
import { Quote } from "lucide-react";

function VideoEditingChallenges() {
  const challenges = [
    {
      question:
        "“I don’t really understand how the video editing process works — or why it’s better than just posting raw footage.”",
      solution:
        "Video editing transforms raw footage into a compelling story. It enhances pacing, adds music, graphics, and color grading, ensuring your message connects with your audience.",
    },
    {
      question:
        "“Why should I invest in professional video editing instead of using free apps or doing it myself?”",
      solution:
        "DIY or free tools often limit creativity and quality. Professional editing ensures polished visuals, seamless transitions, and platform-specific optimization to match your brand’s goals.",
    },
    {
      question:
        "“I tried editing videos before. It took too long, and the results looked unprofessional.”",
      solution:
        "Editing requires technical skill and experience. A professional saves you time and ensures high-quality output that engages viewers and boosts credibility.",
    },
    {
      question:
        "“I never know what I’m paying for — or what’s being done during editing.”",
      solution:
        "We provide a transparent workflow with previews and revisions. You’ll always know what’s happening and can give feedback before final delivery.",
    },
    {
      question:
        "“My videos feel disconnected — the visuals, audio, and branding don’t match.”",
      solution:
        "We align editing with your brand’s identity, adding custom intros, branded colors, audio balancing, and consistent style to create cohesive, engaging videos.",
    },
    {
      question:
        "“I need flexibility. What if my requirements change mid-project?”",
      solution:
        "Our editing process allows revisions and adjustments. Whether you want shorter clips, social media cuts, or new effects, we adapt to your needs without compromising quality.",
    },
  ];

  return (
    <section className="video-challenges-section">
      <div className="video-challenges-container">

        {/* HEADING */}

        <div className="video-challenges-heading">
          <h2>
            Challenges Clients Faced Before
            <br />
            Choosing Us
          </h2>

          <p>
            For over 8 years, we’ve rolled up our sleeves with hundreds
            of clients across a variety of industries to turn video
            editing challenges into measurable results.
          </p>
        </div>

        {/* CHALLENGES CARDS */}

        <div className="video-challenges-grid">

          {challenges.map((item, index) => (
            <div
              className="video-challenge-card"
              key={index}
            >

              {/* QUOTATION ICON */}

              <div className="video-challenge-quote">
                <Quote size={27} fill="currentColor" />
              </div>

              {/* QUESTION */}

              <h3>{item.question}</h3>

              {/* ANSWER - SHOW ONLY ON HOVER */}

              <p className="video-challenge-solution">
                {item.solution}
              </p>

            </div>
          ))}

        </div>

      </div>

      <style>{`

        /* MAIN SECTION */

        .video-challenges-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 35px 0 65px;
          box-sizing: border-box;
          overflow: visible;
        }

        .video-challenges-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }


        /* HEADING */

        .video-challenges-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .video-challenges-heading h2 {
          margin: 0 0 12px;
          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 38px;
          line-height: 1.2;
          font-weight: 700;
        }

        .video-challenges-heading p {
          max-width: 530px;
          margin: 0 auto;

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 14px;
          line-height: 1.55;
          font-weight: 400;
        }


        /* GRID */

        .video-challenges-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          align-items: stretch;
          width: 100%;
        }


        /* CARD */

        .video-challenge-card {
          position: relative;

          width: 100%;
          min-width: 0;
          min-height: 198px;
          height: auto;

          padding: 22px 15px;

          box-sizing: border-box;

          background: #1c1c1c;
          border: 1px solid transparent;
          border-radius: 27px;

          display: flex;
          flex-direction: column;

          cursor: default;

          transition:
            border-color 0.3s ease,
            background 0.3s ease;
        }


        /* PURPLE BORDER ON HOVER */

        .video-challenge-card:hover {
          border-color: #7950d9;
        }


        /* QUOTE ICON */

        .video-challenge-quote {
          height: 48px;
          flex-shrink: 0;

          color: #777;

          display: flex;
          align-items: flex-start;
        }

        .video-challenge-quote svg {
          transform: rotate(180deg);
          stroke-width: 1.5;
        }


        /* QUESTION */

        .video-challenge-card h3 {
          margin: 0 0 12px;
          padding: 0;

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 14px;
          line-height: 1.4;
          font-weight: 400;
        }


        /* ANSWER - HIDDEN BY DEFAULT */

        .video-challenge-solution {
          display: none;

          margin: 0;
          padding: 0;

          color: #aaa;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 12px;
          line-height: 1.5;
          font-weight: 400;
        }


        /* SHOW ANSWER ONLY WHEN MOUSE HOVERS */

        .video-challenge-card:hover .video-challenge-solution {
          display: block;
          animation: challengeFadeIn 0.3s ease;
        }


        /* ANIMATION */

        @keyframes challengeFadeIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }


        /* TABLET */

        @media (max-width: 1000px) {

          .video-challenges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .video-challenges-heading h2 {
            font-size: 34px;
          }

        }


        /* MOBILE */

        @media (max-width: 600px) {

          .video-challenges-section {
            padding: 30px 0 45px;
          }

          .video-challenges-container {
            padding: 0 18px;
          }

          .video-challenges-heading {
            margin-bottom: 30px;
          }

          .video-challenges-heading h2 {
            font-size: 27px;
          }

          .video-challenges-heading p {
            font-size: 13px;
          }

          .video-challenges-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .video-challenge-card {
            min-height: 155px;
            padding: 20px 17px;
            border-radius: 22px;
          }

          .video-challenge-quote {
            height: 40px;
          }

          .video-challenge-card h3 {
            font-size: 14px;
          }

          .video-challenge-solution {
            font-size: 12px;
          }

        }

      `}</style>
    </section>
  );
}

export default VideoEditingChallenges;
