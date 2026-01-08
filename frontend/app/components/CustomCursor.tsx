"use client";

import { useEffect, useState } from "react";

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <div
      className="hidden md:block"
      style={{
        position: "fixed",
        left: mousePosition.x,
        top: mousePosition.y,
        // Replace with your image
        backgroundImage: "url(/cursor.png)",
        backgroundSize: "cover",
        width: "28px", // Adjust size as needed
        height: "28px",
        pointerEvents: "none", // Ensures the cursor doesn't block clicks on underlying elements
        transform: "translate(-50%, -50%)", // Centers the image on the cursor point
        zIndex: 9999,
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.15s ease",
      }}
    />
  );
};

export default CustomCursor;
