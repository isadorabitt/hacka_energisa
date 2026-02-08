/**
 * SIGPREO Design System - Design Tokens
 * 8px grid system, enterprise visual consistency
 */

export const theme = {
  spacing: {
    0: '0',
    1: '4px',   // 0.5 * 8
    2: '8px',   // 1 * 8
    3: '12px',  // 1.5 * 8
    4: '16px',  // 2 * 8
    5: '20px',  // 2.5 * 8
    6: '24px',  // 3 * 8
    8: '32px',  // 4 * 8
    10: '40px', // 5 * 8
    12: '48px', // 6 * 8
    14: '56px', // 7 * 8
    16: '64px', // 8 * 8
    20: '80px', // 10 * 8
    24: '96px', // 12 * 8
  } as const,

  colors: {
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#2563eb',
      600: '#1d4ed8',
      700: '#1e40af',
      800: '#1e3a8a',
      900: '#1e3a5f',
    },
    neutral: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    success: {
      50: '#ecfdf5',
      100: '#d1fae5',
      500: '#059669',
      600: '#047857',
      700: '#065f46',
    },
    warning: {
      50: '#fffbeb',
      100: '#fef3c7',
      500: '#d97706',
      600: '#b45309',
      700: '#92400e',
    },
    danger: {
      50: '#fef2f2',
      100: '#fee2e2',
      500: '#dc2626',
      600: '#b91c1c',
      700: '#991b1b',
    },
    risk: {
      low: '#059669',
      medium: '#d97706',
      high: '#ea580c',
      critical: '#dc2626',
    },
  } as const,

  typography: {
    fontFamily: {
      sans: 'Inter, system-ui, -apple-system, sans-serif',
      mono: 'ui-monospace, monospace',
    },
    fontSize: {
      xs: ['12px', { lineHeight: '16px' }],
      sm: ['14px', { lineHeight: '20px' }],
      base: ['15px', { lineHeight: '24px' }],
      lg: ['18px', { lineHeight: '28px' }],
      xl: ['20px', { lineHeight: '28px' }],
      '2xl': ['24px', { lineHeight: '32px' }],
    },
  } as const,

  shadows: {
    none: 'none',
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  } as const,

  borderRadius: {
    sm: '4px',
    DEFAULT: '6px',
    md: '8px',
    lg: '12px',
  } as const,

  layout: {
    sidebarWidth: '200px',   // 12.5 * 8
    topbarHeight: '56px',   // 7 * 8
    containerMax: '1280px',
  } as const,
} as const;

export type Theme = typeof theme;
