import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GuideView } from "@/components/guide/GuideView";
import { findGuide, guidePassages, GUIDES, passageKey } from "@/data/guide";
import { loadPassage } from "@/lib/guide-passages";

export const revalidate = 31536000;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/guide/[slug]">): Promise<Metadata> {
  const guide = findGuide((await params).slug);
  if (!guide) return { title: "Guide not found" };

  return { title: guide.title.en, description: guide.summary.en };
}

export default async function GuideTopicPage({ params }: PageProps<"/guide/[slug]">) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();

  const loaded = await Promise.all(
    guidePassages(guide).map(
      async (passage) => [passageKey(passage), await loadPassage(passage)] as const,
    ),
  );

  const position = GUIDES.indexOf(guide);

  return (
    <GuideView
      guide={guide}
      passages={Object.fromEntries(loaded)}
      previous={GUIDES[position - 1]}
      next={GUIDES[position + 1]}
    />
  );
}
