/**
 * Color Palette
 * Design system colors matching DESIGN_SYSTEM.md
 */

export const COLORS = {
  // Primary Brand
  primary: '#1890ff',
  primaryHover: '#40a9ff',
  primaryActive: '#096dd9',
  primaryLight: '#e6f7ff',

  // Secondary
  secondary: '#722ed1',
  secondaryHover: '#9254de',
  secondaryActive: '#531dab',
  secondaryLight: '#f9f0ff',

  // Semantic Colors
  success: '#52c41a',
  successHover: '#73d13d',
  successActive: '#389e0d',
  successBg: '#f6ffed',
  successBorder: '#b7eb8f',

  warning: '#faad14',
  warningHover: '#ffc53d',
  warningActive: '#d48806',
  warningBg: '#fffbe6',
  warningBorder: '#ffe58f',

  error: '#f5222d',
  errorHover: '#ff4d4f',
  errorActive: '#cf1322',
  errorBg: '#fff1f0',
  errorBorder: '#ffa39e',

  info: '#13c2c2',
  infoHover: '#36cfc9',
  infoActive: '#08979c',
  infoBg: '#e6fffb',
  infoBorder: '#87e8de',

  // Status Colors (Test Execution)
  statusRunning: '#1890ff',
  statusPassed: '#52c41a',
  statusFailed: '#f5222d',
  statusHealed: '#722ed1',
  statusSkipped: '#8c8c8c',
  statusPending: '#faad14',
  statusBlocked: '#ff7a45',

  // Neutral Colors
  textPrimary: 'rgba(0, 0, 0, 0.85)',
  textSecondary: 'rgba(0, 0, 0, 0.65)',
  textTertiary: 'rgba(0, 0, 0, 0.45)',
  textInverse: 'rgba(255, 255, 255, 0.95)',

  bgBase: '#ffffff',
  bgLayout: '#f0f2f5',
  bgContainer: '#ffffff',
  bgElevated: '#ffffff',
  bgHover: 'rgba(0, 0, 0, 0.04)',
  bgActive: 'rgba(0, 0, 0, 0.08)',
  bgDisabled: 'rgba(0, 0, 0, 0.04)',

  borderBase: '#d9d9d9',
  borderLight: '#f0f0f0',
  borderSplit: '#f0f0f0',
} as const;

export const SHADOWS = {
  sm: '0 2px 8px rgba(0, 0, 0, 0.08)',
  md: '0 4px 12px rgba(0, 0, 0, 0.12)',
  lg: '0 6px 16px rgba(0, 0, 0, 0.16)',
  xl: '0 9px 28px rgba(0, 0, 0, 0.20)',
} as const;
