import React from "react";
import MagneticButton from "./Button";

const WhyStockountSection = () => {
  const items = [
    "Businesses with multiple stores or warehouses",
    "MSMEs & fast-growing enterprises",
    "Operations, inventory & finance heads",
    "Retail, warehousing, pharma, FMCG, e-commerce",
    "Manufacturers",
  ];

  return (
    <section
      className="
        relative py-20 overflow-hidden
        bg-gradient-to-br from-black via-[#14001f] to-[#2a0140]
      "
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="
            absolute top-[-80px] right-[-80px]
            w-[420px] h-[420px]
            bg-purple-600 rounded-full
            blur-[120px] opacity-20
          "
        />
        <div
          className="
            absolute bottom-[-80px] left-[-80px]
            w-[360px] h-[360px]
            bg-fuchsia-700 rounded-full
            blur-[120px] opacity-20
          "
        />
      </div>

      {/* MAIN CONTAINER */}
      <div className="relative container mx-auto px-4 max-w-7xl">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-6xl font-bold text-white mb-6">
            Who This Is{" "}
            <span
              className="
                text-transparent bg-clip-text
                bg-gradient-to-r from-purple-400 to-fuchsia-500
              "
            >
               Perfect 
            </span>{" "}
            For
          </h2>

          <p className="text-white text-xl"> Stockount is built for:</p>
        </div>

        {/* TOP – 3 CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {items.slice(0, 3).map((text, index) => (
            <div
              key={index}
              className="
                bg-white/95 backdrop-blur
                border border-white/10 rounded-2xl p-8
                text-center shadow-lg hover:shadow-2xl
                transition-all duration-300 hover:-translate-y-2
              "
            >
              <h3 className="text-lg font-semibold text-gray-900 leading-snug">
                {text}
              </h3>
            </div>
          ))}
        </div>

        {/* BOTTOM – 2 CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {items.slice(3).map((text, index) => (
            <div
              key={index}
              className="
                bg-white/95 backdrop-blur
                border border-white/10 rounded-2xl p-8
                text-center shadow-lg hover:shadow-2xl
                transition-all duration-300 hover:-translate-y-2
              "
            >
              <h3 className="text-lg font-semibold text-gray-900 leading-snug">
                {text}
              </h3>
            </div>
          ))}
        </div>

        {/* MESSAGE + CTA */}
        <div className="text-center mt-16">
          <p className="text-xl font-medium text-gray-300 mb-8">
            If inventory accuracy affects your profits, this applies to you.
          </p>

          <MagneticButton
            className="
              bg-gradient-to-r from-purple-600 to-fuchsia-600
              text-white font-semibold
              py-4 px-12 rounded-xl
              text-[10px] lg:text-xl
            "
          >
            BOOK YOUR FREE 30-MIN AUDIT ASSESSMENT
          </MagneticButton>

           <p className="text-[#FFF] font-semibold mt-4 ">
    HURRY! Only <span className="text-red-500">08 slots</span> left for the free audit assessment
  </p>


          {/* TRUST BAR */}
    <div className="mt-12 text-center">
  <p className="text-base md:text-lg text-white">
    <span className="font-semibold">Trusted by 400+</span>
    <span className="mx-3 text-white/30">|</span>
    <span className="text-violet-200">Metro Pharma + FreshMart</span>
    <span className="mx-3 text-white/30">|</span>
    <span className="text-red-400 font-semibold">Free Slots Closing Fast</span>
  </p>
</div>

        </div>

      </div> {/* ✅ container closed */}
    </section>
  );
};

export default WhyStockountSection;
