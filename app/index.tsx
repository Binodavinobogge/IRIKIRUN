import { useEffect, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuthStore } from "../stores/authStore";
import {
  colors,
  fontWeights,
  spacing,
} from "../theme/tokens";

const MINIMUM_SPLASH_DURATION = 2200;

export default function SplashScreen() {
  const status = useAuthStore((state) => state.status);
  const role = useAuthStore((state) => state.role);

  const [minimumTimeElapsed, setMinimumTimeElapsed] =
    useState(false);

  const entranceAnimation = useRef(
    new Animated.Value(0),
  ).current;

  const pulseAnimation = useRef(
    new Animated.Value(0),
  ).current;

  const progressAnimation = useRef(
    new Animated.Value(0),
  ).current;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setMinimumTimeElapsed(true);
    }, MINIMUM_SPLASH_DURATION);

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(entranceAnimation, {
        toValue: 1,
        duration: 850,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),

      Animated.timing(progressAnimation, {
        toValue: 1,
        duration: MINIMUM_SPLASH_DURATION,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start();

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnimation, {
          toValue: 1,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(pulseAnimation, {
          toValue: 0,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    pulseLoop.start();

    return () => {
      pulseLoop.stop();
    };
  }, [
    entranceAnimation,
    progressAnimation,
    pulseAnimation,
  ]);

  useEffect(() => {
    if (
      !minimumTimeElapsed ||
      status === "initializing"
    ) {
      return;
    }

    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }

    if (role === "admin") {
      router.replace("/admin-dashboard");
      return;
    }

    router.replace("/dashboard");
  }, [minimumTimeElapsed, role, status]);

  const contentTranslateY =
    entranceAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [24, 0],
    });

  const contentOpacity =
    entranceAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    });

  const pulseScale = pulseAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.07],
  });

  const pulseOpacity = pulseAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.24, 0.08],
  });

  const progressWidth =
    progressAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: ["8%", "100%"],
    });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View
        pointerEvents="none"
        style={styles.topGlow}
      />

      <View
        pointerEvents="none"
        style={styles.bottomGlow}
      />

      <View style={styles.container}>
        <View style={styles.topBar}>
          <View style={styles.topBarLine} />

          <Text style={styles.topBarText}>
            DESERT ULTRA EXPERIENCE
          </Text>

          <View style={styles.topBarLine} />
        </View>

        <Animated.View
          style={[
            styles.content,
            {
              opacity: contentOpacity,
              transform: [
                {
                  translateY: contentTranslateY,
                },
              ],
            },
          ]}
        >
          <View style={styles.logoArea}>
            <Animated.View
              pointerEvents="none"
              style={[
                styles.logoPulse,
                {
                  opacity: pulseOpacity,
                  transform: [{ scale: pulseScale }],
                },
              ]}
            />

            <View style={styles.logoFrame}>
              <View style={styles.logoMark}>
                <Text style={styles.logoMarkText}>
                  IR
                </Text>
              </View>
            </View>

            <View style={styles.routeBadge}>
              <Ionicons
                name="navigate"
                size={15}
                color={colors.background}
              />
            </View>
          </View>

          <View style={styles.brand}>
            <Text style={styles.brandName}>
              IRIKI
              <Text style={styles.brandNumber}>
                100
              </Text>
            </Text>

            <Text style={styles.brandLabel}>
              ATLETI DEL DESERTO
            </Text>
          </View>

          <View style={styles.message}>
            <Text style={styles.messageEyebrow}>
              LA GARA COMINCIA QUI
            </Text>

            <Text style={styles.messageTitle}>
              Corri oltre{"\n"}
              <Text style={styles.messageTitleAccent}>
                ogni limite.
              </Text>
            </Text>

            <Text style={styles.messageDescription}>
              Ogni passo, ogni chilometro, ogni traguardo.
              Il deserto è pronto.
            </Text>
          </View>

          <View style={styles.distanceCard}>
            <View style={styles.distanceIcon}>
              <Ionicons
                name="footsteps-outline"
                size={20}
                color={colors.primary}
              />
            </View>

            <View style={styles.distanceCopy}>
              <Text style={styles.distanceLabel}>
                SPINGITI OLTRE I TUOI LIMITI
              </Text>

              <Text style={styles.distanceValue}>
                
              </Text>
            </View>

            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />

              <Text style={styles.liveText}>
                READY
              </Text>
            </View>
          </View>
        </Animated.View>

        <View style={styles.loadingArea}>
          <View style={styles.progressTrack}>
            <Animated.View
              style={[
                styles.progressBar,
                {
                  width: progressWidth,
                },
              ]}
            />
          </View>

          <View style={styles.loadingRow}>
            <Text style={styles.loadingText}>
              PREPARAZIONE ESPERIENZA
            </Text>

            <View style={styles.loadingDots}>
              <Animated.View
                style={[
                  styles.loadingDot,
                  {
                    opacity: pulseAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.3, 1],
                    }),
                  },
                ]}
              />

              <Animated.View
                style={[
                  styles.loadingDot,
                  {
                    opacity: pulseAnimation.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0.3, 1, 0.3],
                    }),
                  },
                ]}
              />

              <Animated.View
                style={[
                  styles.loadingDot,
                  {
                    opacity: pulseAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 0.3],
                    }),
                  },
                ]}
              />
            </View>
          </View>
        </View>

        <Text style={styles.footer}>
          IRIKIRUN
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: colors.background,
  },

  topGlow: {
    position: "absolute",
    top: -220,
    right: -170,
    width: 430,
    height: 430,
    borderRadius: 215,
    backgroundColor: colors.primaryMuted,
    opacity: 0.85,
  },

  bottomGlow: {
    position: "absolute",
    bottom: -250,
    left: -230,
    width: 460,
    height: 460,
    borderRadius: 230,
    backgroundColor: colors.primaryMuted,
    opacity: 0.45,
  },

  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
  },

  topBarLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.surfaceMuted,
  },

  topBarText: {
    marginHorizontal: spacing.md,
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.4,
  },

  content: {
    alignItems: "center",
  },

  logoArea: {
    width: 132,
    height: 132,
    alignItems: "center",
    justifyContent: "center",
  },

  logoPulse: {
    position: "absolute",
    width: 132,
    height: 132,
    borderRadius: 42,
    backgroundColor: colors.primary,
  },

  logoFrame: {
    width: 106,
    height: 106,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 34,
    backgroundColor: colors.primaryMuted,
    transform: [{ rotate: "7deg" }],
  },

  logoMark: {
    width: 82,
    height: 82,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 27,
    backgroundColor: colors.primary,
    transform: [{ rotate: "-7deg" }],
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.3,
    shadowRadius: 22,
    elevation: 12,
  },

  logoMarkText: {
    color: colors.background,
    fontSize: 28,
    fontWeight: fontWeights.extrabold,
    letterSpacing: -1.2,
  },

  routeBadge: {
    position: "absolute",
    right: 5,
    bottom: 8,
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: colors.background,
    borderRadius: 18,
    backgroundColor: colors.primary,
  },

  brand: {
    alignItems: "center",
    marginTop: spacing.lg,
  },

  brandName: {
    color: colors.text,
    fontSize: 38,
    lineHeight: 43,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 2,
  },

  brandNumber: {
    color: colors.primary,
  },

  brandLabel: {
    marginTop: 3,
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 2,
  },

  message: {
    alignItems: "center",
    marginTop: spacing.xxl,
  },

  messageEyebrow: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.4,
  },

  messageTitle: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: 35,
    lineHeight: 40,
    fontWeight: fontWeights.extrabold,
    letterSpacing: -1.1,
    textAlign: "center",
  },

  messageTitleAccent: {
    color: colors.primary,
  },

  messageDescription: {
    maxWidth: 320,
    marginTop: spacing.md,
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
  },

  distanceCard: {
    width: "100%",
    maxWidth: 430,
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.xxl,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: 22,
    backgroundColor: colors.surfaceElevated,
  },

  distanceIcon: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: colors.primaryMuted,
  },

  distanceCopy: {
    flex: 1,
    marginLeft: spacing.md,
  },

  distanceLabel: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1,
  },

  distanceValue: {
    marginTop: 2,
    color: colors.text,
    fontSize: 20,
    fontWeight: fontWeights.extrabold,
  },

  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: colors.primaryMuted,
  },

  liveDot: {
    width: 6,
    height: 6,
    marginRight: 5,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },

  liveText: {
    color: colors.primary,
    fontSize: 8,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.8,
  },

  loadingArea: {
    width: "100%",
  },

  progressTrack: {
    height: 4,
    overflow: "hidden",
    borderRadius: 999,
    backgroundColor: colors.surfaceMuted,
  },

  progressBar: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: colors.primary,
  },

  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },

  loadingText: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.1,
  },

  loadingDots: {
    flexDirection: "row",
    alignItems: "center",
  },

  loadingDot: {
    width: 5,
    height: 5,
    marginLeft: 5,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },

  footer: {
    marginTop: spacing.lg,
    color: colors.textMuted,
    fontSize: 8,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.2,
    textAlign: "center",
  },
});
