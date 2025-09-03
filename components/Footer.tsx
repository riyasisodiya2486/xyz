"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer-section", {
        opacity: 0,
        y: 60,
        stagger: 0.2,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      });

      gsap.from(".footer-branding", {
        opacity: 0,
        y: 100,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".footer-bottom", {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-black text-white px-6 sm:px-10 md:px-16 py-12 md:py-16 overflow-hidden"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
        {/* Left Column */}
        <div className="footer-section">
          <p className="uppercase text-xs tracking-wide mb-3">Explore</p>
          <ul className="space-y-2 text-base sm:text-lg md:text-xl font-medium">
            <li><a href="#" className="hover:underline">Work</a></li>
            <li><a href="#" className="hover:underline">About</a></li>
            <li><a href="#" className="hover:underline">Services</a></li>
            <li><a href="#" className="hover:underline">Blog</a></li>
          </ul>
        </div>

        {/* Middle Column */}
        <div className="footer-section">
          <p className="uppercase text-xs tracking-wide mb-3">Stalk Us</p>
          <ul className="space-y-2 text-base sm:text-lg md:text-xl font-medium">
            <li><a href="#" className="hover:underline">LinkedIn</a></li>
            <li><a href="#" className="hover:underline">Instagram</a></li>
          </ul>
        </div>

        {/* Right Column */}
        <div className="footer-section space-y-6">
          <div>
            <p className="uppercase text-xs tracking-wide mb-2">Say Hello</p>
            <a href="mailto:hello@eson.com" className="text-base sm:text-lg md:text-xl hover:underline">
              hello@eson.com
            </a>
          </div>
          <div>
            <p className="uppercase text-xs tracking-wide mb-2">Exceptional Talent?</p>
            <a href="mailto:apply@eson.com" className="text-base sm:text-lg md:text-xl hover:underline">
              apply@eson.com
            </a>
          </div>
        </div>
      </div>

      {/* logo */}
      <div className="footer-branding mt-16 sm:mt-20 text-center">
        <p className="font-bold text-5xl sm:text-6xl md:text-8xl lg:text-9xl flex items-end justify-center">
          eson <span className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-[#F39C12] mb-3 sm:mb-4"></span> 
        </p>
      </div>

      {/* Bottom Links */}
      <div className="footer-bottom mt-8 sm:mt-10 flex flex-col sm:flex-row justify-between text-xs sm:text-sm space-y-3 sm:space-y-0 text-center sm:text-left">
        <p>© Eson Business Pvt Ltd</p>
        <div className="flex justify-center sm:justify-end space-x-4">
          <a href="#" className="hover:underline">Imprint</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Press</a>
        </div>
      </div>
    </footer>
  );
}
