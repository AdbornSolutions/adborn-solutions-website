import { Link } from "react-router-dom";

function ServicesSection() {
  const services = [
    {
      title: "Social media",
      description:
        "Leverage social platforms to connect authentically, spark conversations, and boost brand engagement.",
      slug: "socialmedia",
    },
    {
      title: "SEO",
      description:
        "Data-driven SEO boosts visibility, drives targeted traffic, and fuels sustainable brand growth.",
      slug: "seo",
    },
    {
      title: "Paid media",
      description:
        "We craft data-driven ad campaigns that deliver measurable results, maximize ROI, and accelerate growth for your brand.",
      slug: "paid-media",
    },
    {
      title: "Paid social",
      description:
        "We design highly targeted social ad campaigns that increase brand visibility, engage the right audience, and accelerate conversions.",
      slug: "paid-social",
    },
    {
      title: "Email Marketing",
      description:
        "We craft personalized messages that engage audiences, drive action, and strengthen brand loyalty.",
      slug: "email-marketing",
    },
    {
      title: "PR",
      description:
        "Leverage media expertise to amplify presence, earn positive coverage, and build lasting credibility.",
      slug: "pr",
    },
    {
      title: "Video Marketing",
      description:
        "Turn views into conversions with creative video campaigns that tell your brand story in unforgettable ways.",
      slug: "videoediting",
    },
    {
      title: "Video Production",
      description:
        "Transform views into conversions with captivating video productions that tell your brand's story in unforgettable ways.",
      slug: "videoediting",
    },
    {
      title: "UI/UX DESIGN",
      description:
        "Transform user engagement into conversions with intuitive UI/UX designs that tell your brand's story in unforgettable ways.",
      slug: "uiux",
    },
    {
      title: "Community Management",
      description:
        "Strategically manage communities to inspire engagement, build trust, and strengthen brand loyalty.",
      slug: "community-management",
    },
    {
      title: "Website Development",
      description:
        "Design and develop websites that are intuitive, visually compelling, and optimized to convert visitors into loyal customers.",
      slug: "webdevelopment",
    },
    {
      title: "Lead Generation",
      description:
        "Design and develop websites that are intuitive, visually compelling, and optimized to convert visitors into loyal customers.",
      slug: "seo",
    },
    {
      title: "Mobile App Development",
      description:
        "Design and develop intuitive mobile apps that engage users, solve problems, and drive growth.",
      slug: "mobileapp",
    },
    {
      title: "Podcast Production",
      description:
        "Professionally crafted podcasts that captivate listeners, amplify your brand voice, and position your business as an industry authority.",
      slug: "videoediting",
    },
    {
      title: "Branding",
      description:
        "Craft distinctive branding strategies that build trust, inspire recognition, and make your brand unforgettable in a crowded marketplace.",
      slug: "branding",
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="services-container">

        {/* Breadcrumb */}
        <p className="services-breadcrumb">
          Homepage &gt; services
        </p>

        {/* Heading */}
        <h2>Our Services</h2>

        {/* Intro */}
        <p className="services-intro">
          We specialize in driving growth for B2B, blockchain, fintech,
          software, and high-growth startups. Explore how our tailored
          strategies can take your brand to the next level.
        </p>

        {/* Cards */}
        <div className="services-grid">
          {services.map((service) => (
            <Link
              to={`/services/${service.slug}`}
              className="service-card"
              key={service.slug}
            >
              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <span className="service-arrow">→</span>
            </Link>
          ))}
        </div>

      </div>

      <style>{`
        .services-section {
          width: 100%;
          background: #000;
          color: #fff;
        }

        .services-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 155px 40px 100px;
        }

        .services-breadcrumb {
          margin: 0 0 22px 0;
          color: #00a8ff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1.4;
        }

        .services-container h2 {
          margin: 0 0 18px 0;
          color: #fff;
          font-family:
            Georgia,
            "Times New Roman",
            serif;
          font-size: 48px;
          line-height: 1.1;
          font-weight: 400;
        }

        .services-intro {
          width: 100%;
          max-width: 600px;
          margin: 0 0 55px 0;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          line-height: 1.5;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          column-gap: 24px;
          row-gap: 24px;
        }

        /* CARD */
        .service-card {
          position: relative;

          min-height: 220px;
          padding: 28px 25px;

          background: #fff;
          color: #000;

          border-radius: 15px 0 15px 0;

          box-sizing: border-box;

          text-decoration: none;

          display: flex;
          flex-direction: column;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            background-color 0.3s ease;
        }

        /* HOVER */
        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 14px 35px rgba(255, 255, 255, 0.15);
          background: #fff;
        }

        .service-card h3 {
          margin: 0 0 18px 0;

          color: #000;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 19px;
          line-height: 1.25;
          font-weight: 700;
        }

        .service-card p {
          margin: 0;

          color: #000;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 16px;
          line-height: 1.5;
          font-weight: 400;
        }

        /* ARROW */
        .service-arrow {
          margin-top: auto;
          padding-top: 20px;

          color: #000;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 24px;
          line-height: 1;

          opacity: 0;

          transform: translateX(-8px);

          transition:
            opacity 0.3s ease,
            transform 0.3s ease;
        }

        .service-card:hover .service-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        @media (max-width: 1000px) {
          .services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .services-container {
            padding: 90px 20px 80px;
          }

          .services-container h2 {
            font-size: 38px;
          }

          .services-intro {
            font-size: 16px;
          }

          .services-grid {
            grid-template-columns: 1fr;
            row-gap: 18px;
          }

          .service-card {
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
}

export default ServicesSection;