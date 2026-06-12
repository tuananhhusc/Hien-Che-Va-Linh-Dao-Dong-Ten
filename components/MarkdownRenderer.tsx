"use client";

import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { generateSlug } from "@/lib/utils";
import type { Components } from "react-markdown";
import Timeline from "./Timeline";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  // Pre-process footnotes manually since remark-gfm v4 removed them
  let processedContent = content;

  // 1. Convert footnote definitions at the end of the file
  processedContent = processedContent.replace(
    /^\[\^(\d+)\]:\s*(.*)$/gm,
    (match, id, text) => {
      return `<div id="fn-${id}" class="footnote-def mt-4 p-4 bg-gold/5 rounded-xl border border-gold/20 text-[0.95rem]"><span class="font-bold text-burgundy">[${id}]</span> ${text} <a href="#fnref-${id}" class="footnote-backref text-burgundy font-bold ml-2 hover:underline">↩</a></div>`;
    }
  );

  // 2. Convert inline footnote references
  processedContent = processedContent.replace(
    /\[\^(\d+)\]/g,
    (match, id) => {
      return `<sup id="fnref-${id}"><a href="#fn-${id}" class="footnote-ref text-burgundy font-medium px-0.5 hover:underline">[${id}]</a></sup>`;
    }
  );

  const [popover, setPopover] = useState<{
    visible: boolean;
    content: string;
    x: number;
    y: number;
  }>({ visible: false, content: "", x: 0, y: 0 });

  useEffect(() => {
    // Add event listeners for interactive footnotes
    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      const href = target.getAttribute("href");
      if (!href || (!href.startsWith("#fn-") && !href.startsWith("#user-content-fn-"))) return;
      
      const fnId = href.replace("#", "");
      const fnElement = document.getElementById(fnId);
      if (fnElement) {
        // Clone to safely remove backref before getting text
        const clone = fnElement.cloneNode(true) as HTMLElement;
        const backrefs = clone.querySelectorAll(".footnote-backref");
        backrefs.forEach(ref => ref.remove());
        
        const text = clone.textContent?.trim() || "";
        
        const rect = target.getBoundingClientRect();
        setPopover({
          visible: true,
          content: text,
          x: rect.left + rect.width / 2, // center horizontal
          y: rect.top - 10, // slightly above
        });
      }
    };
    
    const handleMouseLeave = () => {
      setPopover(prev => ({ ...prev, visible: false }));
    };

    const refs = document.querySelectorAll(".footnote-ref");
    refs.forEach(ref => {
      ref.addEventListener("mouseenter", handleMouseEnter);
      ref.addEventListener("mouseleave", handleMouseLeave);
      ref.addEventListener("focus", handleMouseEnter);
      ref.addEventListener("blur", handleMouseLeave);
    });

    return () => {
      refs.forEach(ref => {
        ref.removeEventListener("mouseenter", handleMouseEnter);
        ref.removeEventListener("mouseleave", handleMouseLeave);
        ref.removeEventListener("focus", handleMouseEnter);
        ref.removeEventListener("blur", handleMouseLeave);
      });
    };
  }, [processedContent]); // Re-run if content changes

  const components: Components = {
    // H1 — skip since we have HeroSection
    h1: () => null,

    // H2 — main section headings
    h2: ({ children }) => {
      const text = extractTextFromChildren(children);
      const id = generateSlug(text);
      return (
        <h2 id={id}>
          {children}
        </h2>
      );
    },

    // H3 — subsection headings
    h3: ({ children }) => {
      const text = extractTextFromChildren(children);
      const id = generateSlug(text);
      return (
        <h3 id={id}>
          {children}
        </h3>
      );
    },

    // Links
    a: ({ href, children }) => {
      // Handle footnote back-references
      if (href?.startsWith("#fn") || href?.startsWith("#user-content-fn")) {
        return (
          <a href={href} className="footnote-ref">
            {children}
          </a>
        );
      }

      // Handle footnote forward-references
      if (
        href?.startsWith("#fnref") ||
        href?.startsWith("#user-content-fnref")
      ) {
        return (
          <a href={href} className="footnote-backref" title="Quay lại nội dung">
            {children}
          </a>
        );
      }

      // External links
      return (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    },

    // Tables — wrapped for horizontal scroll
    table: ({ children }) => (
      <div className="overflow-x-auto -mx-4 px-4 my-8">
        <table>{children}</table>
      </div>
    ),

    // Section for footnotes
    section: ({ children, ...props }) => {
      const className =
        (props as Record<string, string>)["className"] ||
        (props as Record<string, string>)["data-footnotes"] !== undefined
          ? "footnotes"
          : "";
      return <section className={className}>{children}</section>;
    },
  };

  // Check if content has the timeline placeholder
  const timelinePlaceholder = "[TIMELINE_PLACEHOLDER]";
  
  if (processedContent.includes(timelinePlaceholder)) {
    const parts = processedContent.split(timelinePlaceholder);
    return (
      <article className="article-prose relative">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={components}>
          {parts[0]}
        </ReactMarkdown>
        
        <Timeline />
        
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={components}>
          {parts[1]}
        </ReactMarkdown>

        {/* Floating Footnote Popover */}
        {popover.visible && (
          <div 
            className="fixed z-[999] bg-parchment-dark text-charcoal border border-gold/40 shadow-xl rounded-lg p-3 text-sm max-w-xs md:max-w-sm pointer-events-none transition-opacity duration-200"
            style={{
              left: Math.max(10, popover.x - 150), // rough centering but keep on screen
              top: popover.y,
              transform: "translateY(-100%)", // shift up
            }}
          >
            <div className="font-[family-name:var(--font-lora)] leading-relaxed text-charcoal/90">
              {popover.content}
            </div>
            {/* Arrow pointer */}
            <div 
              className="absolute w-3 h-3 bg-parchment-dark border-r border-b border-gold/40 rotate-45 -bottom-1.5"
              style={{ left: Math.min(150, popover.x - Math.max(10, popover.x - 150)) - 6 }} // dynamic arrow pos
            />
          </div>
        )}
      </article>
    );
  }

  return (
    <article className="article-prose relative">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={components}>
        {processedContent}
      </ReactMarkdown>

      {/* Floating Footnote Popover */}
      {popover.visible && (
        <div 
          className="fixed z-[999] bg-parchment-dark text-charcoal border border-gold/40 shadow-xl rounded-lg p-3 text-sm max-w-xs md:max-w-sm pointer-events-none transition-opacity duration-200 animate-fade-in-up"
          style={{
            left: Math.max(10, popover.x - 150),
            top: popover.y,
            transform: "translateY(-100%)",
          }}
        >
          <div className="font-[family-name:var(--font-lora)] leading-relaxed text-charcoal/90">
            {popover.content}
          </div>
          <div 
            className="absolute w-3 h-3 bg-parchment-dark border-r border-b border-gold/40 rotate-45 -bottom-1.5"
            style={{ left: Math.min(150, popover.x - Math.max(10, popover.x - 150)) - 6 }}
          />
        </div>
      )}
    </article>
  );
}

/**
 * Recursively extracts plain text from React children.
 */
function extractTextFromChildren(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    return children.map(extractTextFromChildren).join("");
  }
  if (children && typeof children === "object" && "props" in children) {
    return extractTextFromChildren(
      (children as React.ReactElement<{ children?: React.ReactNode }>).props
        .children
    );
  }
  return "";
}
