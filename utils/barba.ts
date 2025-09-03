"use client";

import barba from "@barba/core";
import gsap from "gsap";

// Initialize Barba
export function initBarba() {
  if (typeof window === "undefined") return; // Prevent SSR errors

  const overlay = document.createElement("div");
  overlay.id = "barba-overlay";
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.zIndex = "9999";
  overlay.style.pointerEvents = "none";
  overlay.style.background =
    "linear-gradient(135deg, #f97316, #34d399, #facc15, #f472b6, #60a5fa)";
  overlay.style.opacity = "0.9";
  overlay.style.display = "flex";
  overlay.style.justifyContent = "center";
  overlay.style.alignItems = "center";
  overlay.style.fontSize = "3rem";
  overlay.style.fontWeight = "bold";
  overlay.style.color = "#fff";
  overlay.style.fontFamily = "sans-serif";
  overlay.innerText = "eson";
  overlay.style.mixBlendMode = "normal";

  document.body.appendChild(overlay);

  gsap.set(overlay, { autoAlpha: 0 });

  barba.init({
    transitions: [
      {
        async leave(data) {
          await gsap.to(overlay, { autoAlpha: 1, duration: 0.8, ease: "power2.inOut" });
        },
        async enter(data) {
          await gsap.to(overlay, { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" });
        },
      },
    ],
  });
}
