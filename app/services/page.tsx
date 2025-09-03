"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { services } from "@/data/services";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const shapesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Animate cards on scroll
    cardsRef.current.forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 100,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
        },
        delay: i * 0.2,
      });
    });

    // Floating shapes animation
    shapesRef.current.forEach((shape, i) => {
      gsap.to(shape, {
        y: "+=30",
        x: "+=20",
        rotation: 360,
        duration: 12 + i * 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    // Cursor glow effect
    const cursor = document.createElement("div");
    cursor.style.width = "20px";
    cursor.style.height = "20px";
    cursor.style.borderRadius = "50%";
    cursor.style.position = "fixed";
    cursor.style.pointerEvents = "none";
    cursor.style.background = "radial-gradient(circle, #f97316, #34d399, #facc15)";
    cursor.style.mixBlendMode = "difference";
    cursor.style.zIndex = "9999";
    document.body.appendChild(cursor);

    window.addEventListener("mousemove", (e) => {
      gsap.to(cursor, { x: e.clientX - 10, y: e.clientY - 10, duration: 0.15 });
    });

    return () => {
      document.body.removeChild(cursor);
    };
  }, []);

  return (
    <div className="relative bg-[#0a0a0a] text-white overflow-hidden">

      {/* Floating abstract shapes */}
      <div
        ref={(el) => el && shapesRef.current.push(el)}
        className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-[#f97316]/20 via-[#facc15]/20 to-[#34d399]/20 blur-3xl -top-32 -left-32 pointer-events-none"
      />
      <div
        ref={(el) => el && shapesRef.current.push(el)}
        className="absolute w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#60a5fa]/20 via-[#a78bfa]/20 to-[#f472b6]/20 blur-2xl -bottom-32 -right-32 pointer-events-none"
      />

      {/* Page content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-24 space-y-32">
        <h1 className="text-6xl md:text-7xl font-extrabold text-center text-white drop-shadow-lg">
          Our Services
        </h1>

        <div className="space-y-32">
          {services.map((service, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className={`flex flex-col md:flex-row items-center gap-12 ${
                i % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative w-full md:w-1/2 h-[400px] rounded-3xl overflow-hidden shadow-2xl transform transition-transform duration-500 ${service.bg} group`}
              >
                <Image
                  src={service.image || "/placeholder.jpg"}
                  alt={service.title}
                  className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/50 rounded-3xl pointer-events-none" />
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2 space-y-6">
                <h2 className="text-4xl font-bold text-gradient">{service.title}</h2>
                <p className="text-lg text-gray-300">{service.subheading}</p>
                <ul className="grid grid-cols-2 gap-3 text-sm text-gray-200">
                  {service.sideHeading.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-lg backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors duration-300"
                    >
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#facc15] via-[#34d399] to-[#f97316] animate-pulse-slow"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <Footer />
      </div>

      <style jsx>{`
        .text-gradient {
          background: linear-gradient(90deg, #facc15, #34d399, #f97316);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 10s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
