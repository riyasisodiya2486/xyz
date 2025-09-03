"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { createNoise3D } from "simplex-noise";

export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors,
  waveWidth,
  backgroundFill,
  blur = 10,
  speed = "fast",
  waveOpacity = 0.5,
  ...props
}: {
  children?: any;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
  [key: string]: any;
}) => {
  const noise = createNoise3D();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const w = useRef(0);
  const h = useRef(0);
  const nt = useRef(0);
  const ctx = useRef<CanvasRenderingContext2D | null>(null);
  const animationId = useRef<number>();

  const getSpeed = () => (speed === "fast" ? 0.002 : 0.001);

  const waveColors =
     colors ?? ["#22c55e", "#facc15", "#f97316"]; 

  const init = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    ctx.current = canvas.getContext("2d");
    if (!ctx.current) return;

    // instead of full window, use parent container size
    const rect = canvas.parentElement?.getBoundingClientRect();
    w.current = canvas.width = rect?.width || window.innerWidth;
    h.current = canvas.height = rect?.height || 500;

    ctx.current.filter = `blur(${blur}px)`;

    window.onresize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      w.current = canvas.width = rect?.width || window.innerWidth;
      h.current = canvas.height = rect?.height || 500;
      ctx.current!.filter = `blur(${blur}px)`;
    };

    render();
  };

  const drawWave = (n: number) => {
    nt.current += getSpeed();
    for (let i = 0; i < n; i++) {
      ctx.current!.beginPath();
      ctx.current!.lineWidth = waveWidth || 50;
      ctx.current!.strokeStyle = waveColors[i % waveColors.length];
      for (let x = 0; x < w.current; x += 5) {
        let y = noise(x / 800, 0.3 * i, nt.current) * 100;
        ctx.current!.lineTo(x, y + h.current * 0.5);
      }
      ctx.current!.stroke();
      ctx.current!.closePath();
    }
  };

  const render = () => {
    if (!ctx.current) return;
    ctx.current.globalAlpha = waveOpacity;
    ctx.current.fillStyle = backgroundFill || "black";
    ctx.current.fillRect(0, 0, w.current, h.current);
    drawWave(5);
    animationId.current = requestAnimationFrame(render);
  };

  useEffect(() => {
    init();
    return () => {
      if (animationId.current) cancelAnimationFrame(animationId.current);
    };
  }, []);

  const [isSafari, setIsSafari] = useState(false);
  useEffect(() => {
    setIsSafari(
      typeof window !== "undefined" &&
        navigator.userAgent.includes("Safari") &&
        !navigator.userAgent.includes("Chrome")
    );
  }, []);

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center py-40",
        containerClassName
      )}
    >
      <canvas
        className="absolute inset-0 z-0 w-full h-full"
        ref={canvasRef}
        style={isSafari ? { filter: `blur(${blur}px)` } : {}}
      />
      <div className={cn("relative z-10", className)} {...props}>
        {children}
      </div>
    </div>
  );
};
