export const colors = {
  brand: { primary: '#1677ff', bg: '#e6f4ff', border: '#91caff', hover: '#1570f0' },
  text: { primary: '#202020', secondary: '#707070', disabled: '#bfbfbf' },
  bg: { page: '#f4f4f6', surface: '#fdfdfd' },
  border: '#e0e0e0',
  divider: '#f0f0f0',
  // 모달 뒤 화면을 가리는 막 (AntD colorBgMask와 같은 값)
  backdrop: 'rgb(0 0 0 / 45%)',
  error: { fg: '#cf1322', bg: '#fff2f0', border: '#ffccc7' },
  warning: { fg: '#d48806', bg: '#fffbe6', border: '#ffe58f' },
  success: { fg: '#389e0d', bg: '#f6ffed', border: '#b7eb8f' },
} as const;

export const space = { 2: 2, 4: 4, 6: 6, 8: 8, 12: 12, 16: 16, 20: 20, 24: 24 } as const;
export const radius = { sm: 4, md: 8, lg: 12 } as const;
export const strokeWeight = { 1: 1, 2: 2 } as const;
export const focusRing = {
  outline: `${strokeWeight[2]}px solid ${colors.brand.primary}`,
  outlineOffset: space[2],
} as const;
export const iconSize = { sm: 16, md: 20, lg: 24 } as const;
export const controlHeight = { sm: 28, md: 40, lg: 52 } as const;
export const sidebarWidth = { expanded: 280, collapsed: 80 } as const;
export const shadow = {
  sm: '0 1px 2px rgb(0 0 0 / 8%)',
  md: '0 6px 16px rgb(0 0 0 / 10%)',
} as const;
export const zIndex = { popover: 10 } as const;
export const fontFamily =
  'Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
export const fontWeight = { regular: 400, medium: 500, semibold: 600 } as const;
export const typography = {
  headingLg: { fontSize: 28, lineHeight: '36px', fontWeight: fontWeight.semibold },
  headingMd: { fontSize: 24, lineHeight: '32px', fontWeight: fontWeight.medium },
  headingSm: { fontSize: 20, lineHeight: '28px', fontWeight: fontWeight.semibold },
  title: { fontSize: 18, lineHeight: '28px', fontWeight: fontWeight.semibold },
  bodyLg: { fontSize: 16, lineHeight: '24px', fontWeight: fontWeight.regular },
  bodyMd: { fontSize: 14, lineHeight: '20px', fontWeight: fontWeight.regular },
  caption: { fontSize: 12, lineHeight: '20px', fontWeight: fontWeight.regular },
} as const;

export const tones = {
  success: colors.success,
  warning: colors.warning,
  error: colors.error,
  processing: { fg: colors.brand.primary, bg: colors.brand.bg, border: colors.brand.border },
  default: { fg: colors.text.secondary, bg: colors.bg.page, border: colors.border },
  pending: { fg: colors.text.secondary, bg: colors.bg.surface, border: colors.text.disabled },
} as const;
export type Tone = keyof typeof tones;
