import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideContent } from "@/components/guide-content";
import { getGuide, getGuides } from "@/lib/guides";

export function generateStaticParams() {
  return getGuides().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.seoTitle,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { title: guide.seoTitle, description: guide.description, type: "article", publishedTime: guide.date },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-cyan-700">Hiring guide</p>
      <GuideContent markdown={guide.markdown} />
    </main>
  );
}
