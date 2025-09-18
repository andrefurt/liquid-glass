# Liquid Glass Component — Usage Guide

## Quick Start

1. **Select a Preset**: Choose from 12 material presets (Apple, Minimal, High Gloss, etc.)
2. **Fine-tune Properties**: Adjust individual properties to match your design
3. **Add Background Content**: Place your content inside the component
4. **Test in Context**: Preview with realistic backgrounds and lighting

## Best Practices

### Material Selection
- **Apple**: Default choice for most UI elements
- **Minimal**: Subtle effects for secondary elements
- **High Gloss**: Hero sections and call-to-action elements
- **Mobile**: Performance-optimized for mobile devices
- **Material-specific**: Choose based on your brand aesthetic

### Environment Setup
- **Background**: Use gradients or blurred photography behind the glass
- **Lighting**: Match `lightDirection` to your background gradient direction
- **Contrast**: Ensure sufficient contrast for readability
- **Scale**: Adjust `edgeTintGain` and `gloss` based on element size

### Performance Considerations
- **Quality Preset**: Use "Mobile" for mobile devices
- **Reduce Motion**: Respect user accessibility preferences
- **Legibility Guard**: Enable for better contrast compliance
- **Scroll Animation**: Use sparingly for performance

## Common Use Cases

### Hero Sections
```tsx
<LiquidGlass 
  preset="HighGloss"
  scrollProperty="opacity"
  scrollFrom={0.85}
  scrollTo={1}
  scrollStartPct={10}
  scrollEndPct={70}
>
  <HeroContent />
</LiquidGlass>
```

### Navigation Elements
```tsx
<LiquidGlass 
  preset="Minimal"
  backdropBlur={20}
  tintOpacity={6}
>
  <Navigation />
</LiquidGlass>
```

### Mobile Cards
```tsx
<LiquidGlass 
  preset="Mobile"
  qualityPreset="Mobile"
  radius={12}
>
  <CardContent />
</LiquidGlass>
```

### Material-Specific Designs
```tsx
// Luxury watch interface
<LiquidGlass preset="SapphireCrystal">
  <WatchFace />
</LiquidGlass>

// Automotive dashboard
<LiquidGlass preset="PolarizedWindshield">
  <Dashboard />
</LiquidGlass>

// Organic/natural theme
<LiquidGlass preset="SeaGlass">
  <NatureContent />
</LiquidGlass>
```

## Environment tips
- Put gentle gradients or blurred photography **behind** the component. The rim & specular need contrast.
- Position your frame so `lightDirection` ≈ background gradient direction; this makes the highlight believable.
- For hero sections, try `scrollProperty: "opacity"` from 0.85→1 between 10–70%.
