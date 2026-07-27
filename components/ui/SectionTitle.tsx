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

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function SectionTitle({
  title,
  subtitle,
  action,
  style,
}: SectionTitleProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        <View style={styles.textContainer}>
          <View style={styles.titleRow}>
            <View style={styles.accent} />

            <Text
              style={styles.title}
              numberOfLines={2}
            >
              {title}
            </Text>
          </View>

          {subtitle ? (
            <Text style={styles.subtitle}>
              {subtitle}
            </Text>
          ) : null}
        </View>

        {action ? (
          <View style={styles.action}>
            {action}
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  textContainer: {
    flex: 1,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  accent: {
    width: 5,
    height: 22,
    marginRight: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },

  title: {
    flex: 1,
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.sectionTitle,
    letterSpacing: letterSpacing.tight,
  },

  subtitle: {
    marginTop: spacing.xs,
    marginLeft: spacing.md + 5,
    color: colors.textMuted,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodySmall,
  },

  action: {
    marginLeft: spacing.md,
  },
});
