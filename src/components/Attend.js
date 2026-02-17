import React from "react";
import logo from "../Images/chart-1.png";

const AttentionBanner = () => {
  return (
    <div
      className="
        w-full py-4
        bg-gradient-to-r
        from-[#000]
        via-[#000]
        to-[#000]
      "
    >
      {/* MAIN CONTAINER */}
      <div id="first-section" className="max-w-7xl mx-auto flex items-center justify-between px-4 mt-6">

        {/* 🟢 LEFT LOGO */}
        <div className="flex items-center">
         <img
  src={logo}
  alt="Company Logo"
  className="h-8 md:h-20 w-auto brightness-0 invert"
/>

        </div>

        {/* CENTER CONTENT */}
        <div className="flex flex-col items-center gap-3 md:gap-4">

          {/* LINE 2 – CONTENT PILL */}
          <div
            className="
              flex items-center gap-3 px-6 py-3 rounded-full
              bg-black/80
              backdrop-blur-md
              border border-white/20
              shadow-[0_0_30px_rgba(0,0,0,0.6)]
            "
          >
            {/* 🔴 PING DOT */}
            <span className="relative flex h-4 w-4 md:h-5 md:w-5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 md:h-5 md:w-5 bg-red-500"></span>
            </span>

            {/* 📝 TEXT */}
            <p className="text-[10px] md:text-base font-semibold tracking-wide text-white whitespace-nowrap">
              <span className="text-red-400">ATTENTION:</span>{" "}
              INVENTORY & OPERATIONS LEADERS!
            </p>
          </div>

        </div>

        {/* RIGHT SPACER (keeps center aligned) */}
        <div className="w-[40px] md:w-[60px]" />
      </div>
    </div>
  );
};

export default AttentionBanner;
