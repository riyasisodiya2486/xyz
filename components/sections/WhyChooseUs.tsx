"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  /* ---------- Smooth Scroll (Lenis) ---------- */
  useEffect(() => {
    if (!mounted) return;
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t: number) => 1 - Math.pow(2, -10 * t),
      wheelMultiplier: 1.2,
      touchMultiplier: 2,
    });

    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, [mounted]);

  /* ---------- Glowing Particles Background ---------- */
  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.max(1, window.devicePixelRatio || 1);
    let w = 0, h = 0, rafId = 0;

    type Particle = { x: number; y: number; vx: number; vy: number; r: number; c: string };
    const particles: Particle[] = [];
    const COLORS = ["#34d399", "#f59e0b", "#f97316", "#10b981"]; // green-orange palette
    const COUNT = 40;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const init = () => {
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: rand(0, w),
          y: rand(0, h),
          vx: rand(-0.2, 0.2),
          vy: rand(-0.2, 0.2),
          r: rand(3, 6),
          c: COLORS[i % COLORS.length],
        });
      }
    };

    const mouse = { x: w / 2, y: h / 2 };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const p of particles) {
        // parallax to mouse
        const dx = (mouse.x - w / 2) * 0.02;
        const dy = (mouse.y - h / 2) * 0.02;
        const x = p.x + dx;
        const y = p.y + dy;

        const g = ctx.createRadialGradient(x, y, 0, x, y, p.r * 4);
        g.addColorStop(0, p.c);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();

        // motion
        p.x += p.vx;
        p.y += p.vy;

        // wrap
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    window.addEventListener("mousemove", onMove);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [mounted]);

  /* ---------- Animations (text/cards/counters) ---------- */
  useEffect(() => {
    if (!mounted) return;
    const ctx = gsap.context(() => {
      // Headline split animation
      const split = new SplitType(".reveal-line", { types: "chars" });
      gsap.from(split.chars, {
        opacity: 0,
        yPercent: 120,
        rotateX: -90,
        transformOrigin: "50% 100%",
        stagger: 0.03,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: { trigger: ".reveal-line", start: "top 80%" },
      });

      // Paragraph
      gsap.from(".eson-text", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".eson-text", start: "top 85%" },
      });

      // Cards
      ScrollTrigger.batch(".eson-card", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 80, opacity: 0, scale: 0.92 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1.2,
              ease: "expo.out",
              stagger: { each: 0.1 },
            }
          ),
      });

      // Counters
      document.querySelectorAll<HTMLElement>(".counter").forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const animate = () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: "power1.out",
            onUpdate: () => (el.innerText = `${Math.floor(obj.val)}+`),
          });
        };
        ScrollTrigger.create({
          trigger: el,
          start: "top 95%",
          once: true,
          onEnter: animate,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [mounted]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-black overflow-hidden selection:bg-green-400/40 "
    >

      {/* Canvas Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 -z-20 w-full h-full pointer-events-none"
      />

      {/* Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-20 pt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="">
          {["Why Choose", "eson for Your", "Next Project?"].map((line, i) => (
            <h2
              key={i}
              className="reveal-line overflow-hidden text-5xl md:text-7xl font-bold leading-tight tracking-tight drop-shadow-2xl"
            >
              <span
                className={`block ${
                  i === 2
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-400 to-orange-500"
                    : "text-white"
                }`}
              >
                {line}
              </span>
            </h2>
          ))}
        </div>

        <div className="eson-text flex flex-col gap-7">
          <p className="text-gray-300 text-lg leading-relaxed max-w-lg">
            Businesses worldwide trust Eson to scale their technology. From
            startups to enterprises, we craft solutions that drive innovation
            and accelerate growth.
          </p>
          <button className="group relative inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-green-400 via-yellow-500 to-orange-500 text-black rounded-full font-semibold overflow-hidden shadow-2xl shadow-orange-500/30">
            <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
              Let’s Talk →
            </span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-500 via-yellow-400 to-orange-400 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-700" />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="relative z-10 grid md:grid-cols-4 gap-6 max-w-7xl mx-auto px-6 md:px-20 mt-10">
        {[
          { title: "Custom Solutions", desc: "Tailored strategies designed around your goals." },
          { title: "Scalable Development", desc: "Future-proof systems that evolve with you." },
          { title: "Top-Tier Talent", desc: "Elite engineers and domain specialists at your service." },
          { title: "Speed Meets Precision", desc: "Agile processes to deliver impact faster." },
        ].map((item, i) => (
          <div
            key={i}
            className="eson-card relative group rounded-3xl p-7 flex flex-col gap-5
            border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden
            transition-transform duration-500 ease-out hover:scale-[1.06] hover:-translate-y-3
            hover:border-green-400 hover:shadow-[0_0_60px_rgba(34,197,94,0.45)]"
          >
            <h3 className="text-2xl font-semibold text-white drop-shadow-md">{item.title}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center relative z-10 max-w-7xl mx-auto px-6 md:px-20 mt-8">
        {[
          { num: 200, label: "Projects Delivered" },
          { num: 95, label: "Client Retention (%)" },
          { num: 15, label: "Years of Experience" },
          { num: 30, label: "Technology Domains" },
        ].map((stat, i) => (
          <div key={i} className="flex flex-col items-center">
            <span
              className="counter text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-400 to-orange-500 drop-shadow-2xl"
              data-target={stat.num}
            >
              0+
            </span>
            <p className="text-gray-400 mt-2 text-sm md:text-base">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
