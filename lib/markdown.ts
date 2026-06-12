import fs from "fs";
import path from "path";
import { generateSlug } from "./utils";

export interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

export { generateSlug };

/**
 * Reads markdown content from the content directory.
 */
export function getArticleContent(): string {
  const filePath = path.join(process.cwd(), "content", "bao-cao.md");
  return fs.readFileSync(filePath, "utf-8");
}

/**
 * Extracts H2 and H3 headings from markdown content for Table of Contents.
 */
export function extractHeadings(content: string): HeadingItem[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const headings: HeadingItem[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2]
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/`/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .trim();

    // Skip footnotes section heading
    if (text === "Nguồn Trích Dẫn") continue;

    headings.push({
      id: generateSlug(text),
      text,
      level,
    });
  }

  return headings;
}

/**
 * Calculates estimated reading time for Vietnamese text.
 * Vietnamese reading speed is approximately 200 words per minute.
 */
export function calculateReadingTime(content: string): number {
  const plainText = content
    .replace(/#{1,6}\s/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/!\[.*\]\(.*\)/g, "")
    .replace(/`{1,3}[^`]*`{1,3}/g, "")
    .replace(/\|.*\|/g, "")
    .replace(/---+/g, "")
    .replace(/\[\^[^\]]+\]/g, "")
    .trim();

  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  const readingTime = Math.ceil(wordCount / 200);

  return Math.max(readingTime, 1);
}
