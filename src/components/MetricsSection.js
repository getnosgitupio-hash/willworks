import React, { useState, useEffect, useRef } from "react";
import Loaders from "../components/Loaders";
import MagneticButton from "./Button";
const MetricsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    scan: 0,
    audit: 0,
    speed: 0,
    roi: 0,
  });
  const sectionRef = useRef(null);

  const metrics = [
    {
      id: "scan",
      icon: "fa-mobile-alt",
      title: "It’s As Easy As Scanning Inventory",
      content:
        "No spreadsheets, no manual counting, no complex training. Just scan barcode → instant batch tracking. Your team already knows how to use it.",
      value: 100,
      color: "violet",
    },
    {
      id: "audit",
      icon: "fa-shield-alt",
      title: "Your Inventory Is Always Audit-Ready",
      content:
        "Photo-timestamped proof, complete traceability, Regulatory-compliant documentation. FDA/DCGI inspectors approve instantly.",
      value: 100,
      color: "emerald",
    },
    {
      id: "speed",
      icon: "fa-clock",
      title: "60% Faster Audit Preparation",
      content:
        "Cut 6-week audit marathons down to 2 days. Perpetual cycle counting eliminates year-end chaos.",
      value: 60,
      color: "purple",
    },
    {
      id: "roi",
      icon: "fa-dollar-sign",
      title: "High-ROI Compared to Enterprise Software",
      content:
        "Starts at $30/month. Pay only for what you use - no heavy licences or custom builds",
      value: 100,
      color: "rose",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          startCounting();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const startCounting = () => {
    metrics.forEach((metric) => {
      let currentStep = 0;
      const steps = 60;
      const duration = 2000;
      const stepValue = metric.value / steps;

      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOut = 1 - Math.pow(1 - progress, 4);
        const currentValue = Math.min(
          stepValue * currentStep * easeOut,
          metric.value
        );

        setCounts((prev) => ({
          ...prev,
          [metric.id]: currentValue,
        }));

        if (currentStep >= steps) clearInterval(timer);
      }, duration / steps);
    });
  };

  const getColorClasses = (color) => {
    const colors = {
      violet:
        "bg-violet-950/40 border-violet-500/40 text-violet-300",
      emerald:
        "bg-emerald-950/40 border-emerald-500/40 text-emerald-300",
      purple:
        "bg-purple-950/40 border-purple-500/40 text-purple-300",
      rose:
        "bg-rose-950/40 border-rose-500/40 text-rose-300",
    };
    return colors[color] || colors.violet;
  };

  const getBarColor = (color) => {
    const bars = {
      violet: "bg-violet-500",
      emerald: "bg-emerald-500",
      purple: "bg-purple-500",
      rose: "bg-rose-500",
    };
    return bars[color] || "bg-violet-500";
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-10 lg:py-14 bg-gradient-to-br from-black via-[#14001f] to-[#2a0140]"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Four Simple Reasons Why You Need Stockount
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Trusted by 400+ | Metro Pharma + FreshMart | Free Slots Closing Fast
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {metrics.map((metric, index) => {
            const colors = getColorClasses(metric.color);
            return (
              <div
                key={metric.id}
                className={`relative ${colors} border rounded-2xl p-6 text-center backdrop-blur-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div
                  className={`w-16 h-16 ${colors} border rounded-xl flex items-center justify-center mx-auto mb-4`}
                >
                  <i className={`fas ${metric.icon} text-2xl`}></i>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed flex-1">
                  <strong className="text-white block mb-2">
                    {metric.title}
                  </strong>
                  {metric.content}
                </p>

                <div className="mt-4 h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getBarColor(
                      metric.color
                    )} transition-all duration-500 ease-out`}
                    style={{
                      width: `${
                        (counts[metric.id] / metric.value) * 100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10 lg:mt-20">
         
           <MagneticButton  onClick={() => {
    const section = document.getElementById("audit");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
  className="
    bg-gradient-to-r from-purple-600 to-fuchsia-600
    text-white font-semibold
    py-4  px-12 rounded-xl
    text-[10px] lg:text-xl
  "
>
BOOK YOUR AUDIT ASSESSMENT NOW
</MagneticButton>

          <p className="mt-4 text-white font-bold mb-0 lg:mb-4">
    HURRY! Only <span className="text-red-500">08 slots</span> left for the free audit assessment
          </p>
          <p className="mt-4 text-sm lg:text-lg text-white text-center lg:text-left ml-6 lg:ml-[28rem] text-center mb-0 lg:mb-4">
            Trusted by 400+ | Metro Pharma + FreshMart  {" "}
            <span className="text-white font-medium">
             | Free Slots Closing Fast
            </span>
          </p>

          <div>
            <Loaders />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
