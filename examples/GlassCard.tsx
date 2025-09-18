import * as React from "react";
import LiquidGlass from "../src/LiquidGlass";

export default function GlassCard() {
  return (
    <div style={{
      padding: 32,
      background: "linear-gradient(135deg, #0f0f12, #101822)",
      minHeight: 360,
      display: "grid",
      placeItems: "center"
    }}>
      <LiquidGlass preset="Apple" radius={20} style={{ width: 320, height: 200 }}>
        <div style={{ padding: 20, color: "white" }}>
          <div style={{ fontSize: 14, opacity: .8 }}>Liquid Glass</div>
          <div style={{ fontSize: 24, fontWeight: 600, marginTop: 4 }}>Card Example</div>
          <p style={{ marginTop: 12, lineHeight: 1.5, opacity: .9 }}>
            Backdrop blur + vibrancy, edge rim, inner highlight and magnetic highlight.
          </p>
          <button
            style={{
              marginTop: 12,
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,.25)",
              background: "rgba(255,255,255,.08)",
              color: "white",
              backdropFilter: "blur(6px)"
            }}
          >
            Primary
          </button>
        </div>
      </LiquidGlass>
    </div>
  );
}
