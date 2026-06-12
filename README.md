# 📖 Hiến Chế và Linh Đạo Dòng Tên — Báo Cáo Nghiên Cứu Chuyên Sâu

Đây là một dự án **Web Bài Viết Dạng Long-read (Đọc dài)** được thiết kế chuyên biệt để trình bày báo cáo nghiên cứu học thuật chuyên sâu về chủ đề: *"Hiến Chế và Linh Đạo Dòng Tên"*. 

Dự án mang phong cách giao diện học thuật, trang trọng, lấy cảm hứng từ các văn bản Công giáo và dòng tu cổ điển, tối ưu hóa cho trải nghiệm đọc dài với nhiều công cụ hỗ trợ người đọc.

---

## 🌟 Tính năng Nổi bật (Features)

*   **Giao Diện Đọc Chuyên Biệt (Reading Mode)**:
    *   **3 Chế độ nền (Themes)**: Cổ điển (Parchment), Dịu mắt (Sepia), và Tối giản (Dark Mode).
    *   **Tùy chỉnh Cỡ chữ**: 4 cấp độ cỡ chữ từ nhỏ đến cực lớn, giúp thoải mái cho mắt khi đọc dài.
    *   **Thanh Tiến Độ (Progress Bar)**: Thanh cuộn động trên đầu trang, tự động hiển thị phần trăm nội dung đã đọc.
*   **Mục Lục Tương Tác (Interactive Table of Contents)**: 
    *   Theo dõi cuộn trang (Scroll-spy), tự động đánh dấu mục đang đọc.
    *   Hỗ trợ Sidebar trên Desktop và Popover Toggle trên thiết bị Di động.
*   **Hỗ trợ Học thuật (Academic Features)**:
    *   Hỗ trợ chú thích (Footnotes) tiêu chuẩn. Nhấp vào chú thích sẽ mượt mà cuộn xuống định nghĩa ở cuối trang và ngược lại.
    *   Chế độ **Lưu PDF / In Bản Đẹp**: Lược bỏ toàn bộ UI không cần thiết, tự động định dạng màu đen trắng để dễ dàng in ấn tài liệu.
*   **Thiết kế Thẩm Mỹ (Aesthetics)**:
    *   Typography cao cấp với sự kết hợp của **Playfair Display**, **Lora**, và **Inter**.
    *   Các chi tiết đồ họa (Ornament Divider), Logo IHS, và Micro-animations tinh tế.
*   **Responsive**: Hiển thị xuất sắc trên mọi kích thước màn hình (Mobile, Tablet, Desktop).

---

## 🛠 Công Nghệ Sử Dụng (Tech Stack)

*   **Framework**: [Next.js](https://nextjs.org/) 15+ (App Router `app/`)
*   **Ngôn Ngữ**: TypeScript
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Markdown Rendering**: `react-markdown`, `remark-gfm` cùng hệ thống parser tùy chỉnh cho Regex chú thích.
*   **Icons**: `lucide-react`
*   **Fonts**: `@next/font/google`

---

## 🚀 Hướng dẫn Cài đặt và Chạy dự án (Getting Started)

### Yêu cầu hệ thống
*   Node.js (phiên bản 18.x trở lên)
*   npm, yarn, pnpm hoặc bun.

### 1. Cài đặt các Dependencies
Clone dự án về máy, sau đó mở terminal tại thư mục gốc của dự án (`hclddt-app`) và chạy:

```bash
npm install
# hoặc
yarn install
# hoặc
pnpm install
```

### 2. Chạy máy chủ phát triển (Development Server)

Khởi động dự án trên môi trường local:

```bash
npm run dev
# hoặc
yarn dev
# hoặc
pnpm dev
```

Sau đó, hãy mở [http://localhost:3000](http://localhost:3000) trên trình duyệt của bạn để xem trang web.

### 3. Build cho Môi trường Sản phẩm (Production)

Để build và chạy phiên bản đã được tối ưu hóa:

```bash
npm run build
npm start
```

---

## 📂 Cấu Trúc Thư Mục Chính

```text
hclddt-app/
├── app/
│   ├── globals.css         # Chứa toàn bộ cấu hình màu sắc, theme (CSS Variables) và Typography
│   ├── layout.tsx          # Wrapper HTML gốc của dự án
│   └── page.tsx            # Trang chính (Main entry point)
├── components/
│   ├── BackToTop.tsx       # Nút cuộn lên đầu trang
│   ├── Footer.tsx          # Chân trang với thông tin bản quyền và lời kết
│   ├── HeroSection.tsx     # Phần tiêu đề chính, header ấn tượng
│   ├── MarkdownRenderer.tsx# Component lõi render HTML từ Markdown file
│   ├── ProgressBar.tsx     # Thanh hiển thị phần trăm đã đọc
│   ├── ReadingSettings.tsx # Modal chứa các cài đặt đổi Theme và Cỡ chữ
│   └── TableOfContents.tsx # Component Mục lục thông minh
├── content/
│   └── bao-cao.md          # FILE NỘI DUNG CHÍNH - Chứa bài viết học thuật định dạng Markdown
├── lib/
│   └── markdown.ts         # Tiện ích đọc file Markdown, phân tách mục lục và parser chú thích
└── tailwind.config.ts      # (Nếu có) Cấu hình hệ thống màu của Tailwind
```

---

## 📝 Hướng dẫn Cập nhật Nội dung

Nội dung của toàn bộ bài viết được cung cấp thông qua file Markdown. Để chỉnh sửa nội dung bài viết:
1. Mở file `content/bao-cao.md`.
2. Định dạng nội dung bằng chuẩn **Markdown** (Hỗ trợ heading `#`, danh sách, in nghiêng, in đậm, bảng biểu).
3. **Sử dụng Footnote**: 
   - Trong văn bản: `nội dung cần chú thích[^1]`
   - Ở cuối bài: `[^1]: Lời giải thích cho chú thích số 1.`

---

## 👤 Tác Giả & Giấy Phép

*   **Dự án Thiết kế / Phát triển**: AI Assistant (Antigravity) kết hợp cùng Người dùng.
*   **Mục đích**: Học thuật và Trình diễn (Demonstration).
*   **Motto**: *Ad Majorem Dei Gloriam* (Cho Vinh Danh Thiên Chúa Hơn).
