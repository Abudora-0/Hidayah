import type { Metadata } from "next";

import { GuideIndex } from "@/components/guide/GuideIndex";

export const metadata: Metadata = {
  title: "Guide",
  description:
    "Step by step guides to wudu, ghusl, the daily prayers, fasting, Zakat, Hajj and everyday duas, in English and Urdu.",
};

export default function GuidePage() {
  return <GuideIndex />;
}
