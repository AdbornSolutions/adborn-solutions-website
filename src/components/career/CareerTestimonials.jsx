import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import sayaliImage from "../../assets/images/team/sayali-kohad.jpg";
import dhanshreeImage from "../../assets/images/team/dhanshree-p1.webp";
import manasImage from "../../assets/images/team/manas-patni.jpg";

function CareerTestimonials() {
  const testimonials = [
    {
      image: sayaliImage,
      text: `"I joined as a junior developer and, within a year, I’ve grown into a full-stack role thanks to the training and mentorship provided."`,
      name: "Sayali Kohad",
      role: "Developer",
    },

    {
      image: dhanshreeImage,
      text: `"The culture here is amazing — open communication, innovation, and a focus on employee wellbeing. I truly feel valued as part of the team."`,
      name: "Dhanshree Joshi",
      role: "Digital Marketer",
    },

    {
      image: manasImage,
      text: `"Adborn Solutions encourages a healthy work-life balance while still pushing us to achieve our best. The flexibility has helped me grow in my role."`,
      name: "Manas Patni",
      role: "UIUX Designer",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(1);

  const nextTestimonial = () => {
    setActiveIndex(
      (prev) => (prev + 1) % testimonials.length
    );
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) =>
        (prev - 1 + testimonials.length) %
        testimonials.length
    );
  };

  const active = testimonials[activeIndex];

  return (
    <section className="career-testimonials">

      {/* TESTIMONIAL SECTION */}
      <div className="career-testimonial-container">

        {/* LEFT ARROW */}
        <button
          className="career-arrow career-arrow-left"
          onClick={prevTestimonial}
          aria-label="Previous testimonial"
        >
          <span />
        </button>

        {/* EMPLOYEE IMAGE */}
        <div className="career-person-image">
          <AnimatePresence mode="wait">
            <motion.img
              key={active.image}
              src={active.image}
              alt={active.name}
              initial={{
                opacity: 0,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
              }}
              transition={{
                duration: 0.35,
              }}
            />
          </AnimatePresence>
        </div>

        {/* TESTIMONIAL CONTENT */}
        <div className="career-testimonial-content">

          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={{
                opacity: 0,
                x: 25,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -25,
              }}
              transition={{
                duration: 0.35,
              }}
            >
              <p className="career-quote">
                {active.text}
              </p>

              <h3 className="career-name">
                {active.name}
              </h3>

              <p className="career-role">
                {active.role}
              </p>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* RIGHT ARROW */}
        <button
          className="career-arrow career-arrow-right"
          onClick={nextTestimonial}
          aria-label="Next testimonial"
        >
          <span />
        </button>

      </div>


      {/* UNLOCK SECTION */}
      <div className="career-potential">

        <motion.h2
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
        >
          Unlock Your True Potential with Us
        </motion.h2>


        {/* STATS */}
        <div className="career-stats">

          <div className="career-stat">
            <h3>2023</h3>
            <p>Year founded</p>
          </div>

          <div className="career-stat">
            <h3>200+</h3>
            <p>Employees</p>
          </div>

          <div className="career-stat">
            <h3>80%</h3>
            <p>Work remotely</p>
          </div>

          <div className="career-stat">
            <h3>4.9+</h3>
            <p>Rating on clutch</p>
          </div>

        </div>

      </div>


      <style>{`

        /* ==========================
           MAIN SECTION
        ========================== */

        .career-testimonials {
          width: 100%;
          min-height: 850px;

          background: #000;

          color: #fff;

          overflow: hidden;

          box-sizing: border-box;

          padding:
            55px 0 100px;
        }


        /* ==========================
           TESTIMONIAL
        ========================== */

        .career-testimonial-container {
          position: relative;

          width: 100%;
          max-width: 1280px;

          min-height: 350px;

          margin: 0 auto;

          padding: 0 80px;

          display: grid;

          grid-template-columns:
            430px
            minmax(400px, 560px);

          column-gap: 105px;

          align-items: center;

          box-sizing: border-box;
        }


        /* ==========================
           PERSON IMAGE
        ========================== */

        .career-person-image {
          width: 300px;
          height: 300px;

          justify-self: center;

          border-radius: 50%;

          overflow: hidden;

          background: #aaa;
        }

        .career-person-image img {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;

          border-radius: 50%;

          filter: grayscale(100%);
        }


        /* ==========================
           CONTENT
        ========================== */

        .career-testimonial-content {
          width: 100%;

          max-width: 570px;
        }

        .career-quote {
          margin: 0 0 28px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 18px;

          line-height: 1.45;

          font-weight: 600;
        }

        .career-name {
          margin: 0 0 8px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 18px;

          line-height: 1.3;

          font-weight: 700;
        }

        .career-role {
          margin: 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          line-height: 1.4;

          font-weight: 400;
        }


        /* ==========================
           ARROWS
        ========================== */

        .career-arrow {
          position: absolute;

          top: 50%;

          width: 45px;
          height: 70px;

          padding: 0;

          border: 0;

          background: transparent;

          cursor: pointer;

          transform: translateY(-50%);

          display: flex;

          align-items: center;

          justify-content: center;

          z-index: 10;
        }

        .career-arrow span {
          width: 21px;
          height: 21px;

          display: block;

          border-top:
            2px solid #fff;

          border-right:
            2px solid #fff;
        }

        .career-arrow-left {
          left: 10px;
        }

        .career-arrow-left span {
          transform: rotate(-135deg);
        }

        .career-arrow-right {
          right: 10px;
        }

        .career-arrow-right span {
          transform: rotate(45deg);
        }

        .career-arrow:hover span {
          opacity: 0.6;
        }


        /* ==========================
           POTENTIAL HEADING
        ========================== */

        .career-potential {
          width: 100%;

          max-width: 1280px;

          margin: 80px auto 0;

          padding: 0 40px;

          box-sizing: border-box;
        }

        .career-potential h2 {
          margin: 0 0 65px;

          text-align: center;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 38px;

          line-height: 1.2;

          font-weight: 400;
        }


        /* ==========================
           STATS
        ========================== */

        .career-stats {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          width: 100%;
        }

        .career-stat {
          text-align: center;
        }

        .career-stat h3 {
          margin: 0 0 18px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 38px;

          line-height: 1;

          font-weight: 400;
        }

        .career-stat p {
          margin: 0;

          color: #7028e6;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 23px;

          line-height: 1.2;

          font-weight: 400;
        }


        /* ==========================
           TABLET
        ========================== */

        @media (max-width: 1000px) {

          .career-testimonial-container {
            padding: 0 55px;

            grid-template-columns:
              350px
              minmax(320px, 1fr);

            column-gap: 55px;
          }

          .career-person-image {
            width: 270px;
            height: 270px;
          }

          .career-quote {
            font-size: 17px;
          }

          .career-potential h2 {
            font-size: 34px;
          }

          .career-stat h3 {
            font-size: 34px;
          }

          .career-stat p {
            font-size: 20px;
          }
        }


        /* ==========================
           MOBILE
        ========================== */

        @media (max-width: 700px) {

          .career-testimonials {
            min-height: auto;

            padding:
              55px 0 80px;
          }

          .career-testimonial-container {
            min-height: auto;

            padding: 0 45px;

            display: flex;

            flex-direction: column;

            align-items: center;

            gap: 35px;
          }

          .career-person-image {
            width: 250px;
            height: 250px;
          }

          .career-testimonial-content {
            max-width: 500px;

            text-align: left;
          }

          .career-quote {
            font-size: 16px;

            line-height: 1.5;
          }

          .career-name {
            font-size: 17px;
          }

          .career-role {
            font-size: 15px;
          }

          .career-arrow {
            top: 125px;
          }

          .career-arrow-left {
            left: 3px;
          }

          .career-arrow-right {
            right: 3px;
          }


          .career-potential {
            margin-top: 70px;

            padding: 0 25px;
          }

          .career-potential h2 {
            font-size: 30px;

            margin-bottom: 50px;
          }

          .career-stats {
            grid-template-columns:
              repeat(2, 1fr);

            row-gap: 45px;
          }

          .career-stat h3 {
            font-size: 31px;
          }

          .career-stat p {
            font-size: 17px;
          }
        }


        /* ==========================
           SMALL MOBILE
        ========================== */

        @media (max-width: 450px) {

          .career-person-image {
            width: 220px;
            height: 220px;
          }

          .career-quote {
            font-size: 15px;
          }

          .career-potential h2 {
            font-size: 27px;
          }

          .career-stats {
            grid-template-columns: 1fr;
          }
        }

      `}</style>
    </section>
  );
}

export default CareerTestimonials;