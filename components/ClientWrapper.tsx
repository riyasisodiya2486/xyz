"use client";

import React from "react";
import NegativeCursor from "@/components/CustomCursor";
import LenisProvider from "@/components/LenisProvider"; 

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <NegativeCursor />
      {children}
    </LenisProvider>
  );
}
