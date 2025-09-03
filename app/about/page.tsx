"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const paraRef = useRef<HTMLParagraphElement | null>(null);
  const circleRef1 = useRef<HTMLDivElement | null>(null);
  const circleRef2 = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (headingRef.current && paraRef.current) {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 120 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: "power4.out",
        }
      );

      gsap.fromTo(
        paraRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          delay: 0.4,
          duration: 1.4,
          ease: "power4.out",
        }
      );
    }

    if (circleRef1.current && circleRef2.current) {
      gsap.to(circleRef1.current, {
        x: 50,
        y: 30,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(circleRef2.current, {
        x: -50,
        y: -40,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col px-6 overflow-hidden">

      {/* Animated glowing background orbs */}
      <div
        ref={circleRef1}
        className="absolute w-[700px] h-[700px] top-[-200px] left-[-200px] rounded-full bg-gradient-to-r from-purple-600/20 via-pink-600/10 to-blue-500/20 blur-3xl z-10"
      />
      <div
        ref={circleRef2}
        className="absolute w-[500px] h-[500px] bottom-[-150px] right-[-150px] rounded-full bg-gradient-to-r from-blue-600/20 via-cyan-400/10 to-purple-500/20 blur-3xl z-10"
      />

      {/* Hero Section */}
      <div className="relative z-20 flex flex-col justify-center items-center text-center min-h-[90vh] space-y-6 pt-24">
        {/* pt-24 ensures content is not hidden behind fixed navbar */}
        <h1
          ref={headingRef}
          className="text-7xl md:text-8xl font-extrabold tracking-tight leading-tight"
        >
          About{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-400 to-orange-500 drop-shadow-lg">
            eson
          </span>
        </h1>

        <p
          ref={paraRef}
          className="max-w-3xl text-lg md:text-xl leading-relaxed text-gray-300"
        >
          At <span className="font-semibold text-white">Eson</span>, we merge{" "}
          <span className="text-purple-400">design</span> and{" "}
          <span className="text-blue-400">technology</span> to craft
          unforgettable experiences. Our ethos is rooted in{" "}
          <span className="italic text-pink-400">innovation</span>,{" "}
          <span className="italic text-purple-300">storytelling</span>, and
          building{" "}
          <span className="italic text-cyan-400">digital identities</span> that
          leave a lasting mark.
        </p>
      </div>

      {/* Divider line */}
      <div className="relative z-20 flex justify-center">
        <div className="w-32 h-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full" />
      </div>

      {/* Secondary section */}
      <div className="relative z-20 flex flex-col md:flex-row justify-center items-center gap-12 py-20">
        <div className="flex-1 text-center md:text-left space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="text-purple-400">Vision</span>
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            We aim to redefine digital presence with cutting-edge solutions that
            balance functionality, design, and innovation. Our mission is to
            transform brands into experiences.
          </p>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="w-72 h-72 rounded-2xl bg-gradient-to-tr from-purple-600 to-blue-500 shadow-2xl shadow-purple-500/40 flex items-center justify-center">
            <span className="text-5xl font-extrabold text-white">∞</span>
          </div>
        </div>
      </div>

      {/* Decorative gradient footer overlay */}
      <div className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-black to-transparent z-10" />

      <Footer />
    </div>
  );
}
