import type { NextRequest } from "next/server";

import { findHadithBook } from "@/data/hadith";
import {
  SEARCH_LANGUAGES,
  searchHadith,
  type SearchLanguage,
} from "@/lib/hadith-search";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const query = (params.get("q") ?? "").trim().slice(0, 100);
  const language = (params.get("lang") ?? "en") as SearchLanguage;
  const book = params.get("book");

  const tooShort = query.length < 2 && !/^\d+$/.test(query);
  if (
    tooShort ||
    !SEARCH_LANGUAGES.includes(language) ||
    (book && !findHadithBook(book))
  ) {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }

  try {
    const found = await searchHadith(query, language, book);
    return Response.json(found, {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return Response.json({ error: "Search unavailable" }, { status: 502 });
  }
}
