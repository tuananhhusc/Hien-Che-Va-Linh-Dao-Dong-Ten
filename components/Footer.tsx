import { ScrollText } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#111827] text-[#FAFAF5]/70 mt-20">
      {/* Top gradient transition */}
      <div className="absolute -top-20 left-0 right-0 h-20 bg-gradient-to-b from-parchment to-[#111827]" />

      <div className="max-w-4xl mx-auto px-6 py-16 md:py-20">
        {/* Ornamental Divider */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold/40" />
          <ScrollText size={20} className="text-gold/50" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold/40" />
        </div>

        {/* AMDG Motto */}
        <div className="text-center mb-10">
          <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl italic text-gold/70 mb-2">
            Ad Majorem Dei Gloriam
          </p>
          <p className="font-[family-name:var(--font-inter)] text-xs uppercase tracking-[0.25em] text-[#FAFAF5]/30">
            Cho Vinh Danh Thiên Chúa Hơn
          </p>
        </div>

        {/* Closing Academic Note */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-[family-name:var(--font-lora)] text-sm leading-relaxed text-[#FAFAF5]/40 italic">
            Bài nghiên cứu này được biên soạn nhằm mục đích học thuật và tham
            khảo. Mọi trích dẫn đã được chú thích nguồn đầy đủ. Nội dung phản
            ánh quan điểm nghiên cứu khách quan về di sản thần học và thể chế
            của Dòng Chúa Giêsu (Societas Jesu).
          </p>
        </div>

        {/* Bottom line */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-[family-name:var(--font-inter)]">
          <p className="text-[#FAFAF5]/30">
            © {new Date().getFullYear()} · Báo cáo nghiên cứu học thuật
          </p>
          <p className="text-[#FAFAF5]/20 flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-gold/20 text-[0.6rem] text-gold/40 font-bold">
              IHS
            </span>
            Societas Jesu · Dòng Chúa Giêsu
          </p>
        </div>
      </div>
    </footer>
  );
}
