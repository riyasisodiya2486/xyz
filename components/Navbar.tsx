"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import LeftArrow from "@/icons/LeftArrow";
import Link from "next/link";
import SmileIcon from "@/icons/SmileIcon";
import { useLoader } from "@/store/Loader";
import { usePathname } from "next/navigation";

const LINKS = ["Work", "About", "Services", "Blog"];

export default function Navbar() {
  const { isLoaded } = useLoader();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [firstLoad, setFirstLoad] = useState(true); // Track first page load

  const navbarRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<HTMLAnchorElement[]>([]);
  const arrowRef = useRef<HTMLSpanElement | null>(null);
  const smileRef = useRef<HTMLSpanElement | null>(null);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const mobileLinkRefs = useRef<HTMLAnchorElement[]>([]);
  const overlayTl = useRef<gsap.core.Timeline | null>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  // GSAP initial setup
  useEffect(() => {
    gsap.set(navbarRef.current, { y: -80, opacity: 0 });
    gsap.set(revealRef.current, { width: 0, opacity: 0 });
    gsap.set(linkRefs.current, { y: 15, opacity: 0 });
    gsap.set(arrowRef.current, { rotate: 0 });
    gsap.set(smileRef.current, { x: -50, rotate: -360, opacity: 0 });

    tl.current = gsap
      .timeline({ paused: true })
      .to(revealRef.current, {
        width: "auto",
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
      })
      .to(arrowRef.current, { rotate: 180, duration: 0.55, ease: "back.out(1.7)" }, 0)
      .to(
        linkRefs.current,
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.45, ease: "power3.out" },
        0.15
      );

    if (overlayRef.current) gsap.set(overlayRef.current, { x: "100%" });
    gsap.set(mobileLinkRefs.current, { y: 20, opacity: 0 });

    overlayTl.current = gsap
      .timeline({ paused: true })
      .to(overlayRef.current, { x: "0%", duration: 0.55, ease: "power3.out" }, 0)
      .to(
        mobileLinkRefs.current,
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: "power3.out" },
        0.08
      );

    return () => {
      tl.current?.kill();
      overlayTl.current?.kill();
    };
  }, []);

  // Navbar animation on first load
  useEffect(() => {
    if (firstLoad) {
      gsap.to(navbarRef.current, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
      });
      setFirstLoad(false);
    } else {
      // Always visible after first load
      gsap.set(navbarRef.current, { y: 0, opacity: 1 });
    }
  }, [isLoaded]);

  // Mobile overlay open/close
  useEffect(() => {
    if (!overlayTl.current) return;

    if (isOpen) {
      overlayTl.current.play();
      document.body.style.overflow = "hidden";
    } else {
      overlayTl.current.reverse();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const openMenu = () => {
    setIsOpen(true);
    tl.current?.play();
  };

  const closeMenu = () => {
    setIsOpen(false);
    tl.current?.reverse();
  };

  const hoverSmileIn = () => {
    gsap.to(smileRef.current, {
      x: 0,
      rotate: 0,
      opacity: 1,
      duration: 0.7,
      ease: "back.out(1.7)",
    });
  };

  const hoverSmileOut = () => {
    gsap.to(smileRef.current, {
      x: -50,
      rotate: -360,
      opacity: 0,
      duration: 0.5,
      ease: "power3.in",
    });
  };

  return (
    <div
      ref={navbarRef}
      className="fixed top-0 h-20 w-full flex px-6 items-center justify-between z-50"
    >
      {/* MOBILE LAYOUT */}
      <div className="flex w-full items-center justify-between md:hidden">
        <div className="text-2xl font-bold select-none">eson</div>

        <div className="flex items-center gap-2">
          <button className="bg-white text-black py-1.5 px-4 text-sm rounded-full shadow">
            Let’s work
          </button>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="bg-white text-black h-8 w-8 md:h-10 md:w-10 flex items-start justify-center rounded-full shadow text-xl"
          >
            …
          </button>
        </div>

        <div
          ref={overlayRef}
          className="fixed inset-0 h-screen bg-white flex flex-col p-6 md:hidden"
        >
          {/* Top bar */}
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-black">eson</div>
            <div className="flex items-center gap-2">
              <button className="text-black py-1.5 px-4 text-sm rounded-full shadow">
                Let’s work
              </button>
              <button
                aria-label="Close menu"
                onClick={() => setIsOpen(false)}
                className="text-black h-10 w-10 flex items-center justify-center rounded-full shadow text-xl"
              >
                ×
              </button>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-6 mt-16 text-4xl font-bold">
            {LINKS.map((label, i) => {
              const linkPath = `/${label.toLowerCase()}`;
              return (
                <Link
                  key={label}
                  href={linkPath}
                  onClick={() => setIsOpen(false)}
                  ref={(el) => {
                    if (el) mobileLinkRefs.current[i] = el;
                  }}
                  className="text-black hover:opacity-70"
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="mt-auto space-y-6 text-sm text-black">
            <div>
              <p className="uppercase text-xs font-bold mb-1">Say Hello</p>
              <a
                href="mailto:hello@eson."
                className="block text-lg font-medium border-b border-black w-fit"
              >
                hello@eson.
              </a>
            </div>

            <div>
              <p className="uppercase text-xs font-bold mb-1">Exceptional Talent?</p>
              <a
                href="mailto:apply@eson."
                className="block text-lg font-medium border-b border-black w-fit"
              >
                apply@eson.
              </a>
            </div>

            <div className="text-xs text-black">
              <p>© eson GmbH</p>
              <p>München, Germany / Stockholm, Sweden</p>
              <div className="flex gap-3 mt-1">
                <Link href="#">IMPRINT</Link>
                <Link href="#">PRIVACY</Link>
                <Link href="#">PRESS</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP LAYOUT */}
      <div className="hidden md:flex w-full items-center justify-between">
        <div
          className="flex items-center gap-1 relative"
          onMouseEnter={hoverSmileIn}
          onMouseLeave={hoverSmileOut}
        >
          <button className="magnetic hoverable bg-white text-black py-2 px-4 text-xl rounded-full shadow hover:bg-primary hover:text-[#F39C12] transition cursor-pointer">
            Let's work
          </button>
          <span
            ref={smileRef}
            className="h-12 w-12 rounded-full flex items-center justify-center bg-white text-black"
          >
            <SmileIcon />
          </span>
        </div>

        <div className="text-5xl font-bold logo select-none flex items-baseline gap-1">
          <h1>eson</h1>
          <span className="inline-block w-3 h-3 bg-[#F39C12] rounded-full" />
        </div>

        <div className="flex items-center gap-2 relative">
          <div
            className="hidden md:flex items-center gap-2 relative"
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
          >
            <button className="bg-white text-black py-2 px-4 text-xl rounded-full shadow cursor-pointer magnetic hoverable">
              Menu
            </button>

            <span
              ref={arrowRef}
              className="bg-white text-black py-2 flex items-center px-2 text-xl rounded-full shadow cursor-pointer"
            >
              <LeftArrow />
            </span>

            <div
              ref={revealRef}
              className="absolute right-0 top-0 h-12 flex items-center bg-white rounded-full border border-black/10 shadow-lg px-6 overflow-hidden whitespace-nowrap"
              style={{ width: 0 }}
            >
              <div className="flex gap-6">
                {LINKS.map((label, i) => {
                  const linkPath = `/${label.toLowerCase()}`;
                  return (
                    <Link
                      key={label}
                      href={linkPath}
                      ref={(el) => {
                        if (el) linkRefs.current[i] = el;
                      }}
                      onMouseEnter={() => {
                        linkRefs.current.forEach((link, j) => {
                          gsap.to(link, {
                            opacity: j === i ? 1 : 0.35,
                            duration: 0.3,
                            ease: "power2.out",
                          });
                        });
                      }}
                      onMouseLeave={() => {
                        linkRefs.current.forEach((link) => {
                          gsap.to(link, { opacity: 1, duration: 0.3, ease: "power2.out" });
                        });
                      }}
                      className="text-base font-medium cursor-pointer text-black"
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
