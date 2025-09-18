import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { addPropertyControls, ControlType } from "framer";
import { AppleLiquid, PRESETS } from "./presets";
import { LiquidGlassProps } from "./types";
import { clamp, px, safeTintOpacity, toUnit } from "./utils";
import { NOISE_DATA_URI } from "./noise";
import { cssFromProps } from "./export";

type CompProps = Partial<LiquidGlassProps> & {
  children?: React.ReactNode;
  style?: React.CSSProperties;
};

export default function LiquidGlass(props: CompProps) {
  // Resolve preset base → user overrides
  const presetName = (props.preset ?? "Apple") as keyof typeof PRESETS;
  const base = { ...AppleLiquid, ...(PRESETS[presetName] || {}) };
  const p = { ...base, ...props } as Required<LiquidGlassProps>;

  const ref = React.useRef<HTMLDivElement>(null);

  // Feature detect for backdrop-filter
  const supportsBackdrop = React.useMemo(() => {
    try {
      // @ts-ignore
      return typeof CSS !== "undefined" && CSS.supports && (CSS.supports("backdrop-filter: blur(1px)") || CSS.supports("-webkit-backdrop-filter: blur(1px)"));
    } catch { return true; }
  }, []);

  // Reduced motion
  const prefersReduced = React.useMemo(() => {
    if (p.reduceMotion === "on") return true;
    if (p.reduceMotion === "off") return false;
    return typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, [p.reduceMotion]);

  // Magnetic hotspot
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const followGain = clamp(p.magneticHighlight / 100, 0, 1);
  const springX = useSpring(mx, { stiffness: p.springStiffness, damping: p.springDamping });
  const springY = useSpring(my, { stiffness: p.springStiffness, damping: p.springDamping });

  React.useEffect(() => {
    if (prefersReduced || !p.idleOscillation) return;
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      const dt = (t - t0) / 1000;
      const ax = 0.03 * Math.sin(dt * 0.6);
      const ay = 0.03 * Math.cos(dt * 0.5);
      mx.set(clamp(0.5 + ax * (1 - followGain), 0, 1));
      my.set(clamp(0.5 + ay * (1 - followGain), 0, 1));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced, p.idleOscillation, followGain, mx, my]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mx.set(clamp(x * (1 - followGain) + 0.5 * followGain, 0, 1));
    my.set(clamp(y * (1 - followGain) + 0.5 * followGain, 0, 1));
  };

  // Scroll animation
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const start = toUnit(p.scrollStartPct);
  const end = toUnit(p.scrollEndPct);
  const progress = useTransform(scrollYProgress, [start, end], [0, 1], { clamp: p.scrollClamp });
  const maybeSpring = <T,>(mv: any) =>
    p.enableScrollAnim && p.scrollTransition === "spring"
      ? useSpring(mv, { stiffness: p.scrollStiffness, damping: p.scrollDamping })
      : mv;

  const animStyle: React.CSSProperties = {};
  if (p.enableScrollAnim && p.scrollProperty !== "none") {
    const from = p.scrollFrom ?? (p.scrollProperty === "opacity" ? 0.85 : p.scrollProperty === "scale" ? 0.96 : 24);
    const to = p.scrollTo ?? (p.scrollProperty === "opacity" ? 1 : p.scrollProperty === "scale" ? 1 : 0);
    if (p.scrollProperty === "opacity") (animStyle as any).opacity = maybeSpring(useTransform(progress, [0, 1], [from, to]));
    else if (p.scrollProperty === "scale") (animStyle as any).scale = maybeSpring(useTransform(progress, [0, 1], [from, to]));
    else if (p.scrollProperty === "y") (animStyle as any).y = maybeSpring(useTransform(progress, [0, 1], [from, to]));
  }

  // Derived values
  const tintOpacity = safeTintOpacity(p.tintOpacity + (supportsBackdrop ? 0 : 6), p.legibilityGuard); // +6% in fallback
  const edgeAlpha = p.edgeTintGain / 100;
  const innerHiAlpha = p.innerHighlightOpacity / 100;
  const frostAlpha = (p.frost / 100) * 0.25;
  const grainAlpha = (p.grain / 100) * 0.35;

  // Anisotropic specular ellipse
  const anisok = 1 + (p.anisotropy / 100) * 0.75;
  const baseRadX = 180 + p.thickness;
  const baseRadY = 140 + p.thickness;
  const ellX = baseRadX * anisok;
  const ellY = baseRadY / anisok;
  const specK = (p.lightIntensity / 100) * (p.specularStrength / 100);

  // Ripple
  const [ripple, setRipple] = React.useState<{ x: number; y: number; t: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (!p.ripple || prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, t: Date.now() });
  };

  const shadow = `0 8px 24px rgba(0,0,0,0.2)`;

  const materialBackground = `linear-gradient(180deg, ${p.tintColor}${alphaHex(tintOpacity / 100)} 0%, ${p.tintColor}${alphaHex(tintOpacity / 100)} 100%)`;
  const backdropStr = `blur(${p.backdropBlur}px) saturate(${p.backdropSaturation}%) contrast(${p.backdropContrast}%)`;

  return (
    <motion.div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      style={{ ...animStyle, ...(props.style || {}) }}
      initial={false}
      className="liquid-glass"
    >
      {/* Material slab */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: px(p.radius),
          overflow: "hidden",
          opacity: p.opacity,
          boxShadow: shadow,
          border: p.borderWidth ? `${p.borderWidth}px solid ${p.borderColor}` : undefined,
          background: materialBackground,
          backdropFilter: supportsBackdrop ? backdropStr : undefined,
          WebkitBackdropFilter: supportsBackdrop ? backdropStr : undefined,
        }}
      />

      {/* Edge rim (respects edgeWidth) */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: px(p.radius),
          pointerEvents: "none",
          mixBlendMode: "screen",
          background: `radial-gradient(100% 100% at 50% 50%, ${p.edgeTintColor}${alphaHex(edgeAlpha * 0.35)} 0%, transparent 70%)`,
          boxShadow: p.edgeWidth > 0 ? `inset 0 0 0 ${px(p.edgeWidth)} ${p.edgeTintColor}${alphaHex(edgeAlpha)}` : undefined,
        }}
      />

      {/* Inner highlight */}
      {p.innerHighlight > 0 && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: px(p.radius),
            pointerEvents: "none",
            boxShadow: `inset 0 ${px(p.innerHighlight)} ${px(Math.max(1, p.innerHighlight * 6))} ${p.edgeTintColor}${alphaHex(innerHiAlpha)}`,
          }}
        />
      )}

      {/* Frost */}
      {p.frost > 0 && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: px(p.radius),
            background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.00))",
            opacity: frostAlpha,
            mixBlendMode: "overlay",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Grain */}
      {p.grain > 0 && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: px(p.radius),
            backgroundImage: `url("${NOISE_DATA_URI}")`,
            backgroundSize: "128px 128px",
            opacity: grainAlpha,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Specular highlight (magnetic, anisotropic ellipse) */}
      <div
        aria-hidden
        style={{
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
          filter: `brightness(${1 + p.envAmount / 400})`,
        }}
      />

      {/* Ripple */}
      {p.ripple && ripple && (
        <span
          aria-hidden
          key={ripple.t}
          style={{
            position: "absolute",
            left: ripple.x,
            top: ripple.y,
            width: px(8),
            height: px(8),
            transform: "translate(-50%, -50%)",
            borderRadius: "999px",
            pointerEvents: "none",
            background: "radial-gradient(closest-side, rgba(255,255,255,0.35), transparent)",
            animation: "lg-ripple 600ms cubic-bezier(.2,.8,.2,1)",
          }}
          onAnimationEnd={() => setRipple(null)}
        />
      )}

      {/* Content slot */}
      <div
        style={{
          position: "relative",
          inset: 0,
          width: "100%",
          height: "100%",
          borderRadius: px(p.radius),
        }}
      >
        {props.children}
      </div>

      {/* Optional Copy CSS overlay */}
      {p.showExportButton && (
        <button
          type="button"
          onClick={async () => {
            const css = cssFromProps(p);
            try {
              await navigator.clipboard.writeText(css);
            } catch {
              // eslint-disable-next-line no-console
              console.log(css);
            }
          }}
          aria-label="Copy Liquid Glass CSS"
          style={{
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
            userSelect: "none",
          }}
        >
          Copy CSS
        </button>
      )}

      <style>{`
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
      `}</style>
    </motion.div>
  );
}

function alphaHex(a: number) {
  const v = clamp(Math.round(a * 255), 0, 255);
  return v.toString(16).padStart(2, "0");
}

// Property Controls (append showExportButton if missing)
addPropertyControls(LiquidGlass, {
  // Preset selector
  preset: {
    type: ControlType.Enum,
    options: [
      "Apple","Minimal","HighGloss","Mobile","FrostedAcrylic","SapphireCrystal",
      "SmokedGorillaGlass","IceLens","SeaGlass","OpalescentResin","ARCoatedGlass","PolarizedWindshield",
    ],
    optionTitles: [
      "Apple (default)","Minimal","High Gloss","Mobile","Frosted Acrylic","Sapphire Crystal",
      "Smoked Gorilla Glass","Ice Lens","Sea Glass","Opalescent Resin","AR-Coated Glass","Polarized Windshield",
    ],
    defaultValue: "Apple",
  },

  // MATERIAL
  opacity: { type: ControlType.Number, min: 0, max: 1, step: 0.01, defaultValue: AppleLiquid.opacity! },
  backdropBlur: { type: ControlType.Number, min: 0, max: 80, defaultValue: AppleLiquid.backdropBlur!, unit: "px" },
  backdropSaturation: { type: ControlType.Number, min: 50, max: 180, defaultValue: AppleLiquid.backdropSaturation!, unit: "%" },
  backdropContrast: { type: ControlType.Number, min: 90, max: 115, defaultValue: AppleLiquid.backdropContrast!, unit: "%" },
  tintColor: { type: ControlType.Color, defaultValue: AppleLiquid.tintColor! },
  tintOpacity: { type: ControlType.Number, min: 0, max: 30, defaultValue: AppleLiquid.tintOpacity!, unit: "%" },
  edgeTintColor: { type: ControlType.Color, defaultValue: AppleLiquid.edgeTintColor! },
  edgeTintGain: { type: ControlType.Number, min: 0, max: 50, defaultValue: AppleLiquid.edgeTintGain!, unit: "%" },
  edgeWidth: { type: ControlType.Number, min: 0, max: 6, defaultValue: AppleLiquid.edgeWidth!, unit: "px" },
  radius: { type: ControlType.Number, min: 0, max: 48, defaultValue: AppleLiquid.radius!, unit: "px" },
  borderWidth: { type: ControlType.Number, min: 0, max: 2, defaultValue: AppleLiquid.borderWidth!, unit: "px" },
  borderColor: { type: ControlType.Color, defaultValue: AppleLiquid.borderColor! },
  innerHighlight: { type: ControlType.Number, min: 0, max: 2, step: 0.1, defaultValue: AppleLiquid.innerHighlight!, unit: "px" },
  innerHighlightOpacity: { type: ControlType.Number, min: 0, max: 60, defaultValue: AppleLiquid.innerHighlightOpacity!, unit: "%" },
  thickness: { type: ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.thickness! },
  grain: { type: ControlType.Number, min: 0, max: 8, defaultValue: AppleLiquid.grain!, unit: "%" },

  // LIGHTING
  lightDirection: { type: ControlType.Number, min: -180, max: 180, defaultValue: AppleLiquid.lightDirection!, unit: "°" },
  lightElevation: { type: ControlType.Number, min: 0, max: 90, defaultValue: AppleLiquid.lightElevation!, unit: "°" },
  lightIntensity: { type: ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.lightIntensity!, unit: "%" },
  specularStrength: { type: ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.specularStrength!, unit: "%" },
  gloss: { type: ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.gloss! },
  envAmount: { type: ControlType.Number, min: 0, max: 40, defaultValue: AppleLiquid.envAmount!, unit: "%" },
  anisotropy: { type: ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.anisotropy!, unit: "%" },

  // LIQUID MOTION
  ripple: { type: ControlType.Boolean, defaultValue: AppleLiquid.ripple! },
  magneticHighlight: { type: ControlType.Number, min: 0, max: 100, defaultValue: AppleLiquid.magneticHighlight!, unit: "%" },
  idleOscillation: { type: ControlType.Boolean, defaultValue: AppleLiquid.idleOscillation! },

  // SCROLL ANIMATION
  enableScrollAnim: { type: ControlType.Boolean, defaultValue: false },
  scrollProperty: { type: ControlType.Enum, options: ["none", "opacity", "scale", "y"], optionTitles: ["None", "Opacity", "Scale", "Translate Y"], defaultValue: "none" },
  scrollFrom: { type: ControlType.Number, defaultValue: 0, displayStepper: true },
  scrollTo: { type: ControlType.Number, defaultValue: 1, displayStepper: true },
  scrollStartPct: { type: ControlType.Number, min: 0, max: 100, defaultValue: 10, unit: "%" },
  scrollEndPct: { type: ControlType.Number, min: 0, max: 100, defaultValue: 90, unit: "%" },
  scrollTransition: { type: ControlType.Enum, options: ["tween", "spring"], defaultValue: "tween" },
  scrollDurationMs: { type: ControlType.Number, min: 80, max: 2000, defaultValue: 320, unit: "ms" },
  scrollStiffness: { type: ControlType.Number, min: 50, max: 400, defaultValue: 180 },
  scrollDamping: { type: ControlType.Number, min: 8, max: 40, defaultValue: 22 },
  scrollClamp: { type: ControlType.Boolean, defaultValue: true },
  scrollOnce: { type: ControlType.Boolean, defaultValue: false },

  // ACCESSIBILITY / PERF
  legibilityGuard: { type: ControlType.Boolean, defaultValue: true },
  showExportButton: { type: ControlType.Boolean, defaultValue: false, title: "Copy CSS Button" },
});