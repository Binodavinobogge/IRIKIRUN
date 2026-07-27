export const colors = {
  background: "#0A0A0A",
  backgroundElevated: "#101010",

  surface: "#151515",
  surfaceMuted: "#1C1C1C",
  surfaceElevated: "#232323",
  surfaceOrange: "#2B1706",

  primary: "#FF7A00",
  primaryDark: "#D96500",
  primaryLight: "#FFB066",
  primaryAction: "#FF7A00",
  primaryMuted: "rgba(255, 122, 0, 0.14)",

  text: "#FFFFFF",
  textSecondary: "#C7C7C7",
  textMuted: "#858585",
  textInverse: "#111111",

  border: "#292929",
  borderStrong: "#3A3A3A",
  borderOrange: "rgba(255, 122, 0, 0.48)",

  success: "#34C759",
  successBackground: "rgba(52, 199, 89, 0.16)",
  successText: "#6EE790",

  warning: "#FF9F0A",
  warningBackground: "rgba(255, 159, 10, 0.16)",
  warningText: "#FFB84D",

  danger: "#FF453A",
  dangerBackground: "rgba(255, 69, 58, 0.16)",
  dangerText: "#FF766E",

  info: "#32ADE6",
  infoBackground: "rgba(50, 173, 230, 0.16)",
  infoText: "#6CCBF2",

  disabled: "#444444",
  disabledText: "#777777",

  overlay: "rgba(0, 0, 0, 0.72)",
  overlaySoft: "rgba(0, 0, 0, 0.42)",

  white: "#FFFFFF",
  black: "#000000",

  transparent: "transparent",
} as const;

export const spacing = {
  none: 0,
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
  huge: 48,
  screenTop: 64,
  screenBottom: 120,
} as const;

export const radii = {
  xs: 8,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  xxl: 28,
  hero: 32,
  pill: 999,
} as const;

export const fontSizes = {
  micro: 10,
  caption: 12,
  label: 13,
  bodySmall: 14,
  body: 15,
  bodyLarge: 16,
  subtitle: 18,
  sectionTitle: 20,
  cardTitle: 24,
  metric: 32,
  screenTitle: 36,
  hero: 44,
  display: 56,
} as const;

export const fontWeights = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
  black: "900",
} as const;

export const lineHeights = {
  micro: 14,
  caption: 16,
  label: 18,
  bodySmall: 20,
  body: 22,
  bodyLarge: 24,
  subtitle: 26,
  sectionTitle: 28,
  cardTitle: 30,
  metric: 38,
  screenTitle: 42,
  hero: 50,
  display: 62,
} as const;

export const letterSpacing = {
  tight: -0.8,
  normal: 0,
  label: 0.4,
  wide: 0.8,
  uppercase: 1.2,
} as const;

export const shadows = {
  card: {
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.34,
    shadowRadius: 18,
    elevation: 6,
  },

  elevated: {
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.42,
    shadowRadius: 24,
    elevation: 10,
  },

  orangeGlow: {
    shadowColor: "#FF7A00",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

export const opacity = {
  disabled: 0.45,
  pressed: 0.78,
  muted: 0.64,
  subtle: 0.12,
} as const;

export const iconSizes = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 32,
  hero: 48,
} as const;

export const componentSizes = {
  buttonHeight: 54,
  buttonHeightSmall: 44,
  inputHeight: 54,
  tabBarHeight: 76,
  iconButton: 44,
  avatarSmall: 32,
  avatarMedium: 44,
  avatarLarge: 64,
} as const;

export const layout = {
  screenHorizontalPadding: spacing.xl,
  screenTopPadding: spacing.screenTop,
  screenBottomPadding: spacing.screenBottom,
  cardPadding: spacing.lg,
  sectionSpacing: spacing.xxl,
  contentMaxWidth: 720,
} as const;

export const theme = {
  colors,
  spacing,
  radii,
  fontSizes,
  fontWeights,
  lineHeights,
  letterSpacing,
  shadows,
  opacity,
  iconSizes,
  componentSizes,
  layout,
} as const;

export type AppTheme = typeof theme;
