import React from "react";
import { motion } from "framer-motion";

import logo1 from "../Images/sc-1.png";
import logo2 from "../Images/sc-2.png";
import logo3 from "../Images/sc-3.png";
import logo4 from "../Images/sc-4.png";
import logo5 from "../Images/sc-5.png";
// import logo6 from "../Images/chart.png"; // Removed

// Remove logo6 from the array
const logos = [logo1, logo2, logo3, logo4, logo5, logo1, logo2, logo3, logo4, logo5];

const SocialProofSection = () => {
  return (
    <section className="py-20 overflow-hidden bg-gradient-to-br from-[#2a0140] via-[#3b0066] to-[#14001f]">

      {/* Heading */}
      <h1 className="text-center text-white text-lg md:text-4xl font-semibold tracking-widest mb-12">
        WE'VE TRANSFORMED OPERATIONS FOR:
      </h1>

      {/* Moving logos */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex items-center gap-12 flex-nowrap min-w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="
                group
                relative
                flex items-center justify-center
                rounded-xl
                p-4
                bg-gradient-to-br from-white/20 via-white/10 to-white/5
                border border-white/20
                shadow-[0_10px_30px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.35)]
                transform-gpu
                transition-all duration-300 ease-out
                hover:shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_2px_0_rgba(255,255,255,0.5)]
              "
            >
              {/* Glow layer */}
              <span className="
                pointer-events-none
                absolute inset-0
                rounded-xl
                opacity-0
                group-hover:opacity-100
                transition
                bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.35),transparent_70%)]
              " />

              <img
                src={logo}
                alt="Company logo"
                className="
                  relative z-10
                  h-14 md:h-20
                  w-auto
                  object-contain
                  rounded-lg
                  drop-shadow-[0_6px_10px_rgba(0,0,0,0.6)]
                "
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProofSection;
