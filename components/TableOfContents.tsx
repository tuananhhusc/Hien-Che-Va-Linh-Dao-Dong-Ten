"use client";

import { useState, useEffect, useCallback } from "react";
import { List, X, ChevronRight } from "lucide-react";
import type { HeadingItem } from "@/lib/markdown";

interface TableOfContentsProps {
  headings: HeadingItem[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const [sectionProgress, setSectionProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const progressMap: Record<string, number> = {};
          let currentActiveId = "";

          headings.forEach((heading, index) => {
            const el = document.getElementById(heading.id);
            if (!el) return;
            
            const elTop = el.getBoundingClientRect().top + scrollY - 120; // 120px offset
            
            let nextElTop = document.body.scrollHeight;
            if (index < headings.length - 1) {
              const nextEl = document.getElementById(headings[index + 1].id);
              if (nextEl) {
                nextElTop = nextEl.getBoundingClientRect().top + scrollY - 120;
              }
            }
            
            let progress = 0;
            if (scrollY >= elTop) {
              if (scrollY >= nextElTop) {
                progress = 100;
              } else {
                const sectionHeight = nextElTop - elTop;
                progress = Math.min(100, Math.max(0, ((scrollY - elTop) / sectionHeight) * 100));
                currentActiveId = heading.id; // Currently scrolling within this section
              }
            }
            progressMap[heading.id] = progress;
          });
          
          setSectionProgress(progressMap);
          if (currentActiveId) {
            setActiveId(currentActiveId);
          } else if (scrollY < (document.getElementById(headings[0]?.id)?.offsetTop || 0)) {
            setActiveId("");
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial calculation after a short delay to ensure DOM is ready
    setTimeout(handleScroll, 100);
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setActiveId(id);
        setIsOpen(false);
      }
    },
    []
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <nav
        className="hidden lg:block sticky top-20 self-start w-72 shrink-0 max-h-[calc(100vh-6rem)] overflow-y-auto pr-4 toc-sidebar"
        aria-label="Mục lục"
      >
        <div className="mb-4">
          <h2 className="font-[family-name:var(--font-inter)] text-xs font-semibold uppercase tracking-widest text-charcoal-muted mb-1 flex items-center gap-2">
            <List size={14} className="text-gold" />
            Mục lục
          </h2>
          <div className="h-px bg-gradient-to-r from-gold to-transparent" />
        </div>

        <ul className="space-y-1">
          {headings.map((heading) => {
            const progress = sectionProgress[heading.id] || 0;
            const radius = 8;
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (progress / 100) * circumference;
            const isActive = activeId === heading.id;

            return (
              <li key={heading.id} className="relative group">
                <a
                  href={`#${heading.id}`}
                  onClick={(e) => handleClick(e, heading.id)}
                  className={`toc-link flex items-start py-1.5 transition-all ${
                    heading.level === 3 ? "pl-8 text-[0.8rem]" : "pl-0 text-[0.85rem]"
                  } ${isActive ? "text-burgundy font-semibold bg-gold/5 rounded-r-md" : "text-charcoal-muted hover:text-charcoal"}`}
                  style={{ borderLeft: "none" }} // override old styles
                >
                  {/* Progress Indicator */}
                  <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 mr-2 mt-0.5">
                    {heading.level === 3 ? (
                      <ChevronRight size={12} className={`transition-transform ${isActive ? "text-burgundy translate-x-1" : "text-gold/50 group-hover:text-gold"}`} />
                    ) : (
                      <svg className="w-4 h-4 -rotate-90 transform transition-all duration-300" viewBox="0 0 24 24">
                        {/* Background Track */}
                        <circle
                          className="text-gold/20"
                          strokeWidth="3"
                          stroke="currentColor"
                          fill="transparent"
                          r={radius}
                          cx="12"
                          cy="12"
                        />
                        {/* Progress Ring */}
                        <circle
                          className={`transition-all duration-300 ease-out ${isActive ? "text-burgundy" : "text-gold"}`}
                          strokeWidth="3"
                          strokeDasharray={circumference}
                          strokeDashoffset={offset}
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="transparent"
                          r={radius}
                          cx="12"
                          cy="12"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="flex-1 leading-snug">{heading.text}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed bottom-20 right-4 lg:bottom-auto lg:right-auto z-50 w-12 h-12 rounded-full bg-burgundy text-white shadow-lg shadow-burgundy/25 flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
        aria-label="Mở mục lục"
      >
        {isOpen ? <X size={20} /> : <List size={20} />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
          />
          <nav
            className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-parchment rounded-t-2xl shadow-2xl max-h-[70vh] overflow-y-auto p-6 animate-fade-in-up"
            aria-label="Mục lục"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-[family-name:var(--font-inter)] text-sm font-semibold uppercase tracking-widest text-charcoal-muted flex items-center gap-2">
                <List size={16} className="text-gold" />
                Mục lục
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-parchment-dark flex items-center justify-center text-charcoal-muted hover:text-burgundy transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            <div className="h-px bg-gradient-to-r from-gold to-transparent mb-4" />

            <ul className="space-y-1">
              {headings.map((heading) => {
                const isActive = activeId === heading.id;
                return (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      onClick={(e) => handleClick(e, heading.id)}
                      className={`flex items-start py-2 px-3 rounded-lg transition-colors ${
                        heading.level === 3 ? "ml-4 text-sm" : "text-[0.9rem]"
                      } ${isActive ? "bg-burgundy/10 text-burgundy font-semibold" : "text-charcoal hover:bg-gold/10"}`}
                    >
                      {heading.level === 3 && (
                        <ChevronRight
                          size={14}
                          className={`mt-0.5 mr-1 flex-shrink-0 ${isActive ? "text-burgundy" : "text-gold/50"}`}
                        />
                      )}
                      <span className="leading-snug">{heading.text}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </>
      )}
    </>
  );
}
