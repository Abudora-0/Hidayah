import type { ReactElement } from "react";

export const BRAND_BACKGROUND = "#06231c";
export const BRAND_GOLD = "#d4af37";
export const BRAND_GOLD_SOFT = "#e9d08a";

/**
 * The girih star, solid rather than outlined so it stays legible on a home
 * screen. Built from plain elements because Satori does not handle arbitrary
 * SVG. It matches src/app/icon.svg, and at 56 percent of the frame it stays
 * inside the safe area a maskable icon needs.
 */
export function BrandIcon({
  size,
  rounded = false,
}: {
  size: number;
  rounded?: boolean;
}): ReactElement {
  const square = Math.round(size * 0.42);
  const hole = Math.round(size * 0.22);
  const dot = Math.round(size * 0.1);

  const layer = (width: number, style: React.CSSProperties) => (
    <div
      style={{ position: "absolute", width, height: width, ...style }}
    />
  );

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        background: BRAND_BACKGROUND,
        borderRadius: rounded ? size * 0.22 : 0,
      }}
    >
      {layer(square, { background: BRAND_GOLD })}
      {layer(square, { background: BRAND_GOLD, transform: "rotate(45deg)" })}
      {layer(hole, { background: BRAND_BACKGROUND, borderRadius: hole })}
      {layer(dot, { background: BRAND_GOLD_SOFT, borderRadius: dot })}
    </div>
  );
}
