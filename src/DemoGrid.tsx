import * as React from "react";
import LiquidGlass from "./LiquidGlass";
import { PRESETS } from "./presets";

export default function DemoGrid() {
  const names = Object.keys(PRESETS) as (keyof typeof PRESETS)[];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 24, padding: 24 }}>
      {names.map((name) => (
        <div key={name} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <LiquidGlass preset={name as any} />
          <div style={{ textAlign: "center", fontSize: 12, opacity: 0.8 }}>{name}</div>
        </div>
      ))}
    </div>
  );
}
