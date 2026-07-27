import { StyleSheet, Text, View } from "react-native";

import {
  colors,
  fontSizes,
  fontWeights,
  letterSpacing,
  radii,
  spacing,
} from "../../theme/tokens";

export type BadgeVariant =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";

type BadgeProps = {
  label: string;
  variant?: BadgeVariant;
};

const variants = {
  success: {
    backgroundColor: colors.successBackground,
    borderColor: colors.successText,
    textColor: colors.successText,
  },
  warning: {
    backgroundColor: colors.warningBackground,
    borderColor: colors.warningText,
    textColor: colors.warningText,
  },
  danger: {
    backgroundColor: colors.dangerBackground,
    borderColor: colors.dangerText,
    textColor: colors.dangerText,
  },
  info: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primary,
    textColor: colors.primary,
  },
  neutral: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.surfaceOrange,
    textColor: colors.textSecondary,
  },
} as const;

export function Badge({
  label,
  variant = "neutral",
}: BadgeProps) {
  const selected = variants[variant];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: selected.backgroundColor,
          borderColor: selected.borderColor,
        },
      ]}
    >
      <View
        style={[
          styles.dot,
          {
            backgroundColor: selected.textColor,
          },
        ]}
      />

      <Text
        numberOfLines={1}
        style={[
          styles.text,
          {
            color: selected.textColor,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    borderWidth: 1,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    marginRight: spacing.sm,
  },

  text: {
    fontSize: fontSizes.label,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.uppercase,
    textTransform: "uppercase",
  },
});
