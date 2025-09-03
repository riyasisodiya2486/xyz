"use client";

import React, { useEffect } from "react";
import NegativeCursor from "@/components/CustomCursor";
import LenisProvider from "@/components/LenisProvider"; 
import Navbar from "@/components/Navbar";
import { initBarba } from "@/utils/barba";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initBarba();
  }, []);

  return (
    <LenisProvider>
      <NegativeCursor />

      {/* Persistent Navbar */}
      <Navbar />

      {/* Barba wrapper only for page content */}
      <div data-barba="wrapper">
        <div data-barba="container">{children}</div>
      </div>
    </LenisProvider>
  );
}
