"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { number: "01", title: "Discover", description: "We start by understanding your goals, challenges, and vision to set a clear foundation." },
  { number: "02", title: "Plan", description: "We design a strategic roadmap and user-focused solutions to align with your objectives." },
  { number: "03", title: "Build", description: "We develop, test, and refine your product using modern tech and best practices." },
  { number: "04", title: "Deliver", description: "We launch, monitor, and support to ensure long-term success and growth." },
];

function splitWords(text: string) {
  return text.split(" ").map((word, i) => (
    <span key={i} className="inline-block overflow-hidden align-top mr-2">
      <span className="inline-block process-word">{word}</span>
    </span>
  ));
}

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lampRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title words
      const words = containerRef.current?.querySelectorAll(".process-word");
      if (words) {
        gsap.set(words, { yPercent: 120, opacity: 0 });
        gsap.to(words, {
          yPercent: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        });
      }

      // Animate timeline vertical line
      const line = containerRef.current?.querySelector(".timeline-line");
      if (line) gsap.set(line, { scaleY: 0, transformOrigin: "top center" });
      if (line) gsap.to(line, { scaleY: 1, ease: "power2.out", scrollTrigger: { trigger: line, start: "top 85%", end: "bottom 20%", scrub: true } });

      // Animate steps
      const stepsEls = containerRef.current?.querySelectorAll(".timeline-step");
      stepsEls?.forEach((step, i) => {
        const num = step.querySelector(".step-number");
        const card = step.querySelector(".step-card");
        const dot = step.querySelector(".connector-dot");
        const connector = step.querySelector(".connector-line");

        gsap.set([num, card], { opacity: 0, y: 50 });
        gsap.set(dot, { scale: 0, opacity: 0 });
        gsap.set(connector, { scaleX: 0, transformOrigin: i % 2 === 0 ? "right center" : "left center" });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: step, start: "top 80%" }
        });

        tl.to(dot, {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          ease: "back.out(2)",
          onComplete: () => {
            // Step dot pulse
            gsap.to(dot, {
              scale: 1.2,
              boxShadow: "0 0 20px 6px rgba(16,185,129,0.5)",
              duration: 1.2,
              repeat: -1,
              yoyo: true,
              ease: "power2.inOut"
            });

            // Trigger top lamp glow
            if (lampRef.current) {
              gsap.fromTo(lampRef.current,
                { boxShadow: "0 0 0px 0 rgba(16,185,129,0.4)" },
                { boxShadow: "0 0 40px 20px rgba(16,185,129,0.4)", duration: 0.8, yoyo: true, repeat: 1, ease: "power1.inOut" }
              );
            }
          }
        })
          .to(connector, { scaleX: 1, duration: 0.6, ease: "power3.out" }, "-=0.2")
          .to([num, card], { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=0.4");
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
    suppressHydrationWarning
    className="relative w-full bg-gradient-to-br from-zinc-900 via-black to-zinc-950 text-white py-28 px-6 md:px-12">
      <div ref={containerRef} className="max-w-6xl mx-auto relative">
          <h2 className="text-4xl md:text-6xl font-bold">How we work</h2>

        {/* Top Lamp */}
        <div ref={lampRef} className="w-16 h-16 bg-emerald-500 rounded-full mx-auto mb-10 shadow-lg" />

        {/* Title */}
        <div className="text-center mb-20">
          <p className="mt-4 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">A clear process that reduces hesitation and builds trust.</p>
        </div>

        {/* Timeline Line */}
        <div className="absolute left-1/2 top-0 w-[4px] h-full bg-gradient-to-b from-emerald-500 via-emerald-600 to-emerald-700 rounded-full timeline-line" />

        {/* Steps */}
        <div className="space-y-20 relative">
          {steps.map((step, i) => (
            <div key={i} className={`timeline-step flex flex-col md:flex-row items-center md:items-start relative ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
              <div className="absolute left-1/2 transform -translate-x-1/2 connector-dot w-5 h-5 rounded-full bg-emerald-500 shadow-lg z-20" />
              <div className={`absolute top-1/2 h-[2px] bg-gradient-to-r from-emerald-400 to-emerald-600 connector-line ${i % 2 === 0 ? "right-1/2 translate-x-1/2" : "left-1/2 -translate-x-1/2"} w-[120px]`} />
              <div className="step-number w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-xl font-bold shadow-lg relative z-10">{step.number}</div>
              <div className={`step-card bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl max-w-md ${i % 2 === 0 ? "md:mr-10 md:text-right" : "md:ml-10"}`}>
                <h3 className="text-2xl font-semibold mb-2 text-emerald-400">{step.title}</h3>
                <p className="text-gray-300">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
