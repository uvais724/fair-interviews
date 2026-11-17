import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

export type Guide = {
  title: string;
  seoTitle: string;
  description: string;
  slug: string;
  date: string;
  markdown: string;
};

const contentDirectory = path.join(process.cwd(), "content");

function parseGuide(fileName: string): Guide {
  const source = readFileSync(path.join(contentDirectory, fileName), "utf8");
  const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing front matter in ${fileName}`);

  const fields = Object.fromEntries(
    [...match[1].matchAll(/^(\w+):\s*["']?(.*?)["']?\s*$/gm)].map((item) => [item[1], item[2]])
  );
  return {
    title: fields.title,
    seoTitle: fields.seoTitle,
    description: fields.description,
    slug: fields.slug,
    date: fields.date,
    markdown: match[2].trim(),
  };
}

export function getGuides(): Guide[] {
  return readdirSync(contentDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map(parseGuide)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function getGuide(slug: string): Guide | undefined {
  return getGuides().find((guide) => guide.slug === slug);
}
