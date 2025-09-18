export type QualityPreset = "High" | "Balanced" | "Mobile";
export type ScrollProperty = "none" | "opacity" | "scale" | "y";

// New: preset names
export type PresetName =
  | "Apple"
  | "Minimal"
  | "HighGloss"
  | "Mobile"
  | "FrostedAcrylic"
  | "SapphireCrystal"
  | "SmokedGorillaGlass"
  | "IceLens"
  | "SeaGlass"
  | "OpalescentResin"
  | "ARCoatedGlass"
  | "PolarizedWindshield";

export type LiquidGlassProps = {
  // --- NEW
  preset?: PresetName;              // which base look to start from (Apple default)
  showExportButton?: boolean;      // show a floating "Copy CSS" button overlay (off by default)

  /* MATERIAL */
  opacity?: number;                 // 0..1 (0.88)
  backdropBlur?: number;            // px (32)
  backdropSaturation?: number;      // % (140)
  backdropContrast?: number;        // % (108)
  tintColor?: string;               // "#FFFFFF"
  tintOpacity?: number;             // % (10)
  edgeTintColor?: string;           // "#FFFFFF"
  edgeTintGain?: number;            // % (18)
  edgeWidth?: number;               // px (2)
  radius?: number;                  // px (16)
  borderWidth?: number;             // px (1)
  borderColor?: string;             // "rgba(255,255,255,.22)"
  innerHighlight?: number;          // px (1)
  innerHighlightOpacity?: number;   // % (35)
  thickness?: number;               // 0..100 (50)
  absorbanceColor?: string;         // "#000000"
  absorbanceAmount?: number;        // % (8)
  grain?: number;                   // % (3)

  /* LIGHTING */
  lightDirection?: number;          // deg (−45)
  lightElevation?: number;          // deg (35)
  lightIntensity?: number;          // % (70)
  specularStrength?: number;        // % (55)
  gloss?: number;                   // 0..100 (70)
  envAmount?: number;               // % (12)
  anisotropy?: number;              // 0..100 (15)

  /* OPTICS */
  refraction?: number;              // 0..100 (75)
  ior?: number;                     // 1.0..1.8 (1.5)
  dispersion?: number;              // 0..100 (28)
  parallaxStrength?: number;        // 0..100 (35)
  frost?: number;                   // 0..100 (8)
  frostGrain?: number;              // 0..40 (10)

  /* LIQUID MOTION */
  distortionAmount?: number;        // px (8)
  distortionScale?: number;         // px (220)
  distortionSpeed?: number;         // 0..1 (0.16)
  viscosity?: number;               // 0..1 (0.75)
  ripple?: boolean;                 // true
  magneticHighlight?: number;       // 0..100 (25)
  idleOscillation?: boolean;        // true

  /* SCROLL ANIMATION */
  enableScrollAnim?: boolean;
  scrollProperty?: ScrollProperty;
  scrollFrom?: number;
  scrollTo?: number;
  scrollStartPct?: number;
  scrollEndPct?: number;
  scrollTransition?: "tween" | "spring";
  scrollDurationMs?: number;
  scrollStiffness?: number;
  scrollDamping?: number;
  scrollClamp?: boolean;
  scrollOnce?: boolean;

  /* PHYSICS */
  springStiffness?: number;         // 50..400 (180)
  springDamping?: number;           // 8..40 (22)
  maxFps?: number;                  // 24..60 (60)

  /* ACCESSIBILITY */
  legibilityGuard?: boolean;        // true
  targetContrast?: "3.0" | "4.5";   // "4.5"
  reduceMotion?: "auto" | "on" | "off";
  highContrastMode?: "auto" | "on" | "off";

  /* PERFORMANCE */
  qualityPreset?: QualityPreset;    // "Balanced"
};
