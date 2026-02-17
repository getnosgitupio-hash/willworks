import React from "react";
import { motion } from "framer-motion";
import Loaders from "../components/Loaders";
import MagneticButton from "./Button";

export default function AuditLanding() {
  return (
    <main
      className="
        relative w-full overflow-hidden
        bg-[radial-gradient(circle_at_top,#3b0066_0%,#14001f_40%,#0b0014_75%)]
      "
    >
      {/* ================= GLOBAL GLOWS ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-48 -left-48 w-[520px] h-[520px] bg-purple-600/30 blur-[140px] rounded-full" />
        <div className="absolute top-1/3 -right-40 w-[420px] h-[420px] bg-fuchsia-600/25 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 left-1/4 w-[360px] h-[360px] bg-blue-500/20 blur-[140px] rounded-full" />
      </div>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-14 md:py-16 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-[28px] lg:text-6xl font-semibold leading-tight max-w-4xl text-white text-center lg:text-left"
          >
            Build Audit Confidence
            <span className="block text-violet-300 mt-4">
              Without Spreadsheet Chaos
            </span>
          </motion.h1>
        </div>
      </section>

      {/* ================= VALUE POINTS ================= */}
      <section className="relative bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6 py-4 lg:py-2 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
            {[
              "Build audit confidence where every batch is traceable and every location synchronized",
              "Cut audit preparation time by 60%+ (from 6 weeks to 2 days)",
              "Gain regulatory confidence by turning compliance from a burden into a daily routine",
              "Scale fearlessly to 10+ locations without sacrificing audit accuracy",
              "Track real-time visibility across all locations with live dashboards",
              "Automate expiry management, variance detection, and recall procedures",
              "Create perpetual audit readiness where audits become routine inspections, not nightmares",
              "Any type or any size of inventory can be handled using Stockount.",
              "Perfect tool for external auditing firms, who handles multiple companies"
            ].map((text, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-4"
              >
                <span className="text-emerald-400 font-bold text-xl">✓</span>
                <p className="text-white leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= METRICS STRIP ================= */}
      <motion.section
        className="relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
        }}
      >
        <div
          className="
            max-w-7xl mx-auto px-6 py-14
            rounded-3xl
            bg-white/5 backdrop-blur-md
            border border-white/10
            shadow-[0_0_80px_rgba(0,0,0,0.45)]
            relative z-10
          "
        >
          <motion.h3
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-lg font-medium text-violet-200 mb-14"
          >
            Operations Overview
          </motion.h3>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-y-12 text-center">
            {/* Metric 1 */}
            <motion.div
              variants={{
                hidden: { scale: 0.85, opacity: 0 },
                visible: {
                  scale: 1,
                  opacity: 1,
                  transition: { type: "spring", stiffness: 120 },
                },
              }}
            >
              <motion.div
                className="text-4xl font-bold text-emerald-400"
                animate={{ y: [8, 0, 8] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              >
                ↓ 60%
              </motion.div>
              <div className="mt-2 text-sm text-violet-200">
                Audit Prep Timeline
              </div>
            </motion.div>

            {[
              { label: "Traceability Accuracy", value: "↑ 99%+" },
              { label: "Locations Synced", value: "✓ 10+" },
              { label: "Expired Items", value: "↓ Zero" },
              { label: "Variance Rate", value: "< 0.5%" },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <div className="text-3xl font-semibold text-white">
                  {item.value}
                </div>
                <div className="mt-2 text-sm text-violet-200">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ================= CTA ================= */}
      <div className="relative flex flex-col items-center py-20 lg:py-12 text-center">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-600/10 to-transparent blur-3xl" />

        <div className="relative z-10 flex flex-col items-center gap-6">
          <MagneticButton 
           onClick={() => {
    const section = document.getElementById("audit");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
            className="
              bg-gradient-to-r from-purple-600 to-fuchsia-600
              text-white font-semibold
              py-4 px-12 rounded-xl
              text-[12px] lg:text-xl
            "
          >
            Build Your Audit Confidence Today
          </MagneticButton>

          <p className="text-base text-white font-semibold">
            HURRY! Only <span className="text-red-500">08 slots</span> left for the
            free audit assessment
          </p>

          <p className="text-xl md:text-lg font-medium text-gray-200 max-w-4xl">
            400+ teams report{" "}
            <span className=" font-semibold">
              60% faster audits
            </span>{" "}
            and confident expansion.
          </p>

          <div className="mt-0">
            <Loaders />
          </div>
        </div>
      </div>
    </main>
  );
}
