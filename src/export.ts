import { LiquidGlassProps } from "./types";
import { clamp } from "./utils";

// tiny alpha → hex helper (duplicated to keep export.ts independent of component)
function alphaHexFloat(a01: number) {
  const v = clamp(Math.round(a01 * 255), 0, 255);
  return v.toString(16).padStart(2, "0");
}

export function cssFromProps(p: Partial<LiquidGlassProps>) {
  const blur = p.backdropBlur ?? 32;
  const sat = p.backdropSaturation ?? 140;
  const con = p.backdropContrast ?? 108;
  const tint = (p.tintColor ?? "#FFFFFF") + alphaHexFloat(((p.tintOpacity ?? 10) / 100));
  const radius = p.radius ?? 16;
  const borderW = p.borderWidth ?? 1;
  const borderC = p.borderColor ?? "rgba(255,255,255,.22)";
  const shadow = "0 8px 24px rgba(0,0,0,.2)";

  const bg = `linear-gradient(180deg, ${tint} 0%, ${tint} 100%)`;

  const css = [
    `border-radius: ${radius}px;`,
    borderW ? `border: ${borderW}px solid ${borderC};` : "",
    `box-shadow: ${shadow};`,
    `background: ${bg};`,
    `backdrop-filter: blur(${blur}px) saturate(${sat}%) contrast(${con}%);`,
    `-webkit-backdrop-filter: blur(${blur}px) saturate(${sat}%) contrast(${con}%);`,
  ].filter(Boolean).join("\n");

  const fallback = [
    `/* Fallback when backdrop-filter is unsupported */`,
    `background: ${bg};`,
    `/* Consider increasing tintOpacity by +6~10% for legibility in fallback */`
  ].join("\n");

  const snippet = `/* Liquid Glass (export) */
@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
${indent(css, 2)}
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
${indent(fallback, 2)}
}
`;
  return snippet;
}

function indent(s: string, n = 2) {
  const pad = " ".repeat(n);
  return s.split("\n").map(l => pad + l).join("\n");
}
