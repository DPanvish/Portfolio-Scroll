"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import Magnetic from "@/components/Magnetic";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current) return;

    // Advanced Text Reveal
    const splitTitle = new SplitType(titleRef.current, { types: 'chars' });
    gsap.set(splitTitle.chars, { opacity: 0, scale: 0, rotationX: 90, z: -100 });
    
    gsap.to(splitTitle.chars, {
      opacity: 1,
      scale: 1,
      rotationX: 0,
      z: 0,
      duration: 1.5,
      stagger: 0.04,
      ease: "elastic.out(1, 0.5)",
      delay: 0.2
    });

    return () => {
      splitTitle.revert();
    };
  }, []);

  // Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: any[] = [];
    const numParticles = Math.min(100, Math.floor((width * height) / 10000));
    
    let mouseX = -1000;
    let mouseY = -1000;

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: Math.random() * 2 + 1
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw particles
      ctx.fillStyle = "rgba(124, 58, 237, 0.8)";
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse interaction (Repel)
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          const angle = Math.atan2(dy, dx);
          const force = (150 - dist) / 150;
          p.x += Math.cos(angle) * force * 5;
          p.y += Math.sin(angle) * force * 5;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw lines between close particles
      ctx.strokeStyle = "rgba(244, 63, 94, 0.15)";
      ctx.lineWidth = 1;
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-transparent perspective-1000">
      
      {/* Interactive Particle Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 pointer-events-none"
      />
      
      {/* Intense Glowing Core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-accent-primary/20 blur-[150px] pointer-events-none transform-gpu z-0" />

      {/* Main Content (No Card) */}
      <div className="relative z-10 text-center px-6">
        <p className="font-sans text-accent-secondary text-sm md:text-base tracking-[0.4em] uppercase mb-6 drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]">
          Full-Stack System Architect
        </p>
        
        <h1 ref={titleRef} className="font-serif text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter text-white drop-shadow-2xl mb-8 leading-tight">
          ENGINEERING <br/>
          <span className="text-glow text-transparent bg-clip-text bg-gradient-to-r from-accent-primary via-white to-accent-secondary">
            IMMERSION.
          </span>
        </h1>
        
        <p className="font-sans text-neutral-400 max-w-xl mx-auto text-sm md:text-lg mb-12">
          Bridging heavy backend logic with hyper-interactive frontend experiences. We don't just build UI; we architect spatial realities.
        </p>
        
        <div className="flex items-center justify-center">
          <Magnetic>
            <button className="px-8 py-4 rounded-full border border-accent-secondary/50 bg-black/50 backdrop-blur-md text-white font-sans text-xs font-bold tracking-[0.2em] uppercase hover:bg-accent-secondary hover:text-white hover:border-accent-secondary transition-all duration-300 shadow-[0_0_30px_rgba(244,63,94,0.3)]">
              Initiate Sequence
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}