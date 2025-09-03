"use client";
import React, { useEffect, useRef } from "react";
import { WavyBackground } from "@/components/ui/wavy-background";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Cta() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", 
        },
      });

      tl.from(".cta-headline", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
        .from(".cta-sub", {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        }, "-=0.5")
        .from(".cta-btn", {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.2,
        }, "-=0.4");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <WavyBackground className="max-w-4xl mx-auto pb-20" ref={sectionRef}>
      {/* Headline */}
      <h2 className="cta-headline text-3xl md:text-5xl lg:text-7xl text-white font-bold text-center leading-tight">
        Let&apos;s Build Something Extraordinary Together
      </h2>

      {/* Subheading */}
      <p className="cta-sub text-base md:text-lg mt-6 text-white/90 font-light text-center max-w-2xl mx-auto">
        Schedule a free 30-min strategy session with our experts.
      </p>

        <div className="flex justify-center md:gap-6 gap-3 mt-10 flex-col md:flex-row ">
        <button className="md:px-6 py-2 px-4 rounded-full bg-white text-black font-semibold text-sm md:text-lg hover:scale-105 transition-transform duration-300 shadow-lg">
          Book a Free Consultation
        </button>
        <button className="md:px-6 py-2 rounded-full border border-white text-white font-semibold text-sm md:text-lg hover:bg-white/10 transition-colors duration-300">
          Contact Us
        </button>
      </div>
    </WavyBackground>
  );
}
