import React from "react";
import { motion } from "framer-motion";
import {
  FaExclamationTriangle,
  FaFileExcel,
  FaCalendarAlt,
  FaMoneyBillWave,
} from "react-icons/fa";

const floatAnimation = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const ProblemSection = () => {
  const painPoints = [
  {
    title: "Manual audits are broken",
    description:
      "60% of companies find discrepancies only during year-end audits",
    icon: <FaExclamationTriangle className="text-white w-6 h-6" />,
  },
  {
    title: "Spreadsheets ≠ real-time visibility",
    description: "You’re always reacting, never preventing",
    icon: <FaFileExcel className="text-white w-6 h-6" />,
  },
  {
    title: "Year-end audits ≠ accuracy",
    description: "By the time you find issues, it’s too late to fix them",
    icon: <FaCalendarAlt className="text-white w-6 h-6" />,
  },
 
];


  return (
    <section id="second-section" className="py-16 lg:py-10 bg-black">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-[26px] lg:text-5xl font-semibold text-white mb-5">
           Here’s The Uncomfortable Truth
        </h2>

        <p className="text-white/75 text-lg max-w-3xl mx-auto mb-16">
      Most inventory losses don’t happen because of theft.
 They happen because manual audits are broken.
        </p>

        {/* CIRCULAR BOXES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.08,
                boxShadow: "0 0 40px rgba(255,255,255,0.15)",
              }}
              {...floatAnimation}
              className={`w-64 h-64 rounded-full
             bg-gradient-to-r from-[#FF4FD880] to-[#7B2CBF80]
              border border-white/10
              flex flex-col items-center justify-center
              px-6 text-center transition-all`}
            >
              {/* Icon */}
              <div className="mb-4">{point.icon}</div>

              {/* Text */}
              <h3 className="text-white font-medium text-base mb-2">
                {point.title}
              </h3>

              
            </motion.div>
          ))}
        </div>
              <p className="text-white/75 text-lg max-w-3xl mx-auto mt-16">
      By the time you “find” an issue,
the damage is already done.
        </p>
        <p className="text-white/75 text-lg max-w-4xl mx-auto">
      That’s why growing businesses audit more often -
and burn more time doing it. Until now.
        </p>
      </div>
    </section>
  );
};

export default ProblemSection;
