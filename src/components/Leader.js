import React, { useEffect, useRef, useState } from "react";
import Loaders from "../components/Loaders";
import MagneticButton from "./Button";

const OperationsExperienceSection = () => {
  const sectionRef = useRef(null);
  const [visibleCards, setVisibleCards] = useState([]);

  const testimonials = [
    {
      quote:
        "Stockount transformed how we do audits. No more December chaos. Real-time visibility means we catch discrepancies instantly. FDA inspection next month? We're ready today.",
      name: "Compliance Director",
      company: "Metro Pharma",
    },
    {
      quote:
        "We expanded from 3 to 8 locations in 2 years. Stockount kept our compliance consistent across all sites. Each manager can operate independently, but the system ensures no deviations. Finally, growth doesn't mean compliance anxiety.",
      name: "Operations VP",
      company: "FreshMart",
    },
    {
      quote:
        "Warehouse picking accuracy jumped from 97% to 99.7%. Fewer customer complaints. Faster fulfillment. One mobile app replaced our entire manual counting process.",
      name: "Warehouse Manager",
      company: "QuickFulfill",
    },
    {
      quote:
        "Our CFO finally trusts our inventory numbers. No more Rs 30 lakh discrepancies. Every item tracked, photographed, timestamped. Audit prep went from 'oh no, January is coming' to 'auditors are coming? we're ready.'",
      name: "Finance Operations",
      company: "Global Supply",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setVisibleCards((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = sectionRef.current.querySelectorAll(".testimonial-card");
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative py-10  lg:py-20 overflow-hidden
      bg-gradient-to-br from-black via-[#14001f] to-[#2a0140]"
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-purple-600/30 rounded-full blur-[120px]" />
        <div className="absolute -bottom-32 -left-32 w-[380px] h-[380px] bg-fuchsia-700/30 rounded-full blur-[120px]" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Operations{" "}

            <span
              className="text-transparent bg-clip-text
              bg-gradient-to-r from-purple-400 to-fuchsia-500"
            >
              Leaders Are Experiencing
            </span>
          </h2>

        </div>

        {/* Cards */}
        <div
          ref={sectionRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {testimonials.map((item, index) => (
            <div
              key={index}
              data-index={index}
              className={`testimonial-card relative
              bg-white/95 backdrop-blur
              border border-white/10 rounded-2xl p-8
              shadow-lg transition-all duration-700 transform
              ${visibleCards.includes(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                }`}
            >
              <p className="text-gray-700 leading-relaxed mb-6">
                “{item.quote}”
              </p>

              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-gray-900">
                  - {item.name}
                </p>
                <p className="text-sm text-blue-600 font-medium">
                  {item.company}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-300 mb-6 max-w-3xl mx-auto">
            Your operations shift starts here. Join leaders who replaced audit
            chaos with real-time confidence.
          </p>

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
    text-[10px] lg:text-xl
  "
>
  Join Operations Leaders Delivering Measurable Results
</MagneticButton>


          <p className="text-[#FFF] font-semibold mt-4 ">
            HURRY! Only <span className="text-red-500">08 slots</span> left for the free audit assessment
          </p>


          <p className="font-semibold text-lg text-white mt-6">
            Users report 60% faster audits and confident multi-location scaling.
          </p>

          <div className="mt-6">
            <Loaders />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OperationsExperienceSection;
