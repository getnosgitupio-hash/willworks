import React from "react";
import { motion } from "framer-motion";

export default function SpeedLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2, duration: 0.6 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-blue-300"
    >
      {/* Speedometer Container */}
      <div className="relative w-64 h-64 rounded-full border-[10px] border-gray-800 flex items-center justify-center">

        {/* Speed Arc */}
        <div className="absolute inset-2 rounded-full border-[8px] 
          border-t-red-500 border-r-yellow-400 border-b-green-400 
          border-l-transparent rotate-[135deg]" />

        {/* Center Circle */}
        <div className="absolute w-6 h-6 rounded-full bg-white z-10" />

        {/* Needle */}
        <motion.div
          initial={{ rotate: -120 }}
          animate={{ rotate: 120 }}
          transition={{ duration: 2, ease: "easeIn" }}
          className="absolute bottom-1/2 left-1/2 origin-bottom"
          style={{ transform: "translateX(-50%)" }}
        >
          <div className="w-[3px] h-28 bg-red-500 rounded-full shadow-lg" />
        </motion.div>

        {/* PREPARING TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-12  text-sm tracking-widest text-[#000]"
        >
          PREPARING
        </motion.div>

        {/* EXPLORING TEXT */}
        
      </div>
    </motion.div>
  );
}
