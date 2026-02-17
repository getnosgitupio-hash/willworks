import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Loaders from "../components/Loaders";

import {
  TrendingUp,
  MapPin,
  Clock,
  ShieldCheck,
  Percent,
  CheckCircle,
  Zap,

} from "lucide-react";
import MagneticButton from "./Button";

/* =============================
   ANIMATION
============================= */
const cardAnim = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

/* =============================
   CARD BASE STYLE
============================= */
const cardBase =
  "relative h-[140px] p-5 rounded-2xl flex flex-col justify-between " +
  "bg-white/5 backdrop-blur-xl border border-white/10 " +
  "transition-all duration-300 " +
  "hover:-translate-y-1 hover:border-purple-500/40 " +
  "hover:shadow-[0_20px_40px_rgba(140,80,255,0.25)]";

const iconBase =
  "absolute top-5 right-5 w-8 h-8 text-violet-400 opacity-90";

const AuditHero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#05050a]">

      {/* 🎞️ Animated Gradient */}
      <div className="absolute inset-0 animated-gradient" />

      {/* 🌊 Scroll Reactive Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(
              700px at 50% ${200 + scrollY * 0.35}px,
              rgba(168,85,247,0.18),
              transparent 70%
            )
          `,
        }}
      />

      {/* ✨ Noise Overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 lg:pt-20 pb-10 lg:pb-18 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-start">

        {/* LEFT CONTENT */}
        <div className="max-w-xl">
          <h1 className="text-[22px] lg:text-5xl font-bold leading-tight text-white">
            Become the Operations Leader Who Scales
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 pb-3">
              Without Audit Nightmares
            </span>
          </h1>

          <p className="mt-6 text-base text-slate-300">
           At Stockount, we help you move beyond year-end counting chaos and manual variance tracking to becoming the operations  {" "}
            <span className="text-white font-medium">
          leader who scales confidently across multiple locations. Automate cycle counting, track every batch in real-time,
            </span>{" "}
            and prove 100% audit compliance to regulators without 6-week preparation marathons.
          </p>

        
            {/* CTA */}
           <div className="flex flex-col items-start gap-4 mt-6 mr-6 lg:mr-0">
  {/* CTA Button */}
  <MagneticButton  onClick={() => {
    const section = document.getElementById("audit");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
    className="
      bg-gradient-to-r from-purple-600 to-fuchsia-600
      text-white font-semibold
      py-4 px-10 rounded-xl
      text-[12px] lg:text-[16px]
      w-fit flex items-center justify-center ml-4 lg:ml-0 uppercase
    "
  >
              Stop Audit Anxiety Before It Stops Your Growth
  </MagneticButton>

  {/* Hurry text */}
  <p className="text-[#FFF] font-semibold text-center lg:text-left text-base">
    HURRY! Only <span className="text-red-500">08 slots</span> left for the free audit assessment
  </p>

            <p className="mt-4 text-sm lg:text-[17px] text-white text-center lg:text-left ml-6 lg:ml-0">
            Join 400+ operations leaders transforming {" "}
            <span className="text-white font-medium">
              manual chaos into automated confidence.
            </span>
          </p>

  {/* Loaders */}
  <div className="flex justify-center lg:justify-start ml-6 lg:ml-0">
    <Loaders />
  </div>
</div>


        </div>

        {/* RIGHT DASHBOARD */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4"
        >

          <motion.div variants={cardAnim} className={cardBase}>
            <TrendingUp className={iconBase} />
            <p className="text-xs text-slate-400">Batch Traceability</p>
            <h3 className="text-white text-lg font-semibold">
              Real-time visibility
            </h3>
          </motion.div>

          <motion.div variants={cardAnim} className={cardBase}>
            <MapPin className={iconBase} />
            <p className="text-xs text-slate-400">Locations Audited</p>
            <h3 className="text-white text-lg font-semibold">
              Multi-site tracking
            </h3>
          </motion.div>

          <motion.div variants={cardAnim} className={cardBase}>
            <Clock className={iconBase} />
            <p className="text-xs text-slate-400">Audit Prep Time</p>
            <h3 className="text-white text-lg font-semibold">
              6 weeks → 2 days
            </h3>
          </motion.div>

          <motion.div variants={cardAnim} className={cardBase}>
            <ShieldCheck className={iconBase} />
            <p className="text-xs text-slate-400">Expired Items</p>
            <h3 className="text-white text-lg font-semibold">
              Never reach shelves
            </h3>
          </motion.div>

          <motion.div variants={cardAnim} className={cardBase}>
            <Percent className={iconBase} />
            <p className="text-xs text-slate-400">Variance Rate</p>
            <h3 className="text-white text-lg font-semibold">
              &lt; 0.5%
            </h3>
          </motion.div>

          <motion.div variants={cardAnim} className={cardBase}>
            <CheckCircle className={iconBase} />
            <p className="text-xs text-slate-400">Audit Readiness</p>
            <h3 className="text-white text-lg font-semibold">
              Always compliant
            </h3>
          </motion.div>

          <motion.div
  variants={cardAnim}
  className={`${cardBase} lg:col-span-2`}
>
  <Zap className={iconBase} />
  <p className="text-xs text-slate-400">2 days of Stock </p>
  <h3 className="text-white text-lg font-semibold">
    counting to 2 hours
  </h3>
</motion.div>


        </motion.div>
      </div>
    </section>
  );
};

export default AuditHero;
