
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ChevronDown, Menu, X } from "lucide-react";

import logo from "../../assets/images/adborn_logo.jpg";

function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">

        {/* LOGO */}
        <Link to="/" className="navbar-logo">
          <img src={logo} alt="Adborn Solutions" />
        </Link>

        {/* DESKTOP NAV */}
        <div className="desktop-nav">

          {/* SERVICES */}
          <div
            className="nav-item dropdown-parent"
            onMouseEnter={() => setActiveDropdown("services")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="nav-title">
              <Link to="/services">Our Services</Link>

              <ChevronDown
                size={15}
                strokeWidth={2.5}
                className={
                  activeDropdown === "services"
                    ? "chevron active"
                    : "chevron"
                }
              />
            </div>

            <AnimatePresence>
              {activeDropdown === "services" && (
                <motion.div
                  className="mega-dropdown services-dropdown"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.18 }}
                >

                  {/* LEFT SIDE */}
                  <div className="services-dropdown-info">

                    <h3>Services</h3>

                    <p>
                      Tailored solutions to grow your business and
                      achieve your goals.
                    </p>

                    <Link
                      to="/services"
                      className="view-all-services"
                    >
                      View all Services <span>→</span>
                    </Link>

                  </div>

                  {/* RIGHT SIDE */}
                  <div className="services-dropdown-links">

                    <div className="services-link-column">

                      <Link to="/services/socialmedia">
                        Social Media
                      </Link>

                      <Link to="services/uiux">
                        UiUx
                      </Link>

                      <Link to="/services/seo">
                        SEO
                      </Link>

                      <Link to="services/email-marketing">
                        Email Marketing
                      </Link>

                      <Link to="services//webdevelopment">
                        Web Development
                      </Link>

                      <Link to="services/mobileapp">
                        Mobile App Development
                      </Link>

                    </div>

                    <div className="services-link-column">

                      <Link to="services/videoediting">
                        Video Editing
                      </Link>

                    </div>

                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* INDUSTRIES */}
          <div
            className="nav-item dropdown-parent"
            onMouseEnter={() => setActiveDropdown("industries")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="nav-title">
              <Link to="/industries">Industries</Link>

              <ChevronDown
                size={15}
                strokeWidth={2.5}
                className={
                  activeDropdown === "industries"
                    ? "chevron active"
                    : "chevron"
                }
              />
            </div>

            <AnimatePresence>
              {activeDropdown === "industries" && (
                <motion.div
                  className="mega-dropdown industries-dropdown"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.18 }}
                >

                  {/* LEFT SIDE */}
                  <div className="industries-dropdown-info">

                    <h3>Industries</h3>

                    <p>
                      Our strategies are tailored to meet the unique
                      challenges of each industry.
                    </p>

                    <Link
                      to="/industries"
                      className="view-all-industries"
                    >
                      View all Industries <span>→</span>
                    </Link>

                  </div>

                  {/* RIGHT SIDE */}
                  <div className="industries-dropdown-links">

                    <Link to="/industries/b2b">
                      B2B
                    </Link>

                    <Link to="/industries/software">
                      Software
                    </Link>

                    <Link to="/industries/ecommerce">
                      Ecommerce
                    </Link>

                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* NORMAL LINKS */}
          <Link to="/about" className="nav-link">
            About Us
          </Link>

          <Link to="/ourpeople" className="nav-link">
            Our People
          </Link>

          <Link to="/pricing" className="nav-link">
            Pricing
          </Link>

          <Link to="/career" className="nav-link">
            Career
          </Link>

        </div>

        {/* CALL BUTTON */}
        <Link
          to="/contact"
          className="call-button"
        >
          <Phone size={19} strokeWidth={2.5} />

          <span className="call-label">
            Book a Call
          </span>
        </Link>

        {/* MOBILE MENU ICON */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >

            <Link to="/services">Our Services</Link>
            <Link to="/services/socialmedia">Social Media</Link>
            <Link to="/uiux">UiUx</Link>
            <Link to="/services/seo">SEO</Link>
            <Link to="services/email-marketing">Email Marketing</Link>
            <Link to="services//webdevelopment">Web Development</Link>
            <Link to="services/mobileapp">Mobile App Development</Link>
            <Link to="/services/videoediting">Video Editing</Link>

            <Link to="/industries">Industries</Link>
            <Link to="/industries/b2b">B2B</Link>
            <Link to="/industries/software">Software</Link>
            <Link to="/industries/ecommerce">Ecommerce</Link>

            <Link to="/about">About Us</Link>
            <Link to="/ourpeople">Our People</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/career">Career</Link>

            <a
              href="tel:+917488049134"
              className="mobile-book-call"
            >
              <Phone size={18} />
              Book a Call
            </a>

          </motion.div>
        )}
      </AnimatePresence>

      <style>{`

        /* =========================================
           NAVBAR
        ========================================= */

        .navbar {
          position: fixed;
          top: 10px;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          height: 64px;
          background: #ffffff;
          border-radius: 50px;
          display: flex;
          align-items: center;
          padding: 0 18px 0 14px;
          z-index: 9999;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.07);
          font-family: Georgia, "Times New Roman", serif;
        }

        /* LOGO */

        .navbar-logo {
          display: flex;
          align-items: center;
          text-decoration: none;
          flex-shrink: 0;
        }

        .navbar-logo img {
          width: auto;
          height: 42px;
          display: block;
          object-fit: contain;
        }

        /* DESKTOP NAV */

        .desktop-nav {
          margin-left: auto;
          margin-right: 22px;
          display: flex;
          align-items: center;
          gap: 23px;
          height: 100%;
        }

        /* NAV LINKS */

        .nav-link,
        .nav-title a {
          position: relative;
          color: #111111;
          text-decoration: none;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          font-weight: 500;
          line-height: 1;
          white-space: nowrap;
          transition: color 0.2s ease;
        }

        .nav-link:hover,
        .nav-title a:hover {
          color: #6c63ff;
        }

        /* DROPDOWN TITLE */

        .nav-title {
          display: flex;
          align-items: center;
          gap: 7px;
          height: 64px;
          cursor: pointer;
        }

        .chevron {
          color: #111111;
          transition:
            transform 0.2s ease,
            color 0.2s ease;
        }

        .chevron.active {
          transform: rotate(180deg);
          color: #6c63ff;
        }

        /* DROPDOWN */

        .dropdown-parent {
          position: relative;
        }

        .mega-dropdown {
          position: absolute;
          top: 57px;
          left: 50%;
          transform: translateX(-50%);
          width: 680px;
          padding: 30px;
          background: #ffffff;
          border-radius: 30px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 45px;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.12);
          box-sizing: border-box;
        }

        .dropdown-column {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .dropdown-column a {
          color: #222222;
          text-decoration: none;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 500;
          transition:
            color 0.2s ease,
            padding-left 0.2s ease;
        }

        .dropdown-column a:hover {
          color: #6c63ff;
          padding-left: 4px;
        }

        /* =========================================
           SERVICES DROPDOWN - UPDATED
        ========================================= */

        .services-dropdown {
          width: 620px;
          padding: 25px 30px;
          grid-template-columns: 1.25fr 1fr;
          gap: 35px;
          border-radius: 14px;
          align-items: start;
        }

        .services-dropdown-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .services-dropdown-info h3 {
          margin: 0 0 19px;
          color: #222222;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 15px;
          font-weight: 500;
        }

        .services-dropdown-info p {
          margin: 0 0 18px;
          color: #666666;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1.6;
          font-weight: 400;
        }

        .view-all-services {
          color: #111111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .view-all-services span {
          display: inline-block;
          transition: transform 0.2s ease;
        }

        .view-all-services:hover {
          color: #6c63ff;
        }

        .view-all-services:hover span {
          transform: translateX(4px);
        }

        .services-dropdown-links {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          align-items: start;
        }

        .services-link-column {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .services-link-column a {
          color: #222222;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 400;
          line-height: 1.4;
          text-decoration: none;
          transition:
            color 0.2s ease,
            transform 0.2s ease;
        }

        .services-link-column a:hover {
          color: #6c63ff;
          transform: translateX(3px);
        }

        /* =========================================
           INDUSTRIES DROPDOWN
        ========================================= */

        .industries-dropdown {
          width: 540px;
          padding: 22px 25px;
          grid-template-columns: 1.5fr 0.65fr;
          gap: 25px;
          border-radius: 14px;
          align-items: start;
        }

        .industries-dropdown-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .industries-dropdown-info h3 {
          margin: 0 0 10px;
          color: #222222;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 15px;
          font-weight: 500;
        }

        .industries-dropdown-info p {
          margin: 0 0 12px;
          color: #666666;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
          line-height: 1.5;
        }

        .view-all-industries {
          color: #111111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .view-all-industries span {
          display: inline-block;
          transition: transform 0.2s ease;
        }

        .view-all-industries:hover {
          color: #6c63ff;
        }

        .view-all-industries:hover span {
          transform: translateX(4px);
        }

        .industries-dropdown-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-start;
        }

        .industries-dropdown-links a {
          color: #111111;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 11px;
          font-weight: 500;
          text-decoration: none;
          transition:
            color 0.2s ease,
            transform 0.2s ease;
        }

        .industries-dropdown-links a:hover {
          color: #6c63ff;
          transform: translateX(3px);
        }

        /* CALL BUTTON */

        .call-button {
          width: 54px;
          height: 54px;
          min-width: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 0;
          border-radius: 50px;
          background: linear-gradient(
            90deg,
            #6c63ff 0%,
            #a56eff 100%
          );
          color: #ffffff;
          text-decoration: none;
          overflow: hidden;
          white-space: nowrap;
          flex-shrink: 0;
          transition:
            width 0.35s ease,
            min-width 0.35s ease,
            padding 0.35s ease,
            box-shadow 0.3s ease;
        }

        .call-button:hover {
          width: 158px;
          min-width: 158px;
          padding: 0 18px;
          justify-content: center;
          box-shadow: 0 7px 22px rgba(108, 99, 255, 0.28);
        }

        .call-label {
          display: block;
          max-width: 0;
          opacity: 0;
          overflow: hidden;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          font-weight: 600;
          transition:
            max-width 0.3s ease,
            opacity 0.2s ease;
        }

        .call-button:hover .call-label {
          max-width: 105px;
          opacity: 1;
        }

        /* MOBILE TOGGLE */

        .mobile-toggle {
          display: none;
          border: none;
          background: transparent;
          color: #111111;
          cursor: pointer;
          padding: 5px;
        }

        /* MOBILE MENU */

        .mobile-menu {
          position: fixed;
          top: 84px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-height: calc(100vh - 110px);
          overflow-y: auto;
          background: #ffffff;
          border-radius: 25px;
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          z-index: 9998;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
          font-family: Georgia, "Times New Roman", serif;
        }

        .mobile-menu > a {
          color: #111111;
          text-decoration: none;
          font-size: 17px;
          font-weight: 500;
          padding: 11px 14px;
          border-radius: 12px;
        }

        .mobile-menu > a:hover {
          color: #6c63ff;
          background: #f5f3ff;
        }

        .mobile-book-call {
          margin-top: 8px;
          display: flex !important;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #ffffff !important;
          background: linear-gradient(
            90deg,
            #6c63ff,
            #a56eff
          ) !important;
          border-radius: 50px !important;
        }

        /* RESPONSIVE */

        @media (max-width: 1000px) {
          .navbar {
            width: 90%;
          }

          .desktop-nav {
            gap: 16px;
            margin-right: 15px;
          }

          .nav-link,
          .nav-title a {
            font-size: 16px;
          }

          .services-dropdown {
            width: 580px;
          }
        }

        @media (max-width: 850px) {
          .desktop-nav {
            display: none;
          }

          .call-button {
            display: none;
          }

          .mobile-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-left: auto;
          }

          .navbar {
            width: 90%;
            height: 60px;
            padding: 0 15px;
          }

          .navbar-logo img {
            height: 39px;
          }
        }

        @media (max-width: 480px) {
          .navbar {
            width: 94%;
            top: 8px;
            height: 58px;
            padding: 0 13px;
          }

          .navbar-logo img {
            height: 36px;
          }

          .mobile-menu {
            top: 75px;
            width: 92%;
          }
        }

      `}</style>
    </>
  );
}

export default Navbar;
