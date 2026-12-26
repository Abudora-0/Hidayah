import { describe, expect, it } from "vitest";

import { htmlToBlocks, plainText } from "../html-text";

describe("plainText", () => {
  it("drops tags and decodes entities", () => {
    expect(plainText("<em>Sabr</em>&nbsp;&amp; <a href='x'>shukr</a>&#33;")).toBe(
      "Sabr & shukr!",
    );
  });
});

describe("htmlToBlocks", () => {
  it("keeps headings, paragraphs and list items in order", () => {
    const html = "<h2>Name</h2>\n<p>Called so.</p><ol><li>First</li></ol><p> </p>";
    expect(htmlToBlocks(html)).toEqual([
      { kind: "heading", text: "Name" },
      { kind: "text", text: "Called so." },
      { kind: "item", text: "First" },
    ]);
  });

  it("never passes markup through", () => {
    const [block] = htmlToBlocks('<p><img src=x onerror="alert(1)">safe</p>');
    expect(block.text).toBe("safe");
  });
});
