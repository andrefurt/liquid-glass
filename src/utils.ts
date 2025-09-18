// Utility functions for LiquidGlass component

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function px(value: number): string {
  return `${value}px`;
}

export function safeTintOpacity(opacity: number, legibilityGuard: boolean): number {
  if (!legibilityGuard) return opacity;
  // Ensure minimum contrast for accessibility
  return Math.max(opacity, 8);
}

export function toUnit(percent: number): number {
  return percent / 100;
}
