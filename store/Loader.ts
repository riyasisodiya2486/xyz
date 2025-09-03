"use client";
import { create } from "zustand";

type LoaderState = {
  isLoaded: boolean;
  setLoaded: (val: boolean) => void;
};

export const useLoader = create<LoaderState>((set) => ({
  isLoaded: false,
  setLoaded: (val) => set({ isLoaded: val }),
}));
