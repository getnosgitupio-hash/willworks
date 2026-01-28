import React, { useState, useEffect, useRef } from "react";
import Loaders from "../components/Loaders";
import MagneticButton from "../components/Button"
import screen from "../Images/product-page.png";

const ProductIntroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          setTimeout(() => {
            setHighlightIndex(1);
            setTimeout(() => setHighlightIndex(null), 2000);
          }, 600);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: "Scan inventory instantly",
      description:
        "Turn any smartphone into a real-time inventory scanner. No extra hardware.",
      icon: "fa-mobile-alt",
    },
    {
      title: "Catch discrepancies live",
      description:
        "Identify mismatches the moment they happen not months later.",
      icon: "fa-plug",
    },
    {
      title: "Always audit-ready",
      description:
        "Continuous tracking keeps your business compliant every single day.",
      icon: "fa-rocket",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-14 lg:py-24
      bg-gradient-to-br from-[#0B0614] via-[#1A0F2E] to-[#2A0F45]
      overflow-hidden mx-auto"
    >
      {/* PREMIUM BACKGROUND GLOWS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-80px] right-[-80px] w-[420px] h-[420px]
        bg-purple-600 rounded-full blur-[120px] opacity-20"></div>

        <div className="absolute bottom-[-80px] left-[-80px] w-[380px] h-[380px]
        bg-fuchsia-700 rounded-full blur-[120px] opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

  {/* LEFT CONTENT (shifted right) */}
 <div
  className={`space-y-10 transition-all duration-1000 ease-out
    ml-0 lg:ml-10
    ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
>

    {/* HEADING */}
    <div className="space-y-6">
      <h2
        className="text-[26px] lg:text-5xl font-semibold
          text-white leading-tight tracking-tight
          text-left" // left-align text
      >
        Introducing{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-500">
          Stockount
        </span>
        <span className="block text-white/90 mt-2">
          The Automated Inventory Audit System Built for Real Businesses
        </span>
      </h2>

      <p className="text-lg lg:text-xl text-white/70 leading-relaxed text-left">
        Stockount is a mobile-first inventory counting & audit management platform that replaces manual audits with real-time, continuous visibility.
        <br />
        <span className="font-medium text-white/80">
          "Works WITH your ERP | No disruption | Instant audit readiness."
        </span>
      </p>
    </div>

    {/* FEATURES */}
    <div className="space-y-6">
      {features.map((feature, index) => (
        <div
          key={index}
          className={`relative flex items-start gap-4 p-6 rounded-2xl
            bg-white/10 backdrop-blur-md border border-white/10
            transition-all duration-500 ease-out
            hover:-translate-y-2 hover:shadow-2xl
            ${highlightIndex === index ? "ring-2 ring-purple-500" : ""}
            ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          style={{ transitionDelay: `${index * 150}ms` }}
        >
          <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center shrink-0">
            <i className={`fas ${feature.icon} text-purple-300 text-lg`}></i>
          </div>
          <div>
            <h3 className="font-semibold text-white mt-2">{feature.title}</h3>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* RIGHT PHONE MOCKUP */}
  <div
    className={`transition-all duration-1000
      ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
  >
    <div className="relative max-w-md mx-auto animate-[float-phone_6s_ease-in-out_infinite]">
      <div className="bg-[#0F0A1F] rounded-3xl p-3 shadow-2xl">
        <div className="bg-black rounded-2xl p-1">
          <div className="rounded-xl overflow-hidden aspect-[9/10]">
            <img
              src={screen}
              alt="App preview"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* DECORATIVE FLOATING SHAPES */}
      <div className="absolute -top-6 -right-6 w-16 h-16 bg-purple-400 rounded-full opacity-20"></div>
      <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-fuchsia-400 rounded-full opacity-20"></div>
    </div>
  </div>

</div>


        {/* CTA */}
        <div
          className={`mt-12 text-center transition-all duration-1000 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
         <MagneticButton
  className="
    bg-gradient-to-r from-purple-600 to-fuchsia-600
    text-white font-semibold
    py-4 px-12 rounded-xl
    text-[8px] lg:text-xl
  "
>
SEE STOCKOUNT LIVE - BOOK A DEMO
</MagneticButton>

          <p className="text-[#FFF] font-semibold mt-4 ">
    HURRY! Only <span className="text-red-500">08 slots</span> left for the free audit assessment
  </p>

          <p className="text-lg text-white mt-4">
           60% faster audits | FDA-ready documentation.
          </p>

          <div className="mt-6 flex justify-center">
            <Loaders />
          </div>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style jsx>{`
        @keyframes float-phone {
          0% {
            transform: translateY(0) rotate(-1deg);
          }
          50% {
            transform: translateY(-10px) rotate(1deg);
          }
          100% {
            transform: translateY(0) rotate(-1deg);
          }
        }
      `}</style>
    </section>
  );
};

export default ProductIntroSection;
