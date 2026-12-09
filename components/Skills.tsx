"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { skillsData } from "@/data/skills";

export default function Skills() {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 3D Staggered entrance for skill cards
      gsap.fromTo(cardsRef.current,
        { opacity: 0, y: 100, rotationX: 45, scale: 0.9 },
        {
          opacity: 1, 
          y: 0, 
          rotationX: 0,
          scale: 1,
          duration: 1.2, 
          stagger: 0.15,
          ease: "expo.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          }
        }
      );

      // Magnetic & Tilt effect on cards
      cardsRef.current.forEach((card) => {
        if (!card) return;
        const xTo = gsap.quickTo(card, "rotationY", { duration: 0.8, ease: "power3.out" });
        const yTo = gsap.quickTo(card, "rotationX", { duration: 0.8, ease: "power3.out" });

        const handleMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.05;
          const y = (e.clientY - rect.top - rect.height / 2) * -0.05;
          xTo(x);
          yTo(y);
        };

        const handleLeave = () => {
          xTo(0);
          yTo(0);
        };

        card.addEventListener("mousemove", handleMove);
        card.addEventListener("mouseleave", handleLeave);
      });

      // Animate progress bars
      gsap.utils.toArray<HTMLElement>(".skill-progress").forEach(bar => {
        const width = bar.getAttribute("data-width") || "0%";
        gsap.fromTo(bar, 
          { width: "0%" }, 
          { 
            width, 
            duration: 1.5, 
            ease: "power4.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%"
            }
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-32 px-6 md:px-12 bg-background border-t border-white/5 overflow-hidden perspective-1000">
      
      {/* Background Glow Elements */}
      <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-accent-primary/10 blur-[120px] pointer-events-none transform-gpu" />
      <div className="absolute bottom-[10%] right-[-5%] w-[35vw] h-[35vw] rounded-full bg-accent-secondary/10 blur-[150px] pointer-events-none transform-gpu" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-center mb-20">
          <h2 className="font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-accent-secondary mb-6 drop-shadow-[0_0_10px_rgba(96,165,250,0.3)]">
            Technical Arsenal
          </h2>
          <h3 className="font-serif text-4xl md:text-6xl font-bold tracking-tighter text-white">
            <span className="text-glow text-transparent bg-clip-text bg-gradient-to-r from-white via-accent-secondary to-accent-primary">
              Core Competencies
            </span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, index) => (
            <div 
              key={category.id}
              ref={el => { cardsRef.current[index] = el; }}
              className="glass-panel rounded-[2rem] p-8 relative overflow-hidden group hover:border-accent-primary/40 transition-colors duration-500 preserve-3d"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                    <span className="text-accent-secondary font-sans text-xs font-bold tracking-widest">0{index + 1}</span>
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-white group-hover:text-glow transition-all duration-300">
                    {category.category}
                  </h4>
                </div>

                <div className="flex flex-col gap-6">
                  {category.items.map((skill, i) => (
                    <div key={i} className="flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                        <span className="font-sans text-sm text-neutral-300 tracking-wide">{skill.name}</span>
                        <span className="font-sans text-xs text-accent-secondary/70 font-mono">{skill.level}%</span>
                      </div>
                      {/* Custom Progress Bar */}
                      <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="skill-progress h-full bg-gradient-to-r from-accent-secondary to-accent-primary rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                          data-width={`${skill.level}%`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
