import { motion } from "framer-motion";
import { useMemo } from "react";

const FloatingParticles = () => {
  const dots = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 8 + 6,
        delay: Math.random() * 2,
      })),
    []
  );

  return (
    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
      {dots.map((dot) => (
        <motion.span
          key={dot.id}
          className="absolute rounded-full"
          style={{
            top: `${dot.top}%`,
            left: `${dot.left}%`,
            width: dot.size,
            height: dot.size,

            // ✅ NO BLUE
            background:
              "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.1) 70%)",

            boxShadow: "0 0 12px rgba(255,255,255,0.4)",
          }}
          animate={{
            y: [-10, -60],
            opacity: [0.9, 0],
            scale: [1, 0.6],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: dot.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
