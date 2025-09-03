"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { useLoader } from "@/store/Loader";
import WhyChooseUs from "./WhyChooseUs";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const floatingBoxRef = useRef<HTMLDivElement>(null);
  const revealSectionRef = useRef<HTMLDivElement>(null);
  const { isLoaded } = useLoader();

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      /** --------------------
       * Headline split animation
       * -------------------- */
      const split = new SplitType(".hero-line.split", {
        types: "words, chars",
      });

      gsap.from(split.chars, {
        y: 100,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
        stagger: { each: 0.015, from: "start" },
        force3D: true,
      });

      gsap.to(".gradient-word", {
        backgroundPosition: "200% center",
        duration: 6,
        repeat: -1,
        ease: "linear",
      });

      gsap.fromTo(
        ".outline-word",
        { WebkitTextStrokeColor: "transparent", opacity: 0.4 },
        {
          WebkitTextStrokeColor: "#fff",
          opacity: 1,
          duration: 1.8,
          ease: "power2.inOut",
          force3D: true,
        }
      );

      /** --------------------
       * Scroll Timeline
       * -------------------- */
      const whyChooseUsHeight =
        revealSectionRef.current?.scrollHeight || window.innerHeight;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: () => "+=" + (window.innerHeight + whyChooseUsHeight),
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Floating box expansion (width/height instead of scale)
      tl.to(floatingBoxRef.current, {
        width: "100vw",
        height: whyChooseUsHeight,
        top: 0,
        left: 0,
        borderRadius: "0rem",
        duration: 1.6,
        ease: "power4.inOut",
      });

      // Reveal section
      tl.to(
        revealSectionRef.current,
        {
          opacity: 1,
          y: -30,
          duration: 1.2,
          ease: "power3.out",
        },
        "-=0.8"
      );
    }, heroRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-black text-white px-6"
    >
      {/* Headline */}
      <h1 className="hero-headline text-center font-bold leading-tight relative z-10 glow-text">
        <span className="hero-line split block text-5xl md:text-7xl">
          We Build
        </span>
        <span className="hero-line block text-5xl md:text-7xl">
          <span className="gradient-word gradient-glow bg-gradient-to-r from-green-400 via-yellow-500 to-orange-500 bg-clip-text text-transparent font-extrabold bg-[length:200%_200%]">
            Scalable
          </span>{" "}
          Software & Teams
        </span>
        <span className="hero-line block text-5xl md:text-7xl">
          That{" "}
          <span className="outline-word italic font-light text-transparent stroke-text">
            Power
          </span>{" "}
          Your Growth
        </span>
      </h1>

      {/* Subheading */}
      <p className="hero-sub mt-8 text-xm md:text-2xl tracking-wide text-gray-300 max-w-3xl text-center font-majesty relative z-10">
        Eson helps startups and enterprises accelerate digital transformation
        with custom software solutions and on-demand resource augmentation.
      </p>

      {/* Buttons */}
      <div className="mt-10 flex gap-6 justify-center relative z-10">
        <button className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px]">
          <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] 
          bg-[conic-gradient(from_90deg_at_50%_50%,#34d399_0%,#059669_50%,#34d399_100%)]" />
          <span className="inline-flex h-full w-full items-center justify-center rounded-full 
          bg-black px-6 py-1 text-base font-medium text-white backdrop-blur-3xl">
            Book a Free Consultation
          </span>
        </button>
        <button className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px]">
          <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] 
          bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
          <span className="inline-flex h-full w-full items-center justify-center rounded-full 
          bg-slate-950 px-6 py-1 text-base font-medium text-white backdrop-blur-3xl">
            Explore Our Services
          </span>
        </button>
      </div>

      {/* Floating Box */}
      <div
        ref={floatingBoxRef}
        className="absolute left-6 bottom-6 w-24 h-24 bg-white rounded-2xl overflow-hidden z-20 flex items-start justify-center"
      >
        <div
          ref={revealSectionRef}
          className="opacity-0 w-full max-w-full bg-black text-white flex flex-col items-center justify-start p-6 md:p-16"
        >
          <WhyChooseUs />
        </div>
      </div>
    </section>
  );
}
