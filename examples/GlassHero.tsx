import * as React from "react";
import LiquidGlass from "../src/LiquidGlass";

export default function GlassHero() {
  return (
    <div style={{
      minHeight: 520,
      background: "radial-gradient(1000px 600px at 80% 30%, #5B7BFF 0%, #17181C 55%, #111113 100%)",
      display: "grid",
      placeItems: "center",
      overflow: "hidden"
    }}>
      <LiquidGlass
        preset="SapphireCrystal"
        radius={28}
        enableScrollAnim
        scrollProperty="opacity"
        scrollFrom={0.85}
        scrollTo={1}
        scrollStartPct={10}
        scrollEndPct={70}
        scrollTransition="spring"
        style={{ width: 680, height: 240 }}
      >
        <div style={{ color: "white", padding: 40, textAlign: "center" }}>
          <div style={{ fontSize: 14, opacity: .7, letterSpacing: .6 }}>APPLE-ISH LIQUID</div>
          <div style={{ fontSize: 44, fontWeight: 700, marginTop: 6 }}>Premium glass for your hero</div>
          <div style={{ fontSize: 16, opacity: .85, marginTop: 12 }}>
            Vibrancy control, rim highlight and discrete anisotropy.
          </div>
        </div>
      </LiquidGlass>
    </div>
  );
}
