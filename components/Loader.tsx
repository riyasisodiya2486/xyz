"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Smiley from "./Smiley";
import { useLoader } from "@/store/Loader";

export default function Loader() {
  const { setLoaded } = useLoader();
  const [show, setShow] = useState(true);

  const loaderRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const smileyRef = useRef<HTMLDivElement>(null);
  const smileyFaceRef = useRef<HTMLDivElement>(null);
  const dotTargetRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // initial states
    gsap.set(smileyRef.current, {
      x: "-100vw",
      rotate: -720,
      scale: 0.9,
      borderRadius: 0,
      backgroundColor: "transparent",
      transformOrigin: "50% 50%",
    });
    gsap.set(smileyFaceRef.current, { autoAlpha: 1 });
    gsap.set(".letter", { opacity: 0, y: 40 });

    const toTarget = () => {
      const s = smileyRef.current!;
      const t = dotTargetRef.current!;
      const sr = s.getBoundingClientRect();
      const tr = t.getBoundingClientRect();
      return {
        dx: tr.left + tr.width / 2 - (sr.left + sr.width / 2),
        dy: tr.top + tr.height / 2 - (sr.top + sr.height / 2),
        scale: tr.width / sr.width,
      };
    };

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          onComplete: () => {
            setShow(false);
            setLoaded(true);
          },
        });
      },
    });

    // Roll in smiley
    tl.to(smileyRef.current, {
      x: 0,
      rotate: 0,
      scale: 1,
      duration: 1.6,
      ease: "back.out(1.7)",
    })

      // Reveal letters while smiley rolls
      .to(
        ".letter",
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "back.out(1.4)" },
        "-=1.0"
      )

      // Instantly morph smiley into dot when near "eson"
      .addLabel("morph")
      .to(smileyFaceRef.current, { autoAlpha: 0, duration: 0.2, ease: "power2.out" }, "morph")
      .to(
        smileyRef.current,
        {
          x: () => toTarget().dx,
          y: () => toTarget().dy,
          scale: () => toTarget().scale,
          borderRadius: "9999px",
          backgroundColor: "#F39C12",
          duration: 0.6,
          ease: "power3.inOut",
        },
        "morph"
      )

      // Then lift whole word up
      .addLabel("lift", ">")
      .to(
        groupRef.current,
        {
          y: "-80vh",
          scale: 0.6,
          x: () => {
            const groupRect = groupRef.current!.getBoundingClientRect();
            const loaderRect = loaderRef.current!.getBoundingClientRect();
            return loaderRect.width / 2 - (groupRect.left + groupRect.width / 2);
          },
          duration: 1.5,
          ease: "power4.inOut",
        },
        "lift"
      );
  }, [setLoaded]);

  if (!show) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 flex items-center justify-center bg-black text-white z-[9999]"
    >
      <div ref={groupRef} className="flex flex-row items-center gap-4">
        <div className="flex items-baseline gap-2 text-9xl font-bold overflow-hidden">
          {["e", "s", "o", "n"].map((c, i) => (
            <span key={i} className="letter inline-block">
              {c}
            </span>
          ))}
          {/* dot target for smiley morph */}
          <span
            ref={dotTargetRef}
            className="inline-block align-[0]"
            style={{ width: "0.22em", height: "0.22em", opacity: 0 }}
          />
        </div>

        {/* smiley → dot */}
        <div ref={smileyRef} className="w-32 h-32 flex items-center justify-center relative">
          <div ref={smileyFaceRef} className="absolute inset-0 flex items-center justify-center">
            <Smiley />
          </div>
        </div>
      </div>
    </div>
  );
}
