
import { Link } from "react-router-dom";

import supremeDecor from "../../assets/images/supreme-decore-white.png";
import vastuvann from "../../assets/images/vastuvan-white.png";
import humThreads from "../../assets/images/humthreads-white.png";
import arti from "../../assets/images/adbornbgremovelogo.png";
import keauty from "../../assets/images/k-beauty-white.png";
import chandrika from "../../assets/images/chandrika-white.png";
import hackers from "../../assets/images/hackers-white.png";

function SoftwareIcon() {
  return (
    <svg viewBox="0 0 90 90" fill="none">
      <rect x="27" y="8" width="42" height="38" rx="8" stroke="currentColor" strokeWidth="2.2"/>
      <path d="M37 20h14v14H37zM42 25l4 4m0-4-4 4" stroke="currentColor" strokeWidth="2"/>
      <rect x="9" y="28" width="32" height="30" rx="7" stroke="currentColor" strokeWidth="2.2"/>
      <path d="M19 38h12M19 44h8" stroke="currentColor" strokeWidth="2"/>
      <path d="M53 49v8l-8 5v11l9 7 9-7V62l-8-5" stroke="currentColor" strokeWidth="2"/>
      <path d="M50 68l3 3 5-6" stroke="currentColor" strokeWidth="2"/>
      <path d="M24 60v7" stroke="currentColor" strokeWidth="2"/>
    </svg>
  );
}

function B2BIcon() {
  return (
    <svg viewBox="0 0 90 90" fill="none">
      <rect x="8" y="40" width="35" height="30" rx="3" stroke="currentColor" strokeWidth="2.2"/>
      <rect x="47" y="22" width="35" height="30" rx="3" stroke="currentColor" strokeWidth="2.2"/>
      <path d="M18 40v-7a7 7 0 0 1 14 0v7M57 22v-7a7 7 0 0 1 14 0v7" stroke="currentColor" strokeWidth="2"/>
      <path d="M8 51h35M47 34h35M25 48v7M64 31v7" stroke="currentColor" strokeWidth="2"/>
      <path d="M46 67l8-8 8 8M54 59v19M34 22l-8-8-8 8M26 14v17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function EcommerceIcon() {
  return (
    <svg viewBox="0 0 90 90" fill="none">
      <path d="M8 13h9l10 43h39l12-31H22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M29 48h34l8-18H25" stroke="currentColor" strokeWidth="2"/>
      <circle cx="35" cy="68" r="5" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="62" cy="68" r="5" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="47" cy="30" r="18" stroke="currentColor" strokeWidth="2.2"/>
      <path d="M29 30h36M47 12c-8 9-8 27 0 36M47 12c8 9 8 27 0 36M33 20h28M33 40h28" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  );
}

function IndustriesCategorySection() {
  const logos = [
    { image: supremeDecor, name: "The Supreme Decor" },
    { image: vastuvann, name: "Vastuvann" },
    { image: humThreads, name: "Hum Threads" },
    { image: arti, name: "Arti Agencies" },
    { image: keauty, name: "Keauty Beauty" },
    { image: chandrika, name: "Chandrika Ceramics" },
    { image: hackers, name: "Hackers" },
  ];

  const industries = [
    {
      title: "Software",
      description:
        "We transform your tech brilliance into powerful marketing, reaching decision-makers and generating high-quality, impactful leads.",
      icon: SoftwareIcon,
      link: "/industries/software",
    },
    {
      title: "B2B",
      description:
        "Innovation deserves influence. We craft strategies that turn your solutions into boardroom wins, accelerating decisions and boosting deal velocity.",
      icon: B2BIcon,
      link: "/industries/b2b",
    },
    {
      title: "E-commerce",
      description:
        "Your store deserves intelligent marketing. We create dynamic campaigns, AI retargeting, and seamless checkouts that turn traffic into sales.",
      icon: EcommerceIcon,
      link: "/industries/ecommerce",
    },
  ];

  return (
    <section className="industries-category-section">

      {/* INFINITE CLIENT LOGO SLIDER */}
      <div className="industry-logo-marquee">
        <div className="industry-logo-track">
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div className="industry-marquee-logo" key={index}>
              <img src={logo.image} alt={logo.name} />
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="industries-category-container">

        {/* LEFT TEXT */}
        <div className="industries-category-left">
          <h2>
            Any Industry. Any Ambition. We Power
            <br />
            Performance That Lasts.
          </h2>

          <p>
            We never compromise on quality for short-term profit.
            Our subscription model is designed for long-term, mutually
            rewarding partnerships.
          </p>
        </div>

        {/* RIGHT INDUSTRY LIST */}
        <div className="industries-category-right">

          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <Link
                to={industry.link}
                className="industry-category-card"
                key={industry.title}
              >
                <div className="industry-category-icon">
                  <Icon />
                </div>

                <div className="industry-category-content">
                  <h3>{industry.title}</h3>
                  <p>{industry.description}</p>
                </div>
              </Link>
            );
          })}

        </div>
      </div>

      <style>{`

        .industries-category-section {
          width: 100%;
          position: relative;
          overflow: hidden;
          background: #000;
          color: #fff;
          padding: 0 0 75px;
          box-sizing: border-box;
        }

        /* LOGO MARQUEE */

        .industry-logo-marquee {
          width: 100%;
          height: 205px;
          display: flex;
          align-items: center;
          overflow: hidden;
          position: relative;
          margin-bottom: 20px;
        }

        .industry-logo-marquee::before,
        .industry-logo-marquee::after {
          content: "";
          position: absolute;
          top: 0;
          width: 100px;
          height: 100%;
          z-index: 2;
          pointer-events: none;
        }

        .industry-logo-marquee::before {
          left: 0;
          background: linear-gradient(90deg, #000, transparent);
        }

        .industry-logo-marquee::after {
          right: 0;
          background: linear-gradient(270deg, #000, transparent);
        }

        .industry-logo-track {
          display: flex;
          align-items: center;
          width: max-content;
          gap: 65px;
          animation: industryLogoScroll 34s linear infinite;
          will-change: transform;
        }

        .industry-logo-marquee:hover .industry-logo-track {
          animation-play-state: paused;
        }

        .industry-marquee-logo {
          width: 135px;
          height: 125px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .industry-marquee-logo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          opacity: 0.95;
          transition: transform 0.35s ease, opacity 0.35s ease;
        }

        .industry-marquee-logo:hover img {
          transform: scale(1.12);
          opacity: 1;
        }

        @keyframes industryLogoScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.333%);
          }
        }

        /* MAIN LAYOUT */

        .industries-category-container {
          width: 100%;
          max-width: 1370px;
          margin: 0 auto;
          padding: 0 65px;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          align-items: center;
          gap: 70px;
          box-sizing: border-box;
        }

        /* LEFT CONTENT */

        .industries-category-left {
          max-width: 580px;
        }

        .industries-category-left h2 {
          margin: 0 0 17px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 31px;
          line-height: 1.28;
          font-weight: 700;
          letter-spacing: -0.35px;
        }

        .industries-category-left p {
          max-width: 475px;
          margin: 0;
          color: #999;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.65;
        }

        /* RIGHT CARDS */

        .industries-category-right {
          width: 100%;
          display: flex;
          flex-direction: column;
        }

        .industry-category-card {
          width: 100%;
          min-height: 143px;
          display: grid;
          grid-template-columns: 95px 1fr;
          align-items: center;
          gap: 25px;
          padding: 20px 0;
          color: #fff;
          text-decoration: none;
          border-bottom: 2px solid rgba(255,255,255,0.55);
          box-sizing: border-box;
          transition: padding 0.3s ease, border-color 0.3s ease;
        }

        .industry-category-card:last-child {
          border-bottom: none;
        }

        /* ICONS */

        .industry-category-icon {
          width: 85px;
          height: 85px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          transition: transform 0.35s ease, filter 0.35s ease;
        }

        .industry-category-icon svg {
          display: block;
          width: 75px;
          height: 75px;
          overflow: visible;
        }

        /* CARD TEXT */

        .industry-category-content h3 {
          margin: 0 0 7px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          line-height: 1.35;
          font-weight: 700;
        }

        .industry-category-content p {
          margin: 0;
          color: #d0d0d0;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* HOVER */

        .industry-category-card:hover {
          padding-left: 10px;
          border-bottom-color: #9b7aff;
        }

        .industry-category-card:hover .industry-category-icon {
          transform: scale(1.08);
          filter: drop-shadow(0 0 10px rgba(151, 112, 255, 0.55));
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .industry-logo-marquee {
            height: 175px;
          }

          .industry-logo-track {
            gap: 45px;
          }

          .industry-marquee-logo {
            width: 115px;
            height: 110px;
          }

          .industries-category-container {
            padding: 0 38px;
            gap: 35px;
          }

          .industries-category-left h2 {
            font-size: 27px;
          }

          .industry-category-card {
            grid-template-columns: 75px 1fr;
            gap: 15px;
          }

          .industry-category-icon {
            width: 70px;
            height: 70px;
          }

          .industry-category-icon svg {
            width: 65px;
            height: 65px;
          }
        }

        /* MOBILE */

        @media (max-width: 760px) {
          .industries-category-section {
            padding-bottom: 55px;
          }

          .industry-logo-marquee {
            height: 135px;
            margin-bottom: 25px;
          }

          .industry-logo-track {
            gap: 30px;
          }

          .industry-marquee-logo {
            width: 95px;
            height: 90px;
          }

          .industries-category-container {
            grid-template-columns: 1fr;
            gap: 30px;
            padding: 0 25px;
          }

          .industries-category-left h2 {
            font-size: 29px;
          }

          .industries-category-left h2 br {
            display: none;
          }

          .industries-category-left p {
            font-size: 15px;
          }

          .industry-category-card {
            min-height: 125px;
            grid-template-columns: 75px 1fr;
            gap: 15px;
            padding: 18px 0;
          }

          .industry-category-icon {
            width: 65px;
            height: 65px;
          }

          .industry-category-icon svg {
            width: 60px;
            height: 60px;
          }

          .industry-category-content h3 {
            font-size: 18px;
          }

          .industry-category-content p {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .industries-category-container {
            padding: 0 20px;
          }

          .industries-category-left h2 {
            font-size: 26px;
          }

          .industry-category-card {
            grid-template-columns: 60px 1fr;
            gap: 12px;
          }

          .industry-category-icon {
            width: 58px;
            height: 58px;
          }

          .industry-category-icon svg {
            width: 53px;
            height: 53px;
          }

          .industry-category-content h3 {
            font-size: 17px;
          }

          .industry-category-content p {
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .industry-logo-track {
            animation: none;
          }
        }

      `}</style>
    </section>
  );
}

export default IndustriesCategorySection;
