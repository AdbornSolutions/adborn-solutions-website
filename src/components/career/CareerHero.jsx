
import { motion } from "framer-motion";

// LOGO IMPORTS
import chandrika from "../../assets/images/chandrika-white.png";
import hackers from "../../assets/images/hackers-white.png";
import humthreads from "../../assets/images/humthreads-white.png";
import supreme from "../../assets/images/supreme-decore-white.png";
import vastuvan from "../../assets/images/vastuvan-white.png";
import arti from "../../assets/images/adbornbgremovelogo.png";
import kbeauty from "../../assets/images/k-beauty-white.png";

// CLIENT LOGOS
const logos = [
  { name: "Chandrika Ceramics", image: chandrika },
  { name: "Hackers", image: hackers },
  { name: "Hum Threads", image: humthreads },
  { name: "Supreme Decore", image: supreme },
  { name: "Vastuvann", image: vastuvan },
  { name: "Arti Agencies", image: arti },
  { name: "K Beauty", image: kbeauty },
];

// FLOATING JOB ROLES
const roles = [
  {
    name: "Graphic Designer",
    position: "top-[10px] left-[2%]",
  },
  {
    name: "SMM Manager",
    position: "top-[10px] right-[2%]",
  },
  {
    name: "Strategist",
    position: "bottom-[85px] left-[15%]",
  },
  {
    name: "Account Manager",
    position: "bottom-[85px] right-[12%]",
  },
];

export default function CareerHero() {
  return (
    <section className="relative w-full min-h-[690px] bg-black text-white overflow-hidden pt-[110px] font-sans">

      {/* HERO CONTAINER */}
      <div className="relative max-w-[1200px] min-h-[535px] mx-auto px-[30px] flex flex-col items-center">

        {/* FLOATING ROLE LABELS */}
        {roles.map((role, index) => (
          <motion.div
            key={role.name}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
            }}
            className={`absolute ${role.position} z-10 border border-[#8071d4] rounded-2xl px-[14px] py-2 text-[#8b82ff] text-[20px] font-normal whitespace-nowrap bg-black
            after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-[9px] after:border-l-[10px] after:border-r-[10px] after:border-t-[10px] after:border-l-transparent after:border-r-transparent after:border-t-[#8071d4]`}
          >
            {role.name}
          </motion.div>
        ))}

        {/* MAIN HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-center w-full mt-[65px] relative z-[2]"
        >
          <h1 className="font-serif font-extrabold text-[clamp(38px,4.4vw,64px)] leading-[1.28] tracking-[-1.5px] text-white">
            We’re Looking for Visionary
          </h1>

          <h2 className="font-serif font-extrabold text-[clamp(38px,4.4vw,64px)] leading-[1.28] tracking-[-1.5px] mt-2 bg-gradient-to-r from-[#6500f5] via-[#8d43d8] to-[#a28ad1] bg-clip-text text-transparent">
            Minds to Join Our Journey
          </h2>
        </motion.div>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-[1100px] text-center mt-[48px] text-[#858585] text-[clamp(16px,1.9vw,27px)] leading-[1.65] font-normal"
        >
          If you're driven, smart, enthusiastic, and seeking a fulfilling
          workplace, Adborn Solutions could be your final resume destination.
        </motion.p>

        {/* CTA BUTTON */}
        <motion.a
          href="#open-positions"
          whileHover={{
            scale: 1.06,
            boxShadow: "0px 0px 25px rgba(112,0,255,0.5)",
          }}
          whileTap={{ scale: 0.96 }}
          className="mt-[40px] w-[250px] h-[54px] rounded-full flex items-center justify-center text-white text-[23px] font-medium bg-gradient-to-r from-[#7100f5] to-[#5525bd] transition-all duration-300"
        >
          Grow With Us
        </motion.a>

      </div>

      {/* INFINITE LOGO SLIDER */}
      <div className="w-full overflow-hidden relative py-[10px]">

        <motion.div
          className="flex items-center w-max gap-[65px]"
          animate={{ x: "-50%" }}
          transition={{
            duration: 32,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="w-[135px] h-[95px] shrink-0 flex items-center justify-center"
            >
              <img
                src={logo.image}
                alt={logo.name}
                draggable="false"
                className="w-full h-full object-contain opacity-95 select-none"
              />
            </div>
          ))}
        </motion.div>

      </div>

      {/* RESPONSIVE STYLING */}
      <style>{`
        @media (max-width: 992px) {
          .career-mobile-placeholder {
            display: none;
          }
        }

        @media (max-width: 600px) {
          section {
            min-height: 620px;
            padding-top: 45px;
          }

          section > div:first-child {
            min-height: 490px;
            padding-left: 18px;
            padding-right: 18px;
          }

          section > div:first-child > div:nth-child(5) {
            margin-top: 30px;
          }
        }
      `}</style>

    </section>
  );
}
