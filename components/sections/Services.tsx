"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import service1 from "@/public/service1.jpg";
import service2 from "@/public/service2.jpg";
import service3 from "@/public/service3.jpg";
import service4 from "@/public/service4.jpg";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Custom Software Development",
    subheading:
      "We craft tailored web, mobile, and SaaS applications using modern tech stacks to help businesses innovate and scale effectively.",
    sideHeading: [
      "Web App Development",
      "Mobile App Development",
      "SaaS Solutions",
      "API Integration",
    ],
    image: service1,
    bg: "bg-gradient-to-br from-amber-500 to-orange-700 text-black",
  },
  {
    title: "Resource Augmentation",
    subheading:
      "Hire dedicated developers and technology experts on flexible engagement models to accelerate your project delivery.",
    sideHeading: [
      "Dedicated Developers",
      "Flexible Hiring Models",
      "Frontend Specialists",
      "Backend Specialists",
    ],
    image: service2,
    bg: "bg-gradient-to-br from-indigo-600 to-indigo-800 text-white",
  },
  {
    title: "Product Consulting",
    subheading:
      "We guide you from idea to execution with strategic insights for MVP planning, scaling, and performance optimization.",
    sideHeading: [
      "MVP Planning",
      "Product Roadmapping",
      "Market Fit Analysis",
      "Scalability Consulting",
    ],
    image: service3,
    bg: "bg-gradient-to-br from-emerald-600 to-emerald-800 text-white",
  },
  {
    title: "Brand & Digital Experience",
    subheading:
      "We create engaging digital experiences that strengthen your brand identity and connect you with your audience.",
    sideHeading: [
      "Brand Strategy",
      "UI/UX Enhancements",
      "Digital Campaign Assets",
      "Interactive Prototypes",
    ],
    image: service4,
    bg: "bg-gradient-to-br from-pink-500 to-rose-700 text-white",
  },
];

// Split words for animation
function splitWords(text: string) {
  return text.split(" ").map((word, i) => (
    <span key={i} className="inline-block overflow-hidden align-top mr-2">
      <span className="inline-block service-word">{word}</span>
    </span>
  ));
}

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean);
      if (!cards.length) return;

      if (window.innerWidth >= 768) {
        // ✅ Desktop stacking effect
        const cardHeight = cards[0].getBoundingClientRect().height;
        const peekHeight = window.innerWidth < 1024 ? 84 : 96;
        const overlap = Math.max(40, cardHeight - peekHeight);
        const totalScroll = (cards.length - 1) * overlap;

        // Pin the entire container (independent of Hero)
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top top",
          end: "+=" + totalScroll,
          pin: true,
          scrub: true,
          pinSpacing: false,
        });

        // Stack each card
        cards.forEach((card, i) => {
          (card.style as any).zIndex = String(100 + i);
          gsap.set(card, { willChange: "transform" });

          if (i === 0) return; // first card stays fixed
          gsap.to(card, {
            y: -i * overlap,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=" + totalScroll,
              scrub: true,
            },
          });
        });
      } else {
        // ✅ Mobile: simple reveal
        cards.forEach((card) => {
          const title = card.querySelectorAll(".service-title .service-word");
          const sub = card.querySelector(".service-sub");
          const list = card.querySelectorAll(".service-list li");
          const img = card.querySelector(".service-img");

          gsap.from(card, {
            opacity: 0,
            y: 40,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          });

          gsap.from(title, {
            y: "100%",
            opacity: 0,
            stagger: 0.05,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
            },
          });

          gsap.from(sub, {
            y: 30,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 75%",
            },
          });

          gsap.from(list, {
            x: -20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 70%",
            },
          });

          gsap.from(img, {
            scale: 1.1,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 70%",
            },
          });
        });
      }

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full bg-black overflow-hidden">
      <div className="text-center mb-5 mt-5 md:mt-32 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-white">Services</h2>
      </div>

      <div ref={containerRef} className="relative w-full z-10 space-y-6 md:space-y-0">
        {services.map((service, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) cardsRef.current[i] = el;
            }}
            className={`relative w-full h-auto md:h-[clamp(360px,55vh,500px)] flex flex-col justify-center px-6 md:px-10 shadow-2xl rounded-2xl ${service.bg}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-[70%_30%] gap-6 md:gap-8 md:mt-6 h-full">
              {/* Text */}
              <div>
                <h1 className="service-title text-2xl md:text-5xl font-bold mb-3 md:mb-4 mt-5 leading-tight">
                  {splitWords(service.title)}
                </h1>

                <div className="flex flex-col md:flex-row md:gap-6 justify-between">
                  <p className="service-sub text-base md:text-lg mb-4 md:mb-6 max-w-xl">
                    {service.subheading}
                  </p>

                  <ul className="service-list space-y-1 md:space-y-2 text-sm md:text-base font-medium">
                    {service.sideHeading.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Image */}
              <div className="flex justify-center mt-4 md:mt-0 items-center overflow-hidden rounded-2xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  className="service-img w-full max-h-[200px] md:max-h-[300px] object-cover rounded-xl"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
