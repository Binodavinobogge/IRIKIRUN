import type { ReactNode } from "react";
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import {
  colors,
  fontSizes,
  fontWeights,
  letterSpacing,
  lineHeights,
  spacing,
} from "../../theme/tokens";

type ScreenHeaderProps = {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  action?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function ScreenHeader({
  title,
  eyebrow,
  subtitle,
  action,
  style,
}: ScreenHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        <View style={styles.textContainer}>
          {eyebrow ? (
            <View style={styles.eyebrowRow}>
              <View style={styles.eyebrowLine} />

              <Text style={styles.eyebrow}>
                {eyebrow}
              </Text>
            </View>
          ) : null}

          <Text
            style={styles.title}
            numberOfLines={2}
          >
            {title}
          </Text>
        </View>

        {action ? (
          <View style={styles.action}>
            {action}
          </View>
        ) : null}
      </View>

      {subtitle ? (
        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xxl,
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  textContainer: {
    flex: 1,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.sm,
  },

  eyebrowLine: {
    width: 26,
    height: 3,
    marginRight: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },

  eyebrow: {
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
    textTransform: "uppercase",
  },

  title: {
    maxWidth: 520,
    color: colors.text,
    fontSize: fontSizes.screenTitle,
    fontWeight: fontWeights.black,
    lineHeight: lineHeights.screenTitle,
    letterSpacing: letterSpacing.tight,
  },

  subtitle: {
    maxWidth: 560,
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.bodyLarge,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodyLarge,
  },

  action: {
    marginLeft: spacing.md,
    paddingTop: spacing.xs,
  },
});
