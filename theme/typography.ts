export const fontFamily = {
  regular: "Quicksand_400Regular",
  medium: "Quicksand_500Medium",
  semiBold: "Quicksand_600SemiBold",
  bold: "Quicksand_700Bold",
};

export const typography = {
  hero: {
    fontFamily: fontFamily.bold,
    fontSize: 42,
    lineHeight: 48,
    letterSpacing: -1.2,
  },

  h1: {
    fontFamily: fontFamily.bold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.8,
  },

  h2: {
    fontFamily: fontFamily.bold,
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.4,
  },

  h3: {
    fontFamily: fontFamily.semiBold,
    fontSize: 22,
    lineHeight: 28,
  },

  body: {
    fontFamily: fontFamily.medium,
    fontSize: 16,
    lineHeight: 24,
  },

  bodySmall: {
    fontFamily: fontFamily.medium,
    fontSize: 14,
    lineHeight: 20,
  },

  caption: {
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    lineHeight: 16,
  },

  button: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    lineHeight: 20,
  },

  metric: {
    fontFamily: fontFamily.bold,
    fontSize: 54,
    lineHeight: 60,
    letterSpacing: -1.8,
  },
};

export type Typography = typeof typography;
