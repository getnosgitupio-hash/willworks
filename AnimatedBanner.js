import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import GoldenBg from "./Motions";
import HeroImage from "../Images/download.png";
import Loaders from "../components/Loaders";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#111827] to-black">
      
      {/* OPTIONAL ANIMATED BACKGROUND */}
      <GoldenBg />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img
              src={HeroImage}
              alt="Inventory Audit"
              className="w-full max-w-lg rounded-2xl shadow-[0_25px_80px_rgba(255,215,0,0.25)]"
            />
          </motion.div>

          {/* RIGHT CONTENT */}
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* HEADLINE */}
            <h1 className="text-[36px] lg:text-6xl font-extrabold leading-tight">
              <span className="block text-white">
                Still Losing Money During
              </span>
              <span className="block bg-gradient-to-r from-[#FFD166] to-[#EF476F] bg-clip-text text-transparent">
                Inventory Audits?
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-white/80">
              Join <strong>400+ Companies</strong> automating audits &
              scaling fearlessly with <strong>Stockount</strong>.
            </p>

            <p className="text-lg text-white/70">
              If you manage <strong>1,000+ SKUs</strong> across one or more
              locations, this is for you.
            </p>

            {/* BULLETS */}
            <ul className="list-disc pl-6 space-y-3 text-white/75">
              <li>Your inventory numbers look fine</li>
              <li>Your spreadsheets say everything matches</li>
              <li>But during audits… things don’t add up</li>
            </ul>

            <p className="font-semibold text-xl text-white">
              And that gap?{" "}
              <span className="text-[#EF476F]">That’s silent stock loss.</span>
            </p>

            <p className="font-semibold text-xl text-white">
              Stockount fixes this permanently.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="bg-gradient-to-r from-[#FFD166] to-[#F4A261] text-black px-10 py-4 rounded-xl text-lg font-bold
                shadow-[0_15px_40px_rgba(255,209,102,0.35)] hover:shadow-[0_20px_60px_rgba(255,209,102,0.55)]
                transition-all"
              >
                Book Free 30-Min Audit
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="border border-white/40 text-white px-10 py-4 rounded-xl text-lg font-medium
                backdrop-blur-md hover:bg-white/10 transition-all"
              >
                See Stockount Live
              </motion.button>
            </div>

            {/* TRUST BADGES */}
            <div className="flex flex-wrap items-center gap-6 pt-8 text-white/80">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#FFD166] rounded-full animate-pulse"></span>
                FDA Compliant
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#EF476F] rounded-full animate-pulse"></span>
                Real-time Sync
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#06D6A0] rounded-full animate-pulse"></span>
                99.5% Accuracy
              </span>
            </div>

            {/* LOADER */}
            <div className="text-[#FFD166] pt-4">
              <Loaders />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
