import { StyleSheet, Text } from "react-native";

import { Card } from "../ui/Card";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  spacing,
} from "../../theme/tokens";

type StatCardProps = {
  label: string;
  value: string;
  helper?: string;
};

export function StatCard({
  label,
  value,
  helper,
}: StatCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={styles.value}>
        {value}
      </Text>

      {helper ? (
        <Text style={styles.helper}>
          {helper}
        </Text>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 132,
  },

  label: {
    color: colors.textSecondary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1,
  },

  value: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: fontWeights.extrabold,
  },

  helper: {
    marginTop: spacing.xs,
    color: colors.textMuted,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.label,
  },
});
