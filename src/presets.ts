import { LiquidGlassProps, PresetName } from "./types";

// Apple-ish baseline (same)
export const AppleLiquid: Partial<LiquidGlassProps> = {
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
  scrollOnce: false,
};

export const Minimal: Partial<LiquidGlassProps> = {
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
  grain: 2,
};

export const HighGloss: Partial<LiquidGlassProps> = {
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
  magneticHighlight: 35,
};

export const Mobile: Partial<LiquidGlassProps> = {
  backdropBlur: 18,
  backdropSaturation: 130,
  backdropContrast: 106,
  tintOpacity: 10,
  grain: 2,
  magneticHighlight: 12,
  ripple: true,
  qualityPreset: "Mobile",
};

export const FrostedAcrylic: Partial<LiquidGlassProps> = {
  backdropBlur: 24,
  frost: 28,
  frostGrain: 14,
  tintOpacity: 14,
  lightIntensity: 50,
  gloss: 45,
  envAmount: 8,
  edgeTintGain: 12,
};

export const SapphireCrystal: Partial<LiquidGlassProps> = {
  backdropBlur: 16,
  tintColor: "#E8F3FF",
  tintOpacity: 6,
  ior: 1.76,
  dispersion: 35,
  edgeTintGain: 20,
  lightIntensity: 70,
  gloss: 90,
  frost: 2,
  envAmount: 16,
};

export const SmokedGorillaGlass: Partial<LiquidGlassProps> = {
  tintColor: "#000000",
  tintOpacity: 18,
  backdropBlur: 28,
  backdropSaturation: 120,
  backdropContrast: 110,
  lightIntensity: 65,
  gloss: 70,
  edgeTintGain: 12,
  anisotropy: 10,
};

export const IceLens: Partial<LiquidGlassProps> = {
  tintColor: "#DDEEFF",
  tintOpacity: 10,
  backdropBlur: 28,
  frost: 40,
  frostGrain: 12,
  dispersion: 18,
  lightIntensity: 75,
  gloss: 65,
  grain: 4,
};

export const SeaGlass: Partial<LiquidGlassProps> = {
  tintColor: "#C8F1E0",
  tintOpacity: 12,
  backdropBlur: 24,
  frost: 35,
  frostGrain: 12,
  edgeTintGain: 14,
  lightIntensity: 55,
  gloss: 55,
  grain: 12,
};

export const OpalescentResin: Partial<LiquidGlassProps> = {
  tintColor: "#FFFFFF",
  tintOpacity: 8,
  backdropBlur: 30,
  backdropSaturation: 150,
  dispersion: 42,
  envAmount: 16,
  anisotropy: 25,
  lightIntensity: 70,
  gloss: 75,
};

export const ARCoatedGlass: Partial<LiquidGlassProps> = {
  tintColor: "#B199FF",
  tintOpacity: 6,
  specularStrength: 35,
  gloss: 65,
  envAmount: 8,
  backdropContrast: 105,
  edgeTintGain: 10,
};

export const PolarizedWindshield: Partial<LiquidGlassProps> = {
  tintColor: "#86B6FF",
  tintOpacity: 12,
  backdropSaturation: 110,
  backdropContrast: 108,
  anisotropy: 45,
  envAmount: 18,
  gloss: 70,
  dispersion: 10,
};

export const PRESETS: Record<PresetName, Partial<LiquidGlassProps>> = {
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
  PolarizedWindshield,
};
