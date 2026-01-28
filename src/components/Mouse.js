import React, { useState, useEffect, useRef } from "react";

const MouseAnimation = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const ballRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    let animationFrame;

    const animate = () => {
      ballRef.current.x += (mousePos.x - ballRef.current.x) * 0.12;
      ballRef.current.y += (mousePos.y - ballRef.current.y) * 0.12;

      const ball = document.getElementById("mouse-ball");
      if (ball) {
        ball.style.left = `${ballRef.current.x}px`;
        ball.style.top = `${ballRef.current.y}px`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrame);
  }, [mousePos]);

  return (
    <div
      id="mouse-ball"
      className="
        fixed w-8 h-8
        rounded-full
        pointer-events-none
        transform -translate-x-1/2 -translate-y-1/2
        z-[9999]

        bg-gradient-to-br from-purple-500 to-fuchsia-600
        shadow-[0_0_20px_rgba(168,85,247,0.6)]
        mix-blend-screen
      "
    />
  );
};

export default MouseAnimation;
