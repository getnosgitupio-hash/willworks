import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle,
  ShieldCheck,
  Lock,
  FileText,
  Globe,
} from "lucide-react";
import Loaders from "../components/Loaders";

export default function ComplianceReadySection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.35 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative bg-[#0b0014] sm:py-16 py-12 px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
{/* BADGE */}
<div
  className={`flex justify-center mb-10 transition-all duration-700 ${
    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
  }`}
>
  <div className="
    relative flex items-center gap-3
    px-6 py-2.5
    rounded-full
    bg-emerald-500/10
    border border-emerald-400/30
    text-emerald-300
    text-sm font-semibold
    shadow-[0_0_20px_rgba(16,185,129,0.25)]
  ">
    <span className="absolute inset-0 rounded-full ring-1 ring-emerald-400/20" />
    <CheckCircle className="w-4 h-4 text-emerald-400" />
    Audit-Ready Operations
  </div>
</div>


        {/* TITLE */}
        <h2
          className={`text-center text-3xl md:text-5xl font-semibold text-white leading-tight transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Audit-Ready for Global Standards
        </h2>

        {/* DESCRIPTION */}
        <p
          className={`mt-8 text-center text-lg md:text-xl text-gray-300 leading-relaxed transition-all duration-700 delay-100 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          Stockount delivers pharmaceutical and operations workflows aligned to
          global regulatory, quality, and data-security standards ensuring
          continuous audit readiness and measurable compliance confidence.
        </p>

        {/* COMPLIANCE ROW */}
        <div
          className={`mt-14 flex flex-wrap justify-center gap-x-10 gap-y-6 text-gray-200 transition-all duration-700 delay-200 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          {[
            { icon: ShieldCheck, label: "FDA / DCGI / DSCSA" },
            { icon: FileText, label: "GMP Standards" },
            { icon: Lock, label: "SOC 2 & ISO 27001" },
            { icon: Globe, label: "GDPR Compliance" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-3 text-sm md:text-base"
              >
                <Icon className="w-5 h-5 text-violet-400" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* DIVIDER */}
        <div className="mt-8 border-t border-white/20" />

        {/* TRUST TEXT */}
        <p
          className={`mt-8 text-center text-gray-300 text-lg leading-relaxed transition-all duration-700 delay-300 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          Real-time documentation, photo-timestamped proof, automated recall
          procedures, and compliance dashboards create verifiable records 
          trusted by <span className="text-white font-semibold">400+ teams</span>{" "}
     for proven audit readiness.Build your audit confidence with compliant, enterprise-grade operations that meet the highest regulatory and data security benchmarks worldwide.
        </p>

        {/* CTA */}
        <div
          className={`sm:mt-8 mt-8 flex flex-col items-center gap-6 transition-all duration-700 delay-400 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button 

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
              text-[10px] lg:text-xl
            ">
            Activate Your Compliance-Ready Operations
          </button>

           <p className="text-[#FFF] font-semibold mt-4 ">
    HURRY! Only <span className="text-red-500">08 slots</span> left for the free audit assessment
  </p>


          <p className="text-gray-300 text-center font-medium">
            Join 400+ leaders achieving real audit confidence. Slots filling fast.
          </p>

          <Loaders />
        </div>
      </div>
    </section>
  );
}
