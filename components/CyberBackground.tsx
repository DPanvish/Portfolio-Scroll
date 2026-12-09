"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CyberBackground() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    // Infinite moving grid animation
    gsap.to(gridRef.current, {
      backgroundPosition: "0px 50px",
      ease: "none",
      repeat: -1,
      duration: 2
    });
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-background">
      {/* Deep space radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-accent-primary/10 rounded-full blur-[200px]" />
      
      {/* 3D Animated Grid Floor */}
      <div 
        ref={gridRef}
        className="absolute bottom-0 left-[-50%] w-[200%] h-[60vh]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(124, 58, 237, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(124, 58, 237, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          transform: "perspective(600px) rotateX(75deg)",
          transformOrigin: "bottom center",
          boxShadow: "inset 0 100px 100px rgba(15, 15, 35, 1)"
        }}
      />
      
      {/* 3D Animated Grid Ceiling */}
      <div 
        className="absolute top-0 left-[-50%] w-[200%] h-[40vh] opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(244, 63, 94, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(244, 63, 94, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
          transform: "perspective(600px) rotateX(-80deg)",
          transformOrigin: "top center",
          boxShadow: "inset 0 -100px 100px rgba(15, 15, 35, 1)"
        }}
      />
    </div>
  );
}
