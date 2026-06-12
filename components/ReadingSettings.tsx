"use client";

import { useState, useEffect } from "react";
import { Settings, Printer, Type, X, Monitor } from "lucide-react";

type Theme = "parchment" | "sepia" | "dark";
type FontSize = "sm" | "base" | "lg" | "xl";

export default function ReadingSettings() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("parchment");
  const [fontSize, setFontSize] = useState<FontSize>("base");

  // Load settings on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("hclddt-theme") as Theme;
    const savedFontSize = localStorage.getItem("hclddt-fontsize") as FontSize;
    
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
    
    if (savedFontSize) {
      setFontSize(savedFontSize);
      document.documentElement.classList.remove("text-size-sm", "text-size-base", "text-size-lg", "text-size-xl");
      document.documentElement.classList.add(`text-size-${savedFontSize}`);
    }
  }, []);

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem("hclddt-theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const handleFontSizeChange = (newSize: FontSize) => {
    setFontSize(newSize);
    localStorage.setItem("hclddt-fontsize", newSize);
    document.documentElement.classList.remove("text-size-sm", "text-size-base", "text-size-lg", "text-size-xl");
    document.documentElement.classList.add(`text-size-${newSize}`);
  };

  const handlePrint = () => {
    window.print();
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="reading-settings fixed bottom-4 right-4 lg:bottom-8 lg:right-8 z-50 w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-burgundy text-white shadow-xl shadow-burgundy/25 flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
        aria-label="Cài đặt đọc"
      >
        <Settings size={24} />
      </button>

      {/* Settings Panel Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-parchment-dark rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-fade-in-up border border-gold/20">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gold/20 bg-parchment/50">
              <h3 className="font-[family-name:var(--font-inter)] font-semibold text-charcoal">
                Tùy Chỉnh Giao Diện Đọc
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-charcoal-muted hover:text-burgundy transition-colors p-1 rounded-full hover:bg-gold/10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Theme Selection */}
              <div className="space-y-3">
                <label className="font-[family-name:var(--font-inter)] text-sm font-medium text-charcoal-muted flex items-center gap-2">
                  <Monitor size={16} /> Giao diện nền
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleThemeChange("parchment")}
                    className={`py-2 px-2 rounded-lg border-2 text-sm font-medium transition-colors flex flex-col items-center gap-1 ${
                      theme === "parchment" ? "border-burgundy text-burgundy bg-[#FAFAF5] shadow-inner" : "border-transparent bg-[#FAFAF5] text-[#1F2937] hover:border-gold/50 shadow-sm"
                    }`}
                  >
                    Cổ điển
                  </button>
                  <button
                    onClick={() => handleThemeChange("sepia")}
                    className={`py-2 px-2 rounded-lg border-2 text-sm font-medium transition-colors flex flex-col items-center gap-1 ${
                      theme === "sepia" ? "border-burgundy text-burgundy bg-[#F5EFEB] shadow-inner" : "border-transparent bg-[#F5EFEB] text-[#3D3A30] hover:border-gold/50 shadow-sm"
                    }`}
                  >
                    Dịu mắt
                  </button>
                  <button
                    onClick={() => handleThemeChange("dark")}
                    className={`py-2 px-2 rounded-lg border-2 text-sm font-medium transition-colors flex flex-col items-center gap-1 ${
                      theme === "dark" ? "border-gold text-gold bg-[#1C1917] shadow-inner" : "border-transparent bg-[#1C1917] text-[#E5E5E5] hover:border-gold/50 shadow-sm"
                    }`}
                  >
                    Tối giản
                  </button>
                </div>
              </div>

              {/* Font Size Selection */}
              <div className="space-y-3">
                <label className="font-[family-name:var(--font-inter)] text-sm font-medium text-charcoal-muted flex items-center gap-2">
                  <Type size={16} /> Cỡ chữ
                </label>
                <div className="flex items-center gap-1 bg-parchment p-1.5 rounded-lg border border-gold/20 shadow-inner">
                  <button
                    onClick={() => handleFontSizeChange("sm")}
                    className={`flex-1 py-1.5 text-sm rounded-md transition-all ${
                      fontSize === "sm" ? "bg-burgundy text-white shadow-md" : "text-charcoal hover:bg-gold/10"
                    }`}
                  >
                    A-
                  </button>
                  <button
                    onClick={() => handleFontSizeChange("base")}
                    className={`flex-1 py-1.5 text-base rounded-md transition-all ${
                      fontSize === "base" ? "bg-burgundy text-white shadow-md" : "text-charcoal hover:bg-gold/10"
                    }`}
                  >
                    A
                  </button>
                  <button
                    onClick={() => handleFontSizeChange("lg")}
                    className={`flex-1 py-1.5 text-lg rounded-md transition-all ${
                      fontSize === "lg" ? "bg-burgundy text-white shadow-md" : "text-charcoal hover:bg-gold/10"
                    }`}
                  >
                    A+
                  </button>
                  <button
                    onClick={() => handleFontSizeChange("xl")}
                    className={`flex-1 py-1.5 text-xl font-bold rounded-md transition-all ${
                      fontSize === "xl" ? "bg-burgundy text-white shadow-md" : "text-charcoal hover:bg-gold/10"
                    }`}
                  >
                    A++
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gold/20" />

              {/* Print / PDF Button */}
              <button
                onClick={handlePrint}
                className="w-full py-3 px-4 flex items-center justify-center gap-2 bg-charcoal text-parchment rounded-lg hover:bg-burgundy hover:shadow-lg transition-all font-[family-name:var(--font-inter)] font-medium shadow-md"
              >
                <Printer size={18} />
                Lưu PDF / In Bản Đẹp
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
