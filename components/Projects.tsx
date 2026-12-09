"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projectsData as projects } from "@/data/projects";

export default function Projects() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeProject = projects[activeIndex];

  useEffect(() => {
    if (!projects || !containerRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );
  }, []);

  // Cyberpunk Terminal Text Reveal when activeIndex changes
  useEffect(() => {
    if (!cardRef.current || !titleRef.current) return;
    
    // Card entrance
    gsap.fromTo(cardRef.current, 
      { opacity: 0, x: 50, scale: 0.95 }, 
      { opacity: 1, x: 0, scale: 1, duration: 0.6, ease: "power4.out" }
    );

    // Text decoding effect on the title
    const originalText = activeProject.title;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
    
    let obj = { value: 0 };
    gsap.to(obj, {
      value: originalText.length,
      duration: 0.8,
      ease: "none",
      onUpdate: () => {
        if (titleRef.current) {
          const currentLength = Math.floor(obj.value);
          const decoded = originalText.substring(0, currentLength);
          let scrambled = "";
          for(let i = 0; i < originalText.length - currentLength; i++) {
            scrambled += chars[Math.floor(Math.random() * chars.length)];
          }
          titleRef.current.innerText = decoded + scrambled;
        }
      },
      onComplete: () => {
        if (titleRef.current) titleRef.current.innerText = originalText;
      }
    });

  }, [activeIndex, activeProject.title]);

  if (!projects || projects.length === 0) return null;

  return (
    <section ref={containerRef} className="relative py-32 px-6 md:px-12 z-20 border-t border-white/5 bg-transparent min-h-screen flex flex-col justify-center">
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        <div className="mb-16">
          <h2 className="font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-accent-secondary mb-4 drop-shadow-[0_0_10px_rgba(244,63,94,0.3)]">
            SYSTEM.ARCHIVES
          </h2>
          <h3 className="font-serif text-4xl md:text-6xl font-bold tracking-tighter text-white uppercase text-glow">
            Deployed <span className="text-accent-primary">Protocols</span>
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          
          {/* LEFT: Cyberpunk Master List */}
          <div className="w-full lg:w-5/12 flex flex-col">
            <div className="flex flex-col gap-3">
              {projects.map((project: any, index: number) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={project.id}
                    onClick={() => setActiveIndex(index)}
                    className={`group flex items-center p-5 rounded-none border-l-4 transition-all duration-300 text-left relative overflow-hidden ${
                      isActive 
                        ? "border-accent-primary bg-accent-primary/10" 
                        : "border-white/10 bg-black/40 hover:bg-white/5 hover:border-accent-secondary/50"
                    }`}
                  >
                    {/* Hover Glitch Scanline */}
                    <div className="absolute inset-0 w-full h-[2px] bg-accent-secondary/50 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out z-0" />
                    
                    <div className="relative z-10 flex items-center justify-between w-full">
                      <div className="flex items-center gap-4">
                        <span className={`font-sans text-xs font-bold tracking-widest uppercase transition-colors ${isActive ? "text-accent-primary" : "text-neutral-500"}`}>
                          0{index + 1}
                        </span>
                        <h4 className={`font-serif text-xl md:text-2xl font-bold transition-colors uppercase tracking-wider ${isActive ? "text-white text-glow" : "text-neutral-400 group-hover:text-white"}`}>
                          {project.title}
                        </h4>
                      </div>
                      
                      <div className={`transform transition-all duration-300 ${isActive ? "opacity-100 translate-x-0 text-accent-secondary" : "opacity-0 -translate-x-4"}`}>
                        <ArrowRight className="w-6 h-6" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Detail Display Card */}
          <div className="w-full lg:w-7/12 h-full">
            <div 
              ref={cardRef}
              className="w-full glass-panel border border-accent-primary/20 shadow-[0_0_30px_rgba(124,58,237,0.1)] flex flex-col relative"
              style={{ borderRadius: "0 24px 0 24px" }}
            >
              {/* Tactical UI Corners */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent-secondary z-20" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent-primary z-20" />

              {/* Image Header */}
              <div className="w-full aspect-video relative overflow-hidden bg-black flex items-center justify-center p-2 border-b border-accent-primary/20">
                <div className="w-full h-full relative overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] ease-linear hover:scale-110 opacity-70"
                    style={{ backgroundImage: `url(${activeProject.thumbnailUrl})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
                  {/* Digital overlay scanlines on image */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)" }} />
                </div>
              </div>
              
              {/* Content Detail */}
              <div className="p-8 flex flex-col relative z-10 bg-black/60">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                  <h4 
                    ref={titleRef}
                    className="font-serif text-3xl md:text-4xl font-bold tracking-tighter text-white uppercase text-glow"
                  >
                    {activeProject.title}
                  </h4>
                  
                  <div className="flex gap-4">
                    {activeProject.githubUrl && (
                      <a href={activeProject.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-neutral-400 hover:text-accent-secondary transition-colors">
                        <span className="font-sans text-[10px] uppercase tracking-widest hidden sm:inline">Source</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
                        </svg>
                      </a>
                    )}
                    {activeProject.liveUrl && (
                      <a href={activeProject.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-accent-primary hover:text-white transition-colors">
                        <span className="font-sans text-[10px] uppercase tracking-widest hidden sm:inline">Execute</span>
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                
                <div className="w-full h-[1px] bg-gradient-to-r from-accent-primary/50 to-transparent mb-6" />

                <p className="font-sans text-neutral-300 font-light leading-relaxed mb-10 text-sm md:text-base">
                  {activeProject.description}
                </p>
                
                <div>
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-accent-primary mb-3 block">SYS.MODULES_LOADED</span>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.techStack?.map((tech: string, i: number) => (
                      <span key={i} className="px-3 py-1 border border-accent-secondary/30 bg-accent-secondary/10 text-white text-[10px] font-sans tracking-widest uppercase shadow-[0_0_10px_rgba(244,63,94,0.1)]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}