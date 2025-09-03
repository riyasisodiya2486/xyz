"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import testimonial from "@/public/testimonial1.jpg"

const blogPosts = [
  {
    title: "Redefining Digital Experiences with Eson",
    date: "September 2025",
    excerpt: "Discover how Eson blends design and technology to create immersive digital experiences that leave a lasting impression.",
    image: testimonial,
  },
  {
    title: "The Art of Cinematic Web Design",
    date: "August 2025",
    excerpt: "Learn about Eson’s approach to cinematic web design, combining animations, gradients, and storytelling to engage users.",
    image: "/blog2.jpg",
  },
  {
    title: "Innovative Use of Color in Modern Websites",
    date: "July 2025",
    excerpt: "Explore how Eson applies bold color palettes and gradient transitions to enhance visual hierarchy and user experience.",
    image: "/blog3.jpg",
  },
  {
    title: "Creating Interactive Experiences with GSAP",
    date: "June 2025",
    excerpt: "A deep dive into Eson's use of GSAP animations to bring life and interactivity to web pages.",
    image: "/blog4.jpg",
  },
];

gsap.registerPlugin(ScrollTrigger);

export default function Blog() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
        },
        delay: i * 0.2,
      });
    });
  }, []);

  return (
    <div className="relative bg-black text-white min-h-screen">

      <div className="max-w-7xl mx-auto px-6 py-24">
        <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-16 ">
          Blog
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogPosts.map((post, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              className="group relative  border-gray-400 border bg-[#0a0a0a]  rounded-2xl overflow-hidden shadow-2xl cursor-pointer transform transition-transform duration-500 hover:scale-105"
            >
              {/* Image */}
              <div className="relative h-36 w-36 mx-auto mt-6 rounded-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>


              {/* Content */}
              <div className="p-6 space-y-3 bg-gradient-to-b from-black/70 via-black/50 to-black/70 backdrop-blur-md">
                <h2 className="text-2xl font-bold ">{post.title}</h2>
                <p className="text-sm text-gray-400">{post.date}</p>
                <p className="text-gray-300 leading-relaxed">{post.excerpt}</p>
                <button className="mt-4 px-4 py-2 bg-gradient-to-r from-green-400 via-yellow-400 to-orange-500 rounded-full text-black font-semibold transition-transform duration-300 group-hover:scale-105">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />

      <style jsx>{`
        .text-gradient {
          background: linear-gradient(90deg, #f472b6, #a78bfa, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
}
