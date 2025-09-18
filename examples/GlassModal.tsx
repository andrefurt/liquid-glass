import * as React from "react";
import LiquidGlass from "../src/LiquidGlass";

export default function GlassModal() {
  const [open, setOpen] = React.useState(true);
  return (
    <div style={{
      minHeight: 420,
      background: "linear-gradient(180deg, #0E0F12, #0A0B0D)",
      position: "relative",
      overflow: "hidden"
    }}>
      <button
        onClick={() => setOpen(true)}
        style={{ position: "absolute", top: 20, left: 20, padding: "8px 12px", borderRadius: 8 }}
      >Open modal</button>

      {open && (
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(0,0,0,.45)"
        }} onClick={() => setOpen(false)} />
      )}

      {open && (
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
          <LiquidGlass preset="Mobile" radius={18} style={{ width: 420, height: 260 }}>
            <div style={{ padding: 24, color: "white" }}>
              <div style={{ fontSize: 20, fontWeight: 600 }}>Modal</div>
              <p style={{ marginTop: 8, opacity: .9 }}>
                Mobile-friendly preset with lower blur and soft shadow.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                <button style={{ padding: "10px 12px", borderRadius: 10 }}>Cancel</button>
                <button style={{ padding: "10px 12px", borderRadius: 10, background: "white" }}>Continue</button>
              </div>
            </div>
          </LiquidGlass>
        </div>
      )}
    </div>
  );
}
