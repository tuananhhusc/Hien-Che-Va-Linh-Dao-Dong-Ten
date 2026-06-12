import { BookOpen, Clock, ScrollText } from "lucide-react";

interface HeroSectionProps {
  readingTime: number;
}

export default function HeroSection({ readingTime }: HeroSectionProps) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-[#111827] via-[#1a1028] to-[#2d1520] text-[#FAFAF5]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              rgba(197,160,89,0.5) 35px,
              rgba(197,160,89,0.5) 36px
            )`,
          }}
        />
      </div>

      {/* Radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-radial from-burgundy/20 via-transparent to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 md:py-28 lg:py-32 text-center">
        {/* IHS Monogram */}
        <div className="animate-fade-in-up mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-gold/40 bg-gold/5">
            <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-gold tracking-wider">
              IHS
            </span>
          </div>
        </div>

        {/* Subtitle */}
        <p className="animate-fade-in-up-delay-1 font-[family-name:var(--font-inter)] text-xs md:text-sm uppercase tracking-[0.3em] text-gold mb-6">
          Báo Cáo Nghiên Cứu Học Thuật Chuyên Sâu
        </p>

        {/* Title */}
        <h1 className="animate-fade-in-up-delay-1 font-[family-name:var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl xl:text-[3.25rem] font-bold leading-tight md:leading-snug tracking-tight mb-6">
          Hiến Chế và Linh Đạo Dòng Tên
        </h1>

        {/* Subtitle line */}
        <p className="animate-fade-in-up-delay-2 font-[family-name:var(--font-lora)] text-base md:text-lg text-[#FAFAF5]/70 italic max-w-2xl mx-auto mb-10 leading-relaxed">
          Nền Tảng Thần Học, Cấu Trúc Thể Chế và Dấu Ấn Lịch Sử Tại Việt Nam
        </p>

        {/* Ornamental Divider */}
        <div className="animate-fade-in-up-delay-2 flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-gold/60" />
          <ScrollText size={18} className="text-gold/60" />
          <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        {/* Meta Info */}
        <div className="animate-fade-in-up-delay-3 flex flex-wrap items-center justify-center gap-6 text-sm text-[#FAFAF5]/50">
          <span className="flex items-center gap-2 font-[family-name:var(--font-inter)]">
            <Clock size={14} className="text-gold/70" />
            {readingTime} phút đọc
          </span>
          <span className="w-1 h-1 rounded-full bg-gold/30" />
          <span className="flex items-center gap-2 font-[family-name:var(--font-inter)]">
            <BookOpen size={14} className="text-gold/70" />
            Nghiên cứu toàn diện
          </span>
          <span className="w-1 h-1 rounded-full bg-gold/30" />
          <span className="font-[family-name:var(--font-inter)] italic text-gold/50">
            Ad Majorem Dei Gloriam
          </span>
        </div>
      </div>

      {/* Bottom gradient transition */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-parchment to-transparent" />
    </header>
  );
}
