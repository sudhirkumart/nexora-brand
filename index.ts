/** Nexora brand tokens — import in every Nexora product */

export const BRAND = {
  primary:      '#1B2E6B',  // Nexora Deep Navy
  accent:       '#0EA5C9',  // Nexora Electric Teal
  primaryLight: '#3B82F6',
  secondary:    '#3B82F6',  // alias kept for backward compat
  success:      '#16A34A',
  warning:      '#F59E0B',
  danger:       '#EF4444',
  alert:        '#EF4444',  // alias kept for backward compat
  purple:       '#8B5CF6',
  support:      '#14B8A6',
  appBg:        '#F8FAFC',
} as const

/** Shared Recharts theme — import in every chart */
export const CHART_THEME = {
  grid:    '#E5E7EB',
  axis:    '#6B7280',
  tooltip: {
    background:   '#FFFFFF',
    border:       '1px solid #E5E7EB',
    borderRadius: 8,
    fontSize:     12,
  },
} as const

/** 6-color multi-series palette */
export const CHART_PALETTE = [
  '#3B82F6',
  '#16A34A',
  '#F59E0B',
  '#8B5CF6',
  '#14B8A6',
  '#EF4444',
] as const

/** Infrastructure pie — Owned / Rented / House / Open Air */
export const INFRASTRUCTURE_COLORS = [
  '#16A34A',
  '#F59E0B',
  '#3B82F6',
  '#8B5CF6',
  '#94A3B8',
] as const

/** Colour ramps for charts — darkest → lightest */
export const CHART_COLORS = {
  blue:   ['#1B2E6B', '#233a87', '#3B82F6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'],
  green:  ['#14532d', '#16A34A', '#22c55e', '#4ade80', '#86efac', '#bbf7d0', '#dcfce7'],
  amber:  ['#78350f', '#d97706', '#F59E0B', '#fbbf24', '#fcd34d', '#fde68a', '#fef3c7'],
  purple: ['#4c1d95', '#6d28d9', '#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe', '#ede9fe'],
  multi:  ['#3B82F6', '#16A34A', '#F59E0B', '#8B5CF6', '#14B8A6', '#EF4444'],
} as const
