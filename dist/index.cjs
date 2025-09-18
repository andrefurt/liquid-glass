"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AppleLiquid: () => AppleLiquid,
  LiquidGlass: () => LiquidGlass,
  PRESETS: () => PRESETS,
  cssFromProps: () => cssFromProps
});
module.exports = __toCommonJS(index_exports);

// src/LiquidGlass.tsx
var React = __toESM(require("react"), 1);
var import_framer_motion = require("framer-motion");
var import_framer = require("framer");

// src/presets.ts
var AppleLiquid = {
  opacity: 0.88,
  backdropBlur: 32,
  backdropSaturation: 140,
  backdropContrast: 108,
  tintColor: "#FFFFFF",
  tintOpacity: 10,
  edgeTintColor: "#FFFFFF",
  edgeTintGain: 18,
  edgeWidth: 2,
  radius: 16,
  borderWidth: 1,
  borderColor: "rgba(255,255,255,.22)",
  innerHighlight: 1,
  innerHighlightOpacity: 35,
  thickness: 50,
  absorbanceColor: "#000000",
  absorbanceAmount: 8,
  grain: 3,
  lightDirection: -45,
  lightElevation: 35,
  lightIntensity: 70,
  specularStrength: 55,
  gloss: 70,
  envAmount: 12,
  anisotropy: 15,
  refraction: 75,
  ior: 1.5,
  dispersion: 28,
  parallaxStrength: 35,
  frost: 8,
  frostGrain: 10,
  distortionAmount: 8,
  distortionScale: 220,
  distortionSpeed: 0.16,
  viscosity: 0.75,
  ripple: true,
  magneticHighlight: 25,
  idleOscillation: true,
  qualityPreset: "Balanced",
  legibilityGuard: true,
  targetContrast: "4.5",
  reduceMotion: "auto",
  highContrastMode: "auto",
  enableScrollAnim: false,
  scrollProperty: "none",
  scrollStartPct: 10,
  scrollEndPct: 90,
  scrollTransition: "tween",
  scrollDurationMs: 320,
  scrollClamp: true,
  scrollOnce: false
};
var Minimal = {
  backdropBlur: 20,
  backdropSaturation: 120,
  backdropContrast: 104,
  tintOpacity: 6,
  edgeWidth: 1,
  edgeTintGain: 10,
  lightIntensity: 55,
  gloss: 60,
  envAmount: 8,
  magneticHighlight: 0,
  ripple: false,
  grain: 2
};
var HighGloss = {
  backdropBlur: 40,
  backdropSaturation: 160,
  backdropContrast: 110,
  tintOpacity: 12,
  edgeWidth: 3,
  edgeTintGain: 22,
  lightIntensity: 80,
  gloss: 80,
  envAmount: 18,
  anisotropy: 20,
  magneticHighlight: 35
};
var Mobile = {
  backdropBlur: 18,
  backdropSaturation: 130,
  backdropContrast: 106,
  tintOpacity: 10,
  grain: 2,
  magneticHighlight: 12,
  ripple: true,
  qualityPreset: "Mobile"
};
var FrostedAcrylic = {
  backdropBlur: 24,
  frost: 28,
  frostGrain: 14,
  tintOpacity: 14,
  lightIntensity: 50,
  gloss: 45,
  envAmount: 8,
  edgeTintGain: 12
};
var SapphireCrystal = {
  backdropBlur: 16,
  tintColor: "#E8F3FF",
  tintOpacity: 6,
  ior: 1.76,
  dispersion: 35,
  edgeTintGain: 20,
  lightIntensity: 70,
  gloss: 90,
  frost: 2,
  envAmount: 16
};
var SmokedGorillaGlass = {
  tintColor: "#000000",
  tintOpacity: 18,
  backdropBlur: 28,
  backdropSaturation: 120,
  backdropContrast: 110,
  lightIntensity: 65,
  gloss: 70,
  edgeTintGain: 12,
  anisotropy: 10
};
var IceLens = {
  tintColor: "#DDEEFF",
  tintOpacity: 10,
  backdropBlur: 28,
  frost: 40,
  frostGrain: 12,
  dispersion: 18,
  lightIntensity: 75,
  gloss: 65,
  grain: 4
};
var SeaGlass = {
  tintColor: "#C8F1E0",
  tintOpacity: 12,
  backdropBlur: 24,
  frost: 35,
  frostGrain: 12,
  edgeTintGain: 14,
  lightIntensity: 55,
  gloss: 55,
  grain: 12
};
var OpalescentResin = {
  tintColor: "#FFFFFF",
  tintOpacity: 8,
  backdropBlur: 30,
  backdropSaturation: 150,
  dispersion: 42,
  envAmount: 16,
  anisotropy: 25,
  lightIntensity: 70,
  gloss: 75
};
var ARCoatedGlass = {
  tintColor: "#B199FF",
  tintOpacity: 6,
  specularStrength: 35,
  gloss: 65,
  envAmount: 8,
  backdropContrast: 105,
  edgeTintGain: 10
};
var PolarizedWindshield = {
  tintColor: "#86B6FF",
  tintOpacity: 12,
  backdropSaturation: 110,
  backdropContrast: 108,
  anisotropy: 45,
  envAmount: 18,
  gloss: 70,
  dispersion: 10
};
var PRESETS = {
  Apple: AppleLiquid,
  Minimal,
  HighGloss,
  Mobile,
  FrostedAcrylic,
  SapphireCrystal,
  SmokedGorillaGlass,
  IceLens,
  SeaGlass,
  OpalescentResin,
  ARCoatedGlass,
  PolarizedWindshield
};

// src/utils.ts
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
function px(value) {
  return `${value}px`;
}
function safeTintOpacity(opacity, legibilityGuard) {
  if (!legibilityGuard) return opacity;
  return Math.max(opacity, 8);
}
function toUnit(percent) {
  return percent / 100;
}

// src/noise.ts
var NOISE_DATA_URI = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcz4KICAgIDxmaWx0ZXIgaWQ9Im5vaXNlIj4KICAgICAgPGZlVHVyYnVsZW5jZSBiYXNlRnJlcXVlbmN5PSIwLjkiIG51bU9jdGF2ZXM9IjQiIHJlc3VsdD0ibm9pc2UiLz4KICAgICAgPGZlQ29sb3JNYXRyaXggaW49Im5vaXNlIiB0eXBlPSJzYXR1cmF0ZSIgdmFsdWVzPSIwIi8+CiAgICA8L2ZpbHRlcj4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI25vaXNlKSIvPgo8L3N2Zz4K";

// src/export.ts
function alphaHexFloat(a01) {
  const v = clamp(Math.round(a01 * 255), 0, 255);
  return v.toString(16).padStart(2, "0");
}
function cssFromProps(p) {
  const blur = p.backdropBlur ?? 32;
  const sat = p.backdropSaturation ?? 140;
  const con = p.backdropContrast ?? 108;
  const tint = (p.tintColor ?? "#FFFFFF") + alphaHexFloat((p.tintOpacity ?? 10) / 100);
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
    `-webkit-backdrop-filter: blur(${blur}px) saturate(${sat}%) contrast(${con}%);`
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
function indent(s, n = 2) {
  const pad = " ".repeat(n);
  return s.split("\n").map((l) => pad + l).join("\n");
}

// src/LiquidGlass.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function LiquidGlass(props) {
  const presetName = props.preset ?? "Apple";
  const base = { ...AppleLiquid, ...PRESETS[presetName] || {} };
  const p = { ...base, ...props };
  const ref = React.useRef(null);
  const supportsBackdrop = React.useMemo(() => {
    try {
      return typeof CSS !== "undefined" && CSS.supports && (CSS.supports("backdrop-filter: blur(1px)") || CSS.supports("-webkit-backdrop-filter: blur(1px)"));
    } catch {
      return true;
    }
  }, []);
  const prefersReduced = React.useMemo(() => {
    if (p.reduceMotion === "on") return true;
    if (p.reduceMotion === "off") return false;
    return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, [p.reduceMotion]);
  const mx = (0, import_framer_motion.useMotionValue)(0.5);
  const my = (0, import_framer_motion.useMotionValue)(0.5);
  const followGain = clamp(p.magneticHighlight / 100, 0, 1);
  const springX = (0, import_framer_motion.useSpring)(mx, { stiffness: p.springStiffness, damping: p.springDamping });
  const springY = (0, import_framer_motion.useSpring)(my, { stiffness: p.springStiffness, damping: p.springDamping });
  React.useEffect(() => {
    if (prefersReduced || !p.idleOscillation) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (t) => {
      const dt = (t - t0) / 1e3;
      const ax = 0.03 * Math.sin(dt * 0.6);
      const ay = 0.03 * Math.cos(dt * 0.5);
      mx.set(clamp(0.5 + ax * (1 - followGain), 0, 1));
      my.set(clamp(0.5 + ay * (1 - followGain), 0, 1));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced, p.idleOscillation, followGain, mx, my]);
  const onPointerMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mx.set(clamp(x * (1 - followGain) + 0.5 * followGain, 0, 1));
    my.set(clamp(y * (1 - followGain) + 0.5 * followGain, 0, 1));
  };
  const { scrollYProgress } = (0, import_framer_motion.useScroll)({ target: ref, offset: ["start end", "end start"] });
  const start = toUnit(p.scrollStartPct);
  const end = toUnit(p.scrollEndPct);
  const progress = (0, import_framer_motion.useTransform)(scrollYProgress, [start, end], [0, 1], { clamp: p.scrollClamp });
  const maybeSpring = (mv) => p.enableScrollAnim && p.scrollTransition === "spring" ? (0, import_framer_motion.useSpring)(mv, { stiffness: p.scrollStiffness, damping: p.scrollDamping }) : mv;
  const animStyle = {};
  if (p.enableScrollAnim && p.scrollProperty !== "none") {
    const from = p.scrollFrom ?? (p.scrollProperty === "opacity" ? 0.85 : p.scrollProperty === "scale" ? 0.96 : 24);
    const to = p.scrollTo ?? (p.scrollProperty === "opacity" ? 1 : p.scrollProperty === "scale" ? 1 : 0);
    if (p.scrollProperty === "opacity") animStyle.opacity = maybeSpring((0, import_framer_motion.useTransform)(progress, [0, 1], [from, to]));
    else if (p.scrollProperty === "scale") animStyle.scale = maybeSpring((0, import_framer_motion.useTransform)(progress, [0, 1], [from, to]));
    else if (p.scrollProperty === "y") animStyle.y = maybeSpring((0, import_framer_motion.useTransform)(progress, [0, 1], [from, to]));
  }
  const tintOpacity = safeTintOpacity(p.tintOpacity + (supportsBackdrop ? 0 : 6), p.legibilityGuard);
  const edgeAlpha = p.edgeTintGain / 100;
  const innerHiAlpha = p.innerHighlightOpacity / 100;
  const frostAlpha = p.frost / 100 * 0.25;
  const grainAlpha = p.grain / 100 * 0.35;
  const anisok = 1 + p.anisotropy / 100 * 0.75;
  const baseRadX = 180 + p.thickness;
  const baseRadY = 140 + p.thickness;
  const ellX = baseRadX * anisok;
  const ellY = baseRadY / anisok;
  const specK = p.lightIntensity / 100 * (p.specularStrength / 100);
  const [ripple, setRipple] = React.useState(null);
  const onPointerDown = (e) => {
    if (!p.ripple || prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, t: Date.now() });
  };
  const shadow = `0 8px 24px rgba(0,0,0,0.2)`;
  const materialBackground = `linear-gradient(180deg, ${p.tintColor}${alphaHex(tintOpacity / 100)} 0%, ${p.tintColor}${alphaHex(tintOpacity / 100)} 100%)`;
  const backdropStr = `blur(${p.backdropBlur}px) saturate(${p.backdropSaturation}%) contrast(${p.backdropContrast}%)`;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    import_framer_motion.motion.div,
    {
      ref,
      onPointerMove,
      onPointerDown,
      style: { ...animStyle, ...props.style || {} },
      initial: false,
      className: "liquid-glass",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            style: {
              position: "absolute",
              inset: 0,
              borderRadius: px(p.radius),
              overflow: "hidden",
              opacity: p.opacity,
              boxShadow: shadow,
              border: p.borderWidth ? `${p.borderWidth}px solid ${p.borderColor}` : void 0,
              background: materialBackground,
              backdropFilter: supportsBackdrop ? backdropStr : void 0,
              WebkitBackdropFilter: supportsBackdrop ? backdropStr : void 0
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": true,
            style: {
              position: "absolute",
              inset: 0,
              borderRadius: px(p.radius),
              pointerEvents: "none",
              mixBlendMode: "screen",
              background: `radial-gradient(100% 100% at 50% 50%, ${p.edgeTintColor}${alphaHex(edgeAlpha * 0.35)} 0%, transparent 70%)`,
              boxShadow: p.edgeWidth > 0 ? `inset 0 0 0 ${px(p.edgeWidth)} ${p.edgeTintColor}${alphaHex(edgeAlpha)}` : void 0
            }
          }
        ),
        p.innerHighlight > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": true,
            style: {
              position: "absolute",
              inset: 0,
              borderRadius: px(p.radius),
              pointerEvents: "none",
              boxShadow: `inset 0 ${px(p.innerHighlight)} ${px(Math.max(1, p.innerHighlight * 6))} ${p.edgeTintColor}${alphaHex(innerHiAlpha)}`
            }
          }
        ),
        p.frost > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": true,
            style: {
              position: "absolute",
              inset: 0,
              borderRadius: px(p.radius),
              background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.00))",
              opacity: frostAlpha,
              mixBlendMode: "overlay",
              pointerEvents: "none"
            }
          }
        ),
        p.grain > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": true,
            style: {
              position: "absolute",
              inset: 0,
              borderRadius: px(p.radius),
              backgroundImage: `url("${NOISE_DATA_URI}")`,
              backgroundSize: "128px 128px",
              opacity: grainAlpha,
              pointerEvents: "none"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            "aria-hidden": true,
            style: {
              position: "absolute",
              inset: 0,
              borderRadius: px(p.radius),
              pointerEvents: "none",
              background: `radial-gradient(
            ${px(ellX)} ${px(ellY)} at ${springX.get() * 100}% ${springY.get() * 100}%,
            rgba(255,255,255,${0.42 * specK}) 0%,
            rgba(255,255,255,${0.16 * specK}) 24%,
            transparent 70%
          )`,
              mixBlendMode: "screen",
              filter: `brightness(${1 + p.envAmount / 400})`
            }
          }
        ),
        p.ripple && ripple && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "span",
          {
            "aria-hidden": true,
            style: {
              position: "absolute",
              left: ripple.x,
              top: ripple.y,
              width: px(8),
              height: px(8),
              transform: "translate(-50%, -50%)",
              borderRadius: "999px",
              pointerEvents: "none",
              background: "radial-gradient(closest-side, rgba(255,255,255,0.35), transparent)",
              animation: "lg-ripple 600ms cubic-bezier(.2,.8,.2,1)"
            },
            onAnimationEnd: () => setRipple(null)
          },
          ripple.t
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "div",
          {
            style: {
              position: "relative",
              inset: 0,
              width: "100%",
              height: "100%",
              borderRadius: px(p.radius)
            },
            children: props.children
          }
        ),
        p.showExportButton && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            type: "button",
            onClick: async () => {
              const css = cssFromProps(p);
              try {
                await navigator.clipboard.writeText(css);
              } catch {
                console.log(css);
              }
            },
            "aria-label": "Copy Liquid Glass CSS",
            style: {
              position: "absolute",
              right: 8,
              bottom: 8,
              fontSize: 12,
              padding: "6px 8px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,.3)",
              background: "rgba(0,0,0,.4)",
              color: "white",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              cursor: "pointer",
              userSelect: "none"
            },
            children: "Copy CSS"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        .liquid-glass {
          position: relative;
          width: 180px;
          height: 180px;
          isolation: isolate;
          contain: layout paint;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          will-change: transform, opacity, filter;
        }
        @keyframes lg-ripple {
          from { transform: translate(-50%, -50%) scale(0.6); opacity: .5; }
          to   { transform: translate(-50%, -50%) scale(14); opacity: 0; }
        }
      ` })
      ]
    }
  );
}
function alphaHex(a) {
  const v = clamp(Math.round(a * 255), 0, 255);
  return v.toString(16).padStart(2, "0");
}
(0, import_framer.addPropertyControls)(LiquidGlass, {
  // Preset selector
  preset: {
    type: import_framer.ControlType.Enum,
    options: [
      "Apple",
      "Minimal",
      "HighGloss",
      "Mobile",
      "FrostedAcrylic",
      "SapphireCrystal",
      "SmokedGorillaGlass",
      "IceLens",
      "SeaGlass",
      "OpalescentResin",
      "ARCoatedGlass",
      "PolarizedWindshield"
    ],
    optionTitles: [
      "Apple (default)",
      "Minimal",
      "High Gloss",
      "Mobile",
      "Frosted Acrylic",
      "Sapphire Crystal",
      "Smoked Gorilla Glass",
      "Ice Lens",
      "Sea Glass",
      "Opalescent Resin",
      "AR-Coated Glass",
      "Polarized Windshield"
    ],
    defaultValue: "Apple"
  },
  // MATERIAL
  opacity: { type: import_framer.ControlType.Number, min: 0, max: 1, step: 0.01, defaultValue: AppleLiquid.opacity },
  backdropBlur: { type: import_framer.ControlType.Number, min: 0, max: 80, defaultValue: AppleLiquid.backdropBlur, unit: "px" },
  backdropSaturation: { type: import_framer.ControlType.Number, min: 50, max: 180, defaultValue: AppleLiquid.backdropSaturation, unit: "%" },
  backdropContrast: { type: import_framer.ControlType.Number, min: 90, max: 115, defaultValue: AppleLiquid.backdropContrast, unit: "%" },
  tintColor: { type: import_framer.ControlType.Color, defaultValue: AppleLiquid.tintColor },
  tintOpacity: { type: import_framer.ControlType.Number, min: 0, max: 30, defaultValue: AppleLiquid.tintOpacity, unit: "%" },
  edgeTintColor: { type: import_framer.ControlType.Color, defaultValue: AppleLiquid.edgeTintColor },
  edgeTintGain: { type: import_framer.ControlType.Number, min: 0, max: 50, defaultValue: AppleLiquid.edgeTintGain, unit: "%" },
  edgeWidth: { type: import_framer.ControlType.Number, min: 0, max: 6, defaultValue: AppleLiquid.edgeWidth, unit: "px" },
  radius: { type: import_framer.ControlType.Number, min: 0, max: 48, defaultValue: AppleLiquid.radius, unit: "px" },
  borderWidth: { type: import_framer.ControlType.Number, min: 0, max: 2, defaultValue: AppleLiquid.borderWidth, unit: "px" },
  borderColor: { type: import_framer.ControlType.Color, defaultValue: AppleLiquid.borderColor },
  innerHighlight: { type: import_framer.ControlType.Number, min: 0, max: 2, step: 0.1, defaultValue: AppleLiquid.innerHighlight, unit: "px" },
  innerHighlightOpacity: { type: import_framer.ControlType.Number, min: 0, max: 60, defaultValue: AppleLiquid.innerHighlightOpacity, unit: "%" },
  thickness: { type: import_framer.ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.thickness },
  grain: { type: import_framer.ControlType.Number, min: 0, max: 8, defaultValue: AppleLiquid.grain, unit: "%" },
  // LIGHTING
  lightDirection: { type: import_framer.ControlType.Number, min: -180, max: 180, defaultValue: AppleLiquid.lightDirection, unit: "\xB0" },
  lightElevation: { type: import_framer.ControlType.Number, min: 0, max: 90, defaultValue: AppleLiquid.lightElevation, unit: "\xB0" },
  lightIntensity: { type: import_framer.ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.lightIntensity, unit: "%" },
  specularStrength: { type: import_framer.ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.specularStrength, unit: "%" },
  gloss: { type: import_framer.ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.gloss },
  envAmount: { type: import_framer.ControlType.Number, min: 0, max: 40, defaultValue: AppleLiquid.envAmount, unit: "%" },
  anisotropy: { type: import_framer.ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.anisotropy, unit: "%" },
  // LIQUID MOTION
  ripple: { type: import_framer.ControlType.Boolean, defaultValue: AppleLiquid.ripple },
  magneticHighlight: { type: import_framer.ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.magneticHighlight, unit: "%" },
  idleOscillation: { type: import_framer.ControlType.Boolean, defaultValue: AppleLiquid.idleOscillation },
  // SCROLL ANIMATION
  enableScrollAnim: { type: import_framer.ControlType.Boolean, defaultValue: false },
  scrollProperty: { type: import_framer.ControlType.Enum, options: ["none", "opacity", "scale", "y"], optionTitles: ["None", "Opacity", "Scale", "Translate Y"], defaultValue: "none" },
  scrollFrom: { type: import_framer.ControlType.Number, defaultValue: 0, displayStepper: true },
  scrollTo: { type: import_framer.ControlType.Number, defaultValue: 1, displayStepper: true },
  scrollStartPct: { type: import_framer.ControlType.Number, min: 0, max: 100, defaultValue: 10, unit: "%" },
  scrollEndPct: { type: import_framer.ControlType.Number, min: 0, max: 100, defaultValue: 90, unit: "%" },
  scrollTransition: { type: import_framer.ControlType.Enum, options: ["tween", "spring"], defaultValue: "tween" },
  scrollDurationMs: { type: import_framer.ControlType.Number, min: 80, max: 2e3, defaultValue: 320, unit: "ms" },
  scrollStiffness: { type: import_framer.ControlType.Number, min: 50, max: 400, defaultValue: 180 },
  scrollDamping: { type: import_framer.ControlType.Number, min: 8, max: 40, defaultValue: 22 },
  scrollClamp: { type: import_framer.ControlType.Boolean, defaultValue: true },
  scrollOnce: { type: import_framer.ControlType.Boolean, defaultValue: false },
  // ACCESSIBILITY / PERF
  legibilityGuard: { type: import_framer.ControlType.Boolean, defaultValue: true },
  showExportButton: { type: import_framer.ControlType.Boolean, defaultValue: false, title: "Copy CSS Button" }
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AppleLiquid,
  LiquidGlass,
  PRESETS,
  cssFromProps
});
