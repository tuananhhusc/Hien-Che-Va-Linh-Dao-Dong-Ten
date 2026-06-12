import type { Metadata } from "next";
import { Playfair_Display, Lora, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://hclddt.example.com"),
  title: "Hiến Chế và Linh Đạo Dòng Tên — Nghiên Cứu Chuyên Sâu",
  description:
    "Báo cáo nghiên cứu học thuật chuyên sâu về Hiến Chế và Linh Đạo Dòng Tên: Nền Tảng Thần Học, Cấu Trúc Thể Chế và Dấu Ấn Lịch Sử Tại Việt Nam. Phân tích Linh Thao, Hiến chế 10 phần, và di sản của Thánh I-nhã.",
  keywords: [
    "Dòng Tên",
    "Hiến chế Dòng Tên",
    "Linh đạo Dòng Tên",
    "Thánh I-nhã",
    "Linh Thao",
    "Lịch sử Dòng Tên Việt Nam",
    "Công giáo",
    "Societas Jesu",
  ],
  authors: [{ name: "Báo cáo Nghiên cứu Học thuật" }],
  openGraph: {
    title: "Hiến Chế và Linh Đạo Dòng Tên — Nghiên Cứu Chuyên Sâu",
    description:
      "Báo cáo nghiên cứu học thuật về nền tảng thần học, cấu trúc thể chế và dấu ấn lịch sử của Dòng Tên tại Việt Nam. Phân tích Linh Thao và Hiến chế.",
    type: "article",
    locale: "vi_VN",
    siteName: "Hiến Chế và Linh Đạo Dòng Tên",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hiến Chế và Linh Đạo Dòng Tên",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiến Chế và Linh Đạo Dòng Tên — Nghiên Cứu Chuyên Sâu",
    description:
      "Báo cáo nghiên cứu học thuật về nền tảng thần học, cấu trúc thể chế và dấu ấn lịch sử của Dòng Tên tại Việt Nam.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "headline": "Hiến Chế và Linh Đạo Dòng Tên: Nền Tảng Thần Học, Cấu Trúc Thể Chế và Dấu Ấn Lịch Sử Tại Việt Nam",
    "description": "Báo cáo nghiên cứu học thuật chuyên sâu về Hiến Chế và Linh Đạo Dòng Tên. Phân tích Linh Thao, Hiến chế 10 phần, và di sản của Thánh I-nhã tại Việt Nam.",
    "inLanguage": "vi",
    "author": {
      "@type": "Organization",
      "name": "Báo cáo Nghiên cứu Học thuật"
    },
    "genre": "Academic Research",
    "keywords": "Dòng Tên, Hiến chế Dòng Tên, Linh đạo Dòng Tên, Thánh I-nhã, Linh Thao, Lịch sử Dòng Tên Việt Nam, Công giáo, Societas Jesu",
    "about": [
      {
        "@type": "Thing",
        "name": "Dòng Tên (Societas Jesu)"
      },
      {
        "@type": "Thing",
        "name": "Thánh I-nhã (Ignatius of Loyola)"
      },
      {
        "@type": "Thing",
        "name": "Hiến Chế Dòng Tên"
      },
      {
        "@type": "Thing",
        "name": "Linh Thao (Spiritual Exercises)"
      }
    ]
  };

  return (
    <html
      lang="vi"
      className={`${playfair.variable} ${lora.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-parchment text-charcoal">
        {children}
      </body>
    </html>
  );
}
