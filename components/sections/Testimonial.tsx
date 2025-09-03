"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Sophia Turner",
    role: "Creative Director",
    company: "DesignHub",
    text: "Working with this team was a game-changer. Their creativity and attention to detail blew us away.",
    image: "/testimonial1.jpg", 
  },
  {
    name: "Arjun Mehta",
    role: "Founder",
    company: "TechNova",
    text: "They delivered more than just design — they crafted an experience. Absolutely stunning work!",
    image: "/testimonial2.jpg", 
  },
  {
    name: "Isabella Chen",
    role: "Marketing Head",
    company: "Brandverse",
    text: "Professional, innovative, and passionate. They transformed our vision into something extraordinary.",
    image: "/testimonial3.jpg", 
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // headline animation
      gsap.from(".testimonial-heading span", {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        ease: "power4.out",
        duration: 1.2,
        scrollTrigger: {
          trigger: ".testimonial-heading",
          start: "top 80%",
        },
      });

      // cards animation
      gsap.from(".testimonial-card", {
        y: 80,
        stagger: 0.25,
        ease: "power3.out",
        duration: 1.2,
        scrollTrigger: {
          trigger: ".testimonial-grid",
          start: "top 85%",
        },
      });

      // marquee animation
      gsap.to(".marquee-track", {
        xPercent: -50,
        repeat: -1,
        duration: 20,
        ease: "linear",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      suppressHydrationWarning
      ref={sectionRef}
      className="relative w-full min-h-screen bg-black text-white px-6 md:px-20 py-28 overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-neutral-950 via-black to-neutral-900" />
   
      {/* Heading */}
      <div className="testimonial-heading text-center text-5xl md:text-7xl font-bold uppercase leading-tight mb-20 overflow-hidden">
        {"Testimonials & Social Proof".split(" ").map((word, i) => (
          <span key={i} className="inline-block mr-3">
            {word}
          </span>
        ))}
      </div>

      {/* Testimonials Grid */}
      <div className="testimonial-grid grid md:grid-cols-3 gap-12">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="testimonial-card bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl p-8 flex flex-col gap-6 shadow-lg border border-neutral-700 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:-translate-y-3 hover:border-purple-400/50"
          >
            <p className="text-lg md:text-xl leading-relaxed text-neutral-200 italic">
              “{t.text}”
            </p>
            <div className="flex items-center gap-4 mt-auto group">
              <img
                src={t.image}
                alt={t.name}
                className="w-14 h-14 rounded-full object-cover border border-neutral-600 transition-transform duration-500 group-hover:scale-110"
              />
              <div>
                <h4 className="font-semibold text-lg">{t.name}</h4>
                <p className="text-sm text-neutral-400">
                  {t.role}, {t.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Marquee Social Proof */}
      <div className="mt-32 overflow-hidden border-t border-neutral-800 py-8">
        <div className="marquee-track flex gap-20 whitespace-nowrap text-2xl font-bold uppercase tracking-widest">
          <span>Trusted by Leading Brands</span>
          <span> • </span>
          <span>DesignHub</span>
          <span> • </span>
          <span>TechNova</span>
          <span> • </span>
          <span>Brandverse</span>
          <span> • </span>
          <span>NextGen Studio</span>
          <span> • </span>
          <span>Global Creators</span>
        </div>
      </div>
    </section>
  );
}
