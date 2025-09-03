"use client";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import ProcessSection from "@/components/sections/ProcessSection";
import Testimonials from "@/components/sections/Testimonial";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import  Cta  from "@/components/sections/CTA";
import Footer from "@/components/Footer";
import { useLoader } from "@/store/Loader";


export default function HomePage() {
  const { isLoaded } = useLoader();

  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen">
      {!isLoaded ? <Loader /> : (
        <>
          <Navbar />
          <Hero />
        
          <Services/>
          <ProcessSection/>
          <Testimonials/>
          <Cta/>
          <Footer/>
        </>
      )}
    </main>
  );
}


