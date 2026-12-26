/**
 * Turns third party HTML into plain text blocks. The pages render the result as
 * ordinary React text, so nothing from an outside source is injected as markup.
 */
export type TextBlock = {
  kind: "heading" | "text" | "item";
  text: string;
};

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

export function plainText(html: string) {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (match, code: string) => {
      if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? match;
      const hex = code[1] === "x" || code[1] === "X";
      return String.fromCodePoint(parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10));
    })
    .replace(/[^\S\n]+/g, " ")
    .trim();
}

export function htmlToBlocks(html: string): TextBlock[] {
  const blocks: TextBlock[] = [];

  for (const [, tag, inner] of html.matchAll(/<(h\d|p|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const text = plainText(inner);
    if (!text) continue;

    const name = tag.toLowerCase();
    const kind = name === "p" ? "text" : name === "li" ? "item" : "heading";
    blocks.push({ kind, text });
  }

  return blocks;
}
