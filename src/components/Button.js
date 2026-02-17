import React, { useRef } from "react";

const MagneticButton = ({
  children,
  className = "",
  strength = 0.22,     // subtle magnetic pull
  hoverScale = 1.04,   // premium scale
  onClick              // ✅ ADD THIS
}) => {
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    const btn = buttonRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `
      translate(${x * strength}px, ${y * strength}px)
      scale(${hoverScale})
    `;
    btn.style.boxShadow =
      "0 20px 40px rgba(139,92,246,0.25), 0 0 0 1px rgba(255,255,255,0.08)";
  };

  const handleMouseLeave = () => {
    const btn = buttonRef.current;
    if (!btn) return;

    btn.style.transform = "translate(0px, 0px) scale(1)";
    btn.style.boxShadow =
      "0 10px 30px rgba(0,0,0,0.35)";
  };

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}     // ✅ FIXED
      className={`
        relative
        transition-[transform,box-shadow]
        duration-300
        ease-[cubic-bezier(0.22,1,0.36,1)]
        will-change-transform
        cursor-pointer
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default MagneticButton;
