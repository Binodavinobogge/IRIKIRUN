import type { ReactNode } from "react";
import {
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import {
  colors,
  layout,
  radii,
  shadows,
} from "../../theme/tokens";

type CardVariant =
  | "default"
  | "highlight"
  | "outlined";

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: CardVariant;
};

const variantStyles = {
  default: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },

  highlight: {
    backgroundColor: colors.surfaceOrange,
    borderColor: colors.borderOrange,
  },

  outlined: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
} as const;

export function Card({
  children,
  style,
  variant = "default",
}: CardProps) {
  const selectedVariant =
    variantStyles[variant];

  return (
    <View
      style={[
        styles.card,
        selectedVariant,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: layout.cardPadding,

    borderRadius: radii.hero,

    borderWidth: 1,

    overflow: "hidden",

    ...shadows.card,
  },
});
