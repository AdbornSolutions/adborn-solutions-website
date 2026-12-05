
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Home } from "lucide-react";

function ErrorPage({ status = 404 }) {
  const isServerError = status === 500;

  return (
    <section className="error-page">
      <div className="error-content">

        <div className="error-icon">
          <AlertTriangle size={42} strokeWidth={1.5} />
        </div>

        <h1>{status}</h1>

        <h2>
          {isServerError
            ? "Something Went Wrong!"
            : "Page Not Found"}
        </h2>

        <p>
          {isServerError
            ? "We're experiencing a technical issue while loading this page. Please try again after some time."
            : "The page you're looking for doesn't exist or may have been moved. Please check the URL or return to our homepage."}
        </p>

        <div className="error-buttons">
          <Link to="/" className="error-home-button">
            <Home size={18} />
            Back to Home
          </Link>

          <button
            className="error-back-button"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        <div className="error-brand">
          AdBorn Solutions
        </div>

      </div>

      <style>{`
        .error-page {
          min-height: 75vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 20px;
          background: #000;
          color: #fff;
          box-sizing: border-box;
          text-align: center;
        }

        .error-content {
          width: 100%;
          max-width: 650px;
          margin: auto;
        }

        .error-icon {
          width: 85px;
          height: 85px;
          margin: 0 auto 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #8b5cf6;
          border-radius: 50%;
          color: #a879ff;
          background: rgba(139, 92, 246, 0.10);
        }

        .error-content h1 {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(75px, 12vw, 125px);
          line-height: 1;
          color: #a879ff;
          font-weight: 700;
        }

        .error-content h2 {
          margin: 18px 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(27px, 4vw, 38px);
          font-weight: 400;
          color: #fff;
        }

        .error-content p {
          max-width: 540px;
          margin: 0 auto;
          color: #aaa;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.7;
        }

        .error-buttons {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 35px;
        }

        .error-home-button,
        .error-back-button {
          min-height: 48px;
          padding: 0 24px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 30px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          text-decoration: none;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .error-home-button {
          color: #fff;
          background: linear-gradient(100deg, #6722d4, #3478ff);
          border: none;
        }

        .error-home-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(116, 66, 255, 0.3);
        }

        .error-back-button {
          color: #fff;
          background: transparent;
          border: 1px solid #777;
        }

        .error-back-button:hover {
          border-color: #a879ff;
          color: #a879ff;
        }

        .error-brand {
          margin-top: 65px;
          color: #666;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          letter-spacing: 1px;
        }

        @media (max-width: 550px) {
          .error-page {
            min-height: 70vh;
            padding: 60px 20px;
          }

          .error-content p {
            font-size: 14px;
          }

          .error-buttons {
            flex-direction: column;
          }

          .error-home-button,
          .error-back-button {
            width: 100%;
            max-width: 240px;
          }
        }
      `}</style>
    </section>
  );
}

export default ErrorPage;
