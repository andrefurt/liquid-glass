# Framer Install (Package → Add Package)

## Option A — npm registry
1) In Framer: Code → Packages → **Add Package**
2) Search: `` (version `` or newer)
3) Install.

## Option B — Tarball URL
1) Upload `dist/releases/` to a public URL (e.g., GitHub Release).
2) In Framer: Code → Packages → **Add Package** → **Install from URL**
3) Paste the direct URL to the `.tgz`.

## Bridge file (to appear in Insert → Code)
Create `LiquidGlass.tsx` in Framer (Code panel) with:

```ts
export { default } from "";
export { PRESETS, AppleLiquid, cssFromProps } from "";
```

After install + bridge, the component shows as **Insert → Code → LiquidGlass**.
