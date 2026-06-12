"use client";

import { useEffect, useRef } from "react";

const events = [
  {
    year: "1615",
    title: "Khởi Đầu Sứ Mạng",
    description: "Phái đoàn Dòng Tên đầu tiên cập cảng Cửa Hàn (Đà Nẵng), đặt nền móng truyền giáo tại Việt Nam."
  },
  {
    year: "1624",
    title: "Cha Đắc Lộ Đến Đàng Trong",
    description: "Linh mục Alexandre de Rhodes (Đắc Lộ) đặt chân đến Việt Nam, hòa mình vào văn hóa bản địa."
  },
  {
    year: "1651",
    title: "Chữ Quốc Ngữ Lên Ngôi",
    description: "Xuất bản Từ điển Việt-Bồ-La và Phép giảng tám ngày tại Rôma, một cuộc cách mạng văn hóa sâu sắc."
  },
  {
    year: "1773",
    title: "Gián Đoạn Lịch Sử",
    description: "Biến cố giải tán Dòng Tên trên toàn cầu buộc các hoạt động truyền giáo tại Việt Nam phải tạm dừng."
  },
  {
    year: "1957",
    title: "Sự Trở Lại",
    description: "Dòng Tên chính thức trở lại Việt Nam theo lời mời gọi của Giáo hội, bắt đầu kỷ nguyên hội nhập tri thức."
  },
  {
    year: "1958",
    title: "Giáo Hoàng Học Viện Piô X",
    description: "Thành lập học viện thần học đỉnh cao tại Đà Lạt, nơi đào tạo nhiều nhà lãnh đạo xuất chúng cho Giáo hội."
  },
  {
    year: "1970s",
    title: "Mở Rộng Tông Đồ Truyền Thông",
    description: "Trung tâm Đắc Lộ Sài Gòn hoạt động mạnh mẽ, xuất bản tạp chí Phương Đông và đài truyền hình Đắc Lộ."
  },
  {
    year: "1977",
    title: "Chuyển Đổi Sứ Mạng",
    description: "Học viện Piô X đóng cửa, Dòng Tên chuyển mình thích ứng với hoàn cảnh mới, dấn thân vào những sứ vụ thầm lặng."
  }
];

export default function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = document.querySelectorAll(".timeline-item");
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-x-0", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-8");
        }
      });
    }, { rootMargin: "0px 0px -15% 0px" });

    elements.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative my-16 py-8" ref={timelineRef}>
      {/* Center Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent -translate-x-1/2" />

      <div className="space-y-12 relative z-10">
        {events.map((event, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div 
              key={index} 
              className={`timeline-item flex flex-col md:flex-row items-start md:items-center w-full transition-all duration-700 ease-out opacity-0 translate-y-8 ${isLeft ? "md:justify-start" : "md:justify-end"}`}
            >
              {/* Event Dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-burgundy border-2 border-parchment shadow-[0_0_0_2px_rgba(197,160,89,0.5)] -translate-x-1/2 mt-6 md:mt-0 z-20" />
              
              {/* Content Card */}
              <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"}`}>
                <div className="bg-parchment-dark/50 backdrop-blur-sm p-6 rounded-xl border border-gold/20 shadow-lg hover:shadow-xl hover:-translate-y-1 hover:border-gold/50 transition-all group">
                  <div className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-burgundy mb-2 group-hover:text-gold transition-colors">
                    {event.year}
                  </div>
                  <h4 className="font-[family-name:var(--font-inter)] text-sm font-bold text-charcoal mb-2 uppercase tracking-wide">
                    {event.title}
                  </h4>
                  <p className="font-[family-name:var(--font-lora)] text-charcoal-muted leading-relaxed text-[0.95rem]">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
