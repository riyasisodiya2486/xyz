"use client";

import { useEffect, useRef } from "react";

export default function Smiley() {
  const leftEyeRef = useRef<SVGCircleElement>(null);
  const rightEyeRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 15;
      const y = (e.clientY / innerHeight - 0.5) * 15;

      if (leftEyeRef.current && rightEyeRef.current) {
        leftEyeRef.current.setAttribute("cx", `${140 + x}`);
        leftEyeRef.current.setAttribute("cy", `${140 + y}`);
        rightEyeRef.current.setAttribute("cx", `${260 + x}`);
        rightEyeRef.current.setAttribute("cy", `${140 + y}`);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <svg
      viewBox="0 0 400 400"
      width="150"
      height="150"
      className="smiley "
      fill="none"
      strokeWidth="28"
    >
      {/* Outer circle */}
      <circle
        cx="200"
        cy="200"
        r="170"
        stroke="#F39C12"  
        fill="none"
        strokeWidth="28"
      />

      {/* Eyes */}
      <circle ref={leftEyeRef} cx="140" cy="140" r="25" fill="#F39C12" />
      <circle ref={rightEyeRef} cx="260" cy="140" r="25" fill="#F39C12" />

      <path
        d="M120 250 A100 100 0 0 0 280 250"
        stroke="#F39C12"
        strokeWidth="28"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
