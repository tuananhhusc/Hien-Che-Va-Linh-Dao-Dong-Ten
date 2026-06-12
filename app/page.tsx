import {
  getArticleContent,
  extractHeadings,
  calculateReadingTime,
} from "@/lib/markdown";
import ProgressBar from "@/components/ProgressBar";
import HeroSection from "@/components/HeroSection";
import TableOfContents from "@/components/TableOfContents";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ReadingSettings from "@/components/ReadingSettings";

export default function Home() {
  const content = getArticleContent();
  const headings = extractHeadings(content);
  const readingTime = calculateReadingTime(content);

  return (
    <>
      <ProgressBar />

      <HeroSection readingTime={readingTime} />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="lg:flex lg:gap-12 xl:gap-16">
            {/* Sidebar — Table of Contents */}
            <TableOfContents headings={headings} />

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <MarkdownRenderer content={content} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ReadingSettings />
      <BackToTop />
    </>
  );
}
