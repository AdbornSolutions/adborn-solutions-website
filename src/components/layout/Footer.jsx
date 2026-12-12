import { Link } from "react-router-dom";
import logo from "../../assets/images/adbornbgremovelogo.png";

function Footer() {
  const portfolioUrl = "https://adbornadvancenew.vercel.app/";

  return (
    <footer className="footer">
      <div className="footer-top-border" />

      <div className="footer-container">

        {/* LOGO */}
        <div className="footer-logo">
          <Link to="/">
            <img src={logo} alt="Adborn Solutions" />
          </Link>
        </div>

        {/* SERVICES */}
        <div className="footer-services">
          <h3>Services</h3>

          <div className="services-columns">
            <ul>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/services/social-media">Social Media</Link></li>
              <li><a href={portfolioUrl} target="_blank" rel="noopener noreferrer">UiUx</a></li>
              <li><Link to="/services/seo">SEO</Link></li>
              <li><Link to="/services">Email Marketing</Link></li>
              <li><Link to="/services">Video Production</Link></li>
              <li><Link to="/services">Web Development</Link></li>
              <li><Link to="/services">Mobile Development</Link></li>
            </ul>

            <ul>
              <li><Link to="/industries">Industries</Link></li>
              <li><Link to="/industries/ecommerce">Ecommerce</Link></li>
              <li><Link to="/industries/b2b">B2B</Link></li>
              <li><a href={portfolioUrl} target="_blank" rel="noopener noreferrer">Web Design</a></li>
              <li><Link to="/industries/software">Software Development</Link></li>
              <li><Link to="/services">Paid Media</Link></li>
            </ul>
          </div>
        </div>

        {/* COMPANY */}
        <div className="footer-company">
          <h3>Company</h3>

          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><a href={portfolioUrl} target="_blank" rel="noopener noreferrer">Success Stories</a></li>
            <li><Link to="/ourpeople">Our people</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/contact">Affiliate Program</Link></li>
            <li><Link to="/contact">Events</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/career">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href={portfolioUrl} target="_blank" rel="noopener noreferrer">Portfolio</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>Contact us</h3>

          <a href="mailto:Hr@adbornsolutions.com">
            Hr@adbornsolutions.com
          </a>

          <a href="tel:+917488049134">
            +91-7488 049 134
          </a>
        </div>

      </div>

      <div className="footer-bottom-border" />

      {/* COPYRIGHT */}
      <div className="footer-copyright">
        Copyright © 2026 AdBorn Solutions. All Rights Reserved
      </div>

      <style>{`
        .footer {
          width: 100%;
          background: #000;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          box-sizing: border-box;
        }

        .footer-top-border,
        .footer-bottom-border {
          width: 100%;
          height: 1px;
          background: rgba(255, 255, 255, 0.22);
        }

        .footer-container {
          width: 90%;
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2.2fr 3.8fr 2fr 2fr;
          column-gap: 60px;
          padding: var(--footer-space-top-desktop) 0 var(--footer-space-bottom-desktop);
          align-items: start;
          box-sizing: border-box;
        }

        .footer-logo {
          display: flex;
          align-items: flex-start;
        }

        .footer-logo img {
          width: 175px;
          height: auto;
          display: block;
          object-fit: contain;
        }

        .footer h3 {
          margin: 0 0 10px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 27px;
          font-weight: 400;
          line-height: 1.2;
        }

        .services-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 45px;
        }

        .footer ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer li {
          margin: 0;
          padding: 0;
        }

        .footer a {
          display: block;
          color: #fff;
          text-decoration: none;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.65;
          margin-bottom: 2px;
          transition: opacity 0.2s ease;
        }

        .footer a:hover {
          color: #a56bff;
          opacity: 0.9;
        }

        .footer-contact a {
          margin-bottom: 4px;
        }

        .footer-copyright {
          width: 100%;
          text-align: center;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 400;
          padding: 50px 20px 55px;
          line-height: 1.5;
          box-sizing: border-box;
        }

        @media (max-width: 1000px) {
          .footer-container {
            width: 90%;
            grid-template-columns: 1.5fr 2.5fr 1.5fr;
            column-gap: 35px;
            row-gap: 45px;
          }

          .footer-logo {
            grid-column: 1 / -1;
          }

          .footer-logo img {
            width: 170px;
          }

          .footer h3 {
            font-size: 25px;
          }
        }

        @media (max-width: 700px) {
          .footer-container {
            width: 88%;
            display: grid;
            grid-template-columns: 1fr;
            gap: 40px;
            padding: var(--footer-space-top-mobile) 0 var(--footer-space-bottom-mobile);
          }

          .footer-logo {
            grid-column: auto;
          }

          .footer-logo img {
            width: 165px;
          }

          .footer h3 {
            font-size: 24px;
            margin-bottom: 12px;
          }

          .services-columns {
            grid-template-columns: 1fr 1fr;
            column-gap: 30px;
          }

          .footer a {
            font-size: 14px;
            line-height: 1.7;
          }

          .footer-copyright {
            font-size: 13px;
            padding: 35px 15px 40px;
          }
        }

        @media (max-width: 450px) {
          .footer-container {
            width: 86%;
          }

          .services-columns {
            grid-template-columns: 1fr;
            row-gap: 25px;
          }

          .footer h3 {
            font-size: 23px;
          }

          .footer-logo img {
            width: 150px;
          }

          .footer a {
            font-size: 13px;
          }

          .footer-copyright {
            font-size: 12px;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;