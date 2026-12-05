

const challenges = [
  {
    challenge: "My users find the navigation confusing and drop off quickly.",
    solution:
      "We design clear, intuitive navigation that guides users effortlessly and keeps them engaged.",
  },
  {
    challenge: "The design looks inconsistent across pages and platforms.",
    solution:
      "We deliver cohesive, brand-consistent designs across every page and platform.",
  },
  {
    challenge: "Our website loads too slowly and hurts engagement.",
    solution:
      "We enhance your website’s UI for seamless performance and improved user experience.",
  },
  {
    challenge: "Accessibility is poor — some users can’t interact properly.",
    solution:
      "We improve accessibility so every user can easily interact with your website.",
  },
  {
    challenge: "The user journey feels complicated and frustrating.",
    solution:
      "We streamline the user journey to make navigation simple and frustration-free.",
  },
  {
    challenge: "Our mobile experience is weak and loses customers.",
    solution:
      "We enhance your mobile experience to keep users engaged and boost customer retention.",
  },
];

function UIUXChallenges() {
  return (
    <>
      <section className="uiux-challenges">
        <div className="uiux-challenges-container">

          <div className="uiux-challenges-heading">
            <h2>
              Removing the Obstacles to Growth for
              <br />
              Small and Medium Businesses
            </h2>
          </div>

          <div className="uiux-challenges-grid">
            {challenges.map((item, index) => (
              <div className="uiux-challenge-card" key={index}>
                <span className="uiux-quote">“</span>

                <div className="uiux-card-content">
                  <h3>{item.challenge}</h3>
                  <p>{item.solution}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="uiux-challenges-cta">
            <a href="/contact">
              Let’s Fine-Tune Your Interface
            </a>
          </div>

        </div>
      </section>

      <style>{`
        .uiux-challenges {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 70px 5% 45px;
          overflow: hidden;
        }

        .uiux-challenges-container {
          max-width: 1320px;
          width: 100%;
          margin: 0 auto;
        }

        .uiux-challenges-heading {
          text-align: center;
          margin-bottom: 48px;
        }

        .uiux-challenges-heading h2 {
          color: #fff;
          font-size: clamp(28px, 3.1vw, 40px);
          line-height: 1.2;
          font-weight: 500;
          margin: 0;
        }

        .uiux-challenges-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .uiux-challenge-card {
          position: relative;
          min-height: 218px;
          background: #1c1c1c;
          border: 1px solid transparent;
          border-radius: 34px;
          padding: 32px 16px 22px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition:
            border-color 0.3s ease,
            background 0.3s ease,
            transform 0.3s ease;
        }

        .uiux-quote {
          color: #777;
          font-family: Georgia, serif;
          font-size: 64px;
          font-weight: 700;
          line-height: 0.8;
          height: 48px;
          display: block;
        }

        .uiux-card-content {
          margin-top: 20px;
        }

        .uiux-card-content h3 {
          color: #fff;
          font-size: 16px;
          line-height: 1.3;
          font-weight: 400;
          margin: 0;
        }

        .uiux-card-content p {
          color: #aaa;
          font-size: 14px;
          line-height: 1.4;
          margin: 10px 0 0;
          opacity: 0;
          max-height: 0;
          overflow: hidden;
          transition:
            opacity 0.3s ease,
            max-height 0.35s ease;
        }

        /* Show solution on hover */
        .uiux-challenge-card:hover {
          border-color: #7855dc;
          transform: translateY(-2px);
        }

        .uiux-challenge-card:hover .uiux-card-content p {
          opacity: 1;
          max-height: 100px;
        }

        .uiux-challenges-cta {
          display: flex;
          justify-content: center;
          margin-top: 76px;
        }

        .uiux-challenges-cta a {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          min-width: 330px;
          padding: 18px 35px;
          border-radius: 50px;
          background: linear-gradient(100deg, #5635c5, #9075bd);
          color: #fff;
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .uiux-challenges-cta a:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(120, 85, 220, 0.3);
        }

        /* Tablet */
        @media (max-width: 992px) {
          .uiux-challenges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }

          .uiux-challenge-card {
            min-height: 210px;
          }
        }

        /* Mobile */
        @media (max-width: 600px) {
          .uiux-challenges {
            padding: 45px 5% 55px;
          }

          .uiux-challenges-heading {
            margin-bottom: 30px;
          }

          .uiux-challenges-heading h2 {
            font-size: 25px;
          }

          .uiux-challenges-heading h2 br {
            display: none;
          }

          .uiux-challenges-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .uiux-challenge-card {
            min-height: 155px;
            border-radius: 26px;
            padding: 25px 18px;
          }

          /* Keep solution visible on touch devices */
          .uiux-card-content p {
            opacity: 1;
            max-height: 100px;
          }

          .uiux-challenges-cta {
            margin-top: 40px;
          }

          .uiux-challenges-cta a {
            min-width: unset;
            width: 100%;
            padding: 16px 20px;
            font-size: 14px;
          }
        }

        /* Devices without hover */
        @media (hover: none) {
          .uiux-card-content p {
            opacity: 1;
            max-height: 100px;
          }

          .uiux-challenge-card:hover {
            transform: none;
          }
        }
      `}</style>
    </>
  );
}

export default UIUXChallenges;
