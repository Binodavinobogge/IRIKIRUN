import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import {
  colors,
  componentSizes,
  fontSizes,
  fontWeights,
  letterSpacing,
  opacity,
  radii,
  shadows,
  spacing,
} from "../../theme/tokens";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "ghost";

type ButtonProps = Omit<
  PressableProps,
  "style" | "children"
> & {
  label: string;
  variant?: ButtonVariant;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

const variantStyles = {
  primary: {
    container: {
      backgroundColor: colors.primaryAction,
      borderColor: colors.primaryAction,
    },
    text: {
      color: colors.textInverse,
    },
    loaderColor: colors.textInverse,
  },
  secondary: {
    container: {
      backgroundColor: colors.transparent,
      borderColor: colors.borderOrange,
    },
    text: {
      color: colors.primaryLight,
    },
    loaderColor: colors.primary,
  },
  danger: {
    container: {
      backgroundColor: colors.danger,
      borderColor: colors.danger,
    },
    text: {
      color: colors.white,
    },
    loaderColor: colors.white,
  },
  ghost: {
    container: {
      backgroundColor: colors.transparent,
      borderColor: colors.transparent,
    },
    text: {
      color: colors.primary,
    },
    loaderColor: colors.primary,
  },
} as const;

export function Button({
  label,
  variant = "primary",
  isLoading = false,
  fullWidth = true,
  leftIcon,
  disabled,
  style,
  ...pressableProps
}: ButtonProps) {
  const selectedVariant = variantStyles[variant];
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      {...pressableProps}
      accessibilityRole="button"
      accessibilityState={{
        disabled: isDisabled,
        busy: isLoading,
      }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && styles.primaryGlow,
        selectedVariant.container,
        fullWidth && styles.fullWidth,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={selectedVariant.loaderColor}
        />
      ) : (
        <View style={styles.content}>
          {leftIcon ? (
            <View style={styles.iconContainer}>
              {leftIcon}
            </View>
          ) : null}

          <Text
            numberOfLines={1}
            style={[
              styles.label,
              selectedVariant.text,
            ]}
          >
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: componentSizes.buttonHeight,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
    borderWidth: 1,
    borderRadius: radii.pill,
    overflow: "hidden",
  },

  primaryGlow: {
    ...shadows.orangeGlow,
  },

  fullWidth: {
    alignSelf: "stretch",
  },

  pressed: {
    opacity: opacity.pressed,
    transform: [
      {
        scale: 0.985,
      },
    ],
  },

  disabled: {
    opacity: opacity.disabled,
  },

  content: {
    minHeight: componentSizes.buttonHeight - 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  iconContainer: {
    marginRight: spacing.sm,
  },

  label: {
    fontSize: fontSizes.bodyLarge,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.label,
    textAlign: "center",
  },
});
