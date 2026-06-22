/** Nexora logo mark — exported from Claude Design, 2026-06
 *  Three concepts available: 'A' (Network, default/active), 'B' (Hexagon), 'C' (Arcs)
 *  Usage: <NexoraMark concept="A" size={28} />
 */
import React from 'react'
import { BRAND } from './index'

export type NexoraMarkConcept = 'A' | 'B' | 'C'

export interface NexoraMarkProps {
  concept?: NexoraMarkConcept
  size?: number
  color?: string
  accent?: string
}

export function NexoraMark({
  concept = 'A',
  size = 28,
  color = BRAND.primary,
  accent = BRAND.accent,
}: NexoraMarkProps) {
  if (concept === 'B') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
        <path d="M16 2.5 L28.1 9.5 L28.1 22.5 L16 29.5 L3.9 22.5 L3.9 9.5 Z" stroke={color} strokeWidth="2" strokeLinejoin="round" fill="none" />
        <path d="M16 8 L23.4 12.3 L23.4 19.7 L16 24 L8.6 19.7 L8.6 12.3 Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" fill="none" />
        <path d="M16 12.5 L19.4 14.5 L19.4 18.5 L16 20.5 L12.6 18.5 L12.6 14.5 Z" fill={accent} />
      </svg>
    )
  }
  if (concept === 'C') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
        <path d="M6 6 Q6 26 26 26" stroke={color} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M16 6 Q6 6 6 16" stroke={color} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M26 16 Q26 26 16 26" stroke={accent} strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    )
  }
  // A — Network Node (default, currently active concept)
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ flexShrink: 0 }}>
      <path d="M5 5 L5 27 L27 5 L27 27" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="16" cy="16" r="4.6" fill={accent} />
      <circle cx="5" cy="5" r="2.4" fill={color} />
      <circle cx="5" cy="27" r="2.4" fill={color} />
      <circle cx="27" cy="5" r="2.4" fill={color} />
      <circle cx="27" cy="27" r="2.4" fill={color} />
    </svg>
  )
}

/** Wordmark — "NEXORA" in brand typography. Pairs with NexoraMark. */
export interface NexoraWordmarkProps {
  size?: number
  color?: string
}

export function NexoraWordmark({ size = 15, color }: NexoraWordmarkProps) {
  return (
    <span
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 600,
        fontSize: size,
        letterSpacing: '0.18em',
        color: color || BRAND.primary,
      }}
    >
      NEXORA
    </span>
  )
}

/** Full lockup — icon + wordmark side by side */
export interface NexoraLogoProps extends NexoraMarkProps {
  wordmarkSize?: number
  gap?: number
}

export function NexoraLogo({
  concept = 'A',
  size = 28,
  color,
  accent,
  wordmarkSize = 15,
  gap = 10,
}: NexoraLogoProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap }}>
      <NexoraMark concept={concept} size={size} color={color} accent={accent} />
      <NexoraWordmark size={wordmarkSize} color={color} />
    </div>
  )
}
