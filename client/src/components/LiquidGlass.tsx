import React, { useId } from 'react'

/**
 * LiquidGlass — a translucent surface that bends, blurs and lights what sits behind it.
 *
 * Self-contained and reusable as-is in any project: no CSS, Tailwind or
 * other dependencies. Its defaults already give the clear liquid-glass
 * result (no tint veil), so callers only choose `tone` and `radius`.
 *
 * Layers, back to front:
 *  1. effect  — backdrop blur + saturation, refracted through an SVG displacement filter
 *  2. tint    — a thin wash of light or dark so content on top stays legible
 *  3. shine   — inset rim lights that read as a curved glass edge
 *  4. content
 *
 * The refraction (filter: url()) renders in Chromium. Safari and Firefox fall back
 * to the blurred, tinted glass without the bend, which still reads correctly.
 */
export function LiquidGlass({
  children,
  className = '',
  style,
  tone = 'dark',
  tint = 0,
  blur = 3,
  distortion = 70,
  radius = 28,
  as: Tag = 'div',
  ...rest
}: LiquidGlassProps) {
  const filterId = 'lg-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const tintColor = tone === 'dark' ? `rgba(12, 14, 20, ${tint})` : `rgba(255, 255, 255, ${tint})`
  const rim =
    tone === 'dark'
      ? 'inset 1.5px 1.5px 0 rgba(255,255,255,0.45), inset -1px -1px 0 rgba(255,255,255,0.18), inset 0 0 18px rgba(255,255,255,0.10)'
      : 'inset 1.5px 1.5px 0 rgba(255,255,255,0.85), inset -1px -1px 0 rgba(255,255,255,0.45), inset 0 0 18px rgba(255,255,255,0.35)'

  return (
    <Tag
      {...rest}
      className={className}
      style={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        borderRadius: radius,
        boxShadow: '0 10px 30px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.10)',
        ...style,
      }}
    >
      <svg
        aria-hidden
        style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}
      >
        <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%" filterUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.008" numOctaves="1" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale={distortion} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -3,
          borderRadius: radius,
          backdropFilter: `blur(${blur}px) saturate(170%)`,
          WebkitBackdropFilter: `blur(${blur}px) saturate(170%)`,
          filter: distortion === 0 ? undefined : `url(#${filterId})`,
        }}
      />
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -2,
          borderRadius: radius,
          background: tintColor,
        }}
      />
      <span
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          borderRadius: radius,
          boxShadow: rim,
        }}
      />

      {children}
    </Tag>
  )
}

export type LiquidGlassProps = {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
  /** dark = smoked glass with white content; light = frosted glass with dark content */
  tone?: 'dark' | 'light'
  /** 0–1, opacity of the tint wash. Default 0: clear glass, no white/black veil */
  tint?: number
  /** backdrop blur in px — keep it low; liquid glass is clear, not frosted */
  blur?: number
  /** strength of the refraction, in px of displacement */
  distortion?: number
  radius?: number
  as?: 'div' | 'button' | 'nav' | 'section'
} & Omit<React.HTMLAttributes<HTMLElement>, 'style' | 'className' | 'children'>
