"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`back-to-top fixed bottom-36 right-4 lg:bottom-28 lg:right-8 z-50 w-12 h-12 rounded-full bg-burgundy text-[#FAFAF5] shadow-lg shadow-burgundy/25 flex items-center justify-center transition-all duration-300 hover:bg-burgundy-dark hover:scale-110 active:scale-95 group ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      aria-label="Quay lên đầu trang"
    >
      <ArrowUp
        size={20}
        className="transition-transform group-hover:-translate-y-0.5"
      />
    </button>
  );
}
