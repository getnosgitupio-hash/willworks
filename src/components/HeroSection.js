import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import GoldenBg from "./Motions";
import HeroImage from "../Images/Dashboard.jpg";
import BgImage from "../Images/Bg-ww.jpg";
import Loaders from "../components/Loaders";
import MagneticButton from "./Button";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundImage: `url(${BgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/75 z-0"></div>

      <GoldenBg />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10  lg:py-20 text-[#FEF0FF]">

        {/* 🔝 TOP CENTER CONTENT */}
        <div
          className={`max-w-4xl mx-auto text-center space-y-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <h1 className="text-[34px] lg:text-[85px] font-extrabold leading-[1.1]">
            <span className="block">
              Hidden Audit Gaps Killing 3% Of Your
            </span>
            <span className="block bg-gradient-to-r from-[#FF4FD8] to-[#7B2CBF] bg-clip-text text-transparent">
              Inventory Value?
            </span>
          </h1>

          <p className="text-[14px] lg:text-xl text-[#FEF0FF]/90">
            Join <strong>400+ Companies</strong> Automating Audits & Scaling
            Fearlessly with <strong>Stockount</strong>.
          </p>


        </div>

        {/* 🔽 BOTTOM CONTENT */}
        <div className="mt-10 lg:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ⬅ LEFT CONTENT */}
          <div className="space-y-6">

            {/* BULLET POINTS */}
            <ul className="space-y-4 text-[14px] lg:text-lg text-[#FEF0FF]/90" >
              <p className="text-[14px] lg:text-xl text-[#FEF0FF]/80">
                If you manage <strong>1,000+ SKUs</strong> across one or more
                locations, this is for you. Right now:
              </p>
              <li className="flex items-start gap-3">
                <span className="text-[#FF4FD8] text-xl">•</span>
                Your inventory numbers look fine
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF4FD8] text-xl">•</span>
                Your spreadsheets say everything matches
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FF4FD8] text-xl">•</span>
                But during audits… things don’t add up
              </li>
            </ul>

            <p className="font-semibold text-sm lg:text-xl">
              And that gap?{" "}
              <span className="text-[#FF4FD8]">That’s silent stock loss.</span>
            </p>

            <p className="font-semibold text-sm lg:text-xl">
              Stockount fixes this permanently.
            </p>

            {/* CTA */}
            <div className="flex flex-col items-start gap-4 mt-6">
              {/* CTA Button */}
              <MagneticButton
                className="
      bg-gradient-to-r from-purple-600 to-fuchsia-600
      text-white font-semibold
      py-4 px-2 lg:px-10 rounded-xl
      text-[12px] lg:text-lg
      w-fit flex items-center justify-center ml-4 lg:ml-0
    "
              >
                BOOK YOUR FREE 30-MIN AUDIT ASSESSMENT
              </MagneticButton>

              {/* Hurry text */}
              <p className="text-[#FFF] font-semibold text-left text-base text-center">
                HURRY! Only <span className="text-red-500">08 slots</span> left for the free audit assessment
              </p>

              {/* Loaders */}
              <div className="flex justify-center lg:justify-start ml-4 lg:ml-0">
                <Loaders />
              </div>
            </div>




          </div>

          {/* ➡ RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img
              src={HeroImage}
              alt="Inventory Audit"
              className="w-full sm:w-[420px] lg:w-[560px] 
             h-[300px] sm:h-[360px] lg:h-[440px]
             object-fill rounded-2xl
             shadow-[0_20px_60px_rgba(199,125,255,0.35)]"
            />

          </motion.div>
        </div>

        {/* FOOTER TRUST LINE */}
        <p className="mt-10 text-sm lg:text-base  text-[#FEF0FF]/80 text-center">
          Trusted By 400+ Operations Leaders | 60% Reduction in Audit Time
          <br />
          Pharmaceutical Compliance Ready | Real-Time Multi-Location Visibility
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
