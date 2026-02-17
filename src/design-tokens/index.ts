/**
 * KodNest Premium Build System - Design Tokens
 * Calm, Intentional, Coherent, Confident
 */

export const colors = {
  background: '#F7F6F3',
  text: {
    primary: '#111111',
    secondary: '#666666',
  },
  accent: {
    primary: '#8B0000', // deep red
  },
  status: {
    success: '#4A7C59', // muted green
    warning: '#B8860B', // muted amber
    error: '#8B0000',
  },
  border: {
    default: '#E0E0E0',
    focus: '#8B0000',
  },
} as const

export const typography = {
  fontFamily: {
    heading: '"Crimson Text", "Georgia", serif',
    body: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  fontSize: {
    h1: '48px',
    h2: '36px',
    h3: '28px',
    h4: '24px',
    body: '17px', // 16-18px range, using 17px
    small: '14px',
  },
  lineHeight: {
    heading: '1.2',
    body: '1.7', // 1.6-1.8 range, using 1.7
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
  },
  maxWidth: {
    text: '720px',
  },
} as const

export const spacing = {
  xs: '8px',
  sm: '16px',
  md: '24px',
  lg: '40px',
  xl: '64px',
} as const

export const borderRadius = {
  sm: '4px',
  md: '6px',
  lg: '8px',
} as const

export const transitions = {
  default: '150ms ease-in-out',
  slow: '200ms ease-in-out',
} as const

export const shadows = {
  none: 'none',
  // No drop shadows per design rules
} as const
