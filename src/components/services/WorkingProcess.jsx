

function WorkingProcess() {
  const processSteps = [
    {
      number: "01",
      icon: "⌕",
      title: "Insight",
      description:
        "Every great strategy starts with insight, unlocking hidden growth opportunities.",
    },
    {
      number: "02",
      icon: "▣",
      title: "Strategy",
      description:
        "Transforming objectives into tailored roadmaps powered by data, creativity, intelligence.",
    },
    {
      number: "03",
      icon: "⚙",
      title: "Implementation",
      description:
        "Turning ideas into impact with precision, innovation, and global excellence.",
    },
    {
      number: "04",
      icon: "◫",
      title: "Impact",
      description:
        "Delivering growth with measurable results, uncompromising quality, and maximum impact.",
    },
  ];

  return (
    <section className="working-process">
      <div className="working-process-header">
        <h2>Our Working Process</h2>

        <p>
          How We Accelerate Your
          <br />
          Business Growth
        </p>

        <div className="underline"></div>
      </div>

      <div className="process-grid">
        {processSteps.map((step) => (
          <div className="process-card" key={step.number}>
            <div className="process-icon">
              <span>{step.icon}</span>
            </div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>
          </div>
        ))}
      </div>

      <style>{`
        .working-process {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 70px 65px 90px;
          font-family: Arial, Helvetica, sans-serif;
        }

        .working-process-header {
          text-align: center;
          margin-bottom: 38px;
        }

        .working-process-header h2 {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.15;
          font-weight: 700;
        }

        .working-process-header p {
          margin: 10px 0 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 25px;
          line-height: 1.15;
          color: #fff;
        }

        .underline {
          width: 82px;
          height: 8px;
          margin: 2px auto 0;
          border-bottom: 3px wavy #fff;
        }

        .process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          max-width: 1295px;
          margin: 0 auto;
        }

        .process-card {
          min-height: 228px;
          border: 2px solid #414141;
          border-radius: 20px 0 20px 0;
          padding: 27px 25px 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          transition: border-color 0.3s ease;
        }

        .process-card:hover {
          border-color: #6c63ff;
        }

        .process-icon {
          height: 43px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 10px;
        }

        .process-icon span {
          font-size: 38px;
          line-height: 1;
          color: #fff;
        }

        .process-card h3 {
          margin: 0 0 18px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 24px;
          line-height: 1.2;
          font-weight: 700;
        }

        .process-card p {
          max-width: 260px;
          margin: 0;
          font-size: 18px;
          line-height: 1.5;
          color: #fff;
        }

        @media (max-width: 1000px) {
          .process-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .working-process {
            padding: 55px 20px 70px;
          }

          .working-process-header h2 {
            font-size: 32px;
          }

          .working-process-header p {
            font-size: 21px;
          }

          .process-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .process-card {
            min-height: 210px;
          }
        }
      `}</style>
    </section>
  );
}

export default WorkingProcess;