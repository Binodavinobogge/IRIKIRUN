import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { supabase } from "../../lib/supabase/client";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  spacing,
} from "../../theme/tokens";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] =
    useState(false);
  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const handleLogin = async () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      Alert.alert(
        "Dati mancanti",
        "Inserisci email e password.",
      );
      return;
    }

    try {
      setIsSubmitting(true);

      const { error } =
        await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        });

      if (error) {
        Alert.alert(
          "Accesso non riuscito",
          error.message,
        );
      }
    } catch {
      Alert.alert(
        "Errore",
        "Si è verificato un errore imprevisto.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View
        pointerEvents="none"
        style={styles.topGlow}
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={
          Platform.OS === "ios" ? "padding" : undefined
        }
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brandHeader}>
            <View style={styles.brandMarkOuter}>
              <View style={styles.brandMark}>
                <Text style={styles.brandMarkText}>
                  IR
                </Text>
              </View>
            </View>

            <View style={styles.brandCopy}>
              <Text style={styles.brandName}>
                IRIKI
                <Text style={styles.brandNumber}>
                  100
                </Text>
              </Text>

              <Text style={styles.brandTagline}>
                AFFRONTA IL DESERTO
              </Text>
            </View>
          </View>

          <View style={styles.hero}>
            <View style={styles.heroEyebrowRow}>
              <View style={styles.heroLine} />

              <Text style={styles.heroEyebrow}>
                ATHLETE ACCESS
              </Text>
            </View>

            <Text style={styles.heroTitle}>
              Ogni chilometro{"\n"}
              <Text style={styles.heroTitleAccent}>
                è una storia.
              </Text>
            </Text>

            <Text style={styles.heroDescription}>
              Accedi al tuo spazio atleta, registra o carica le tue corse.
            </Text>
          </View>

          <View style={styles.loginCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardEyebrow}>
                  AREA RISERVATA
                </Text>

                <Text style={styles.cardTitle}>
                  Bentornato
                </Text>
              </View>

              <View style={styles.secureBadge}>
                <Ionicons
                  name="shield-checkmark"
                  size={15}
                  color={colors.primary}
                />

                <Text style={styles.secureBadgeText}>
                  SICURO
                </Text>
              </View>
            </View>

            <Text style={styles.cardDescription}>
              Inserisci le credenziali del tuo account.
            </Text>

            <View style={styles.form}>
              <View style={styles.field}>
                <Text style={styles.label}>
                  EMAIL
                </Text>

                <View style={styles.inputContainer}>
                  <View style={styles.inputIcon}>
                    <Ionicons
                      name="mail-outline"
                      size={19}
                      color={colors.primary}
                    />
                  </View>

                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="nome@email.it"
                    placeholderTextColor={colors.textMuted}
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    returnKeyType="next"
                    textContentType="emailAddress"
                    selectionColor={colors.primary}
                    editable={!isSubmitting}
                    style={styles.input}
                  />
                </View>
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>
                  PASSWORD
                </Text>

                <View style={styles.inputContainer}>
                  <View style={styles.inputIcon}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={19}
                      color={colors.primary}
                    />
                  </View>

                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Inserisci la password"
                    placeholderTextColor={colors.textMuted}
                    autoCapitalize="none"
                    autoCorrect={false}
                    secureTextEntry={!isPasswordVisible}
                    textContentType="password"
                    returnKeyType="go"
                    selectionColor={colors.primary}
                    editable={!isSubmitting}
                    onSubmitEditing={() => {
                      void handleLogin();
                    }}
                    style={styles.input}
                  />

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={
                      isPasswordVisible
                        ? "Nascondi password"
                        : "Mostra password"
                    }
                    hitSlop={10}
                    onPress={() => {
                      setIsPasswordVisible(
                        (currentValue) => !currentValue,
                      );
                    }}
                    style={({ pressed }) => [
                      styles.visibilityButton,
                      pressed && styles.visibilityButtonPressed,
                    ]}
                  >
                    <Ionicons
                      name={
                        isPasswordVisible
                          ? "eye-off-outline"
                          : "eye-outline"
                      }
                      size={20}
                      color={colors.textSecondary}
                    />
                  </Pressable>
                </View>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Accedi a IrikiRun"
                accessibilityState={{
                  disabled: isSubmitting,
                  busy: isSubmitting,
                }}
                onPress={() => {
                  void handleLogin();
                }}
                disabled={isSubmitting}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.buttonPressed,
                  isSubmitting && styles.buttonDisabled,
                ]}
              >
                {isSubmitting ? (
                  <ActivityIndicator
                    color={colors.background}
                  />
                ) : (
                  <>
                    <Text style={styles.primaryButtonText}>
                      Entra nell’esperienza
                    </Text>

                    <View style={styles.buttonArrow}>
                      <Ionicons
                        name="arrow-forward"
                        size={19}
                        color={colors.background}
                      />
                    </View>
                  </>
                )}
              </Pressable>
            </View>

            <View style={styles.registrationArea}>
              <View style={styles.registrationDivider}>
                <View style={styles.dividerLine} />

                <Text style={styles.dividerText}>
                  NUOVO ATLETA?
                </Text>

                <View style={styles.dividerLine} />
              </View>

              <View style={styles.footer}>
                <Text style={styles.footerText}>
                
                </Text>

                <Link href="/register" asChild>
                  <Pressable
                    accessibilityRole="link"
                    accessibilityLabel="Crea un nuovo account"
                    style={({ pressed }) => [
                      styles.registerButton,
                      pressed && styles.registerButtonPressed,
                    ]}
                  >
                    <Text style={styles.registerButtonText}>
                      Crea un profilo
                    </Text>
                  </Pressable>
                </Link>
              </View>
            </View>
          </View>

          <View style={styles.securityNote}>
            <Ionicons
              name="lock-closed"
              size={13}
              color={colors.textMuted}
            />

            <Text style={styles.securityNoteText}>
              Accesso protetto e dati gestiti in modo sicuro
            </Text>
          </View>

          <Text style={styles.footerBrand}>
                       IRIKIRUN
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: colors.background,
  },

  keyboardView: {
    flex: 1,
  },

  topGlow: {
    position: "absolute",
    top: -180,
    right: -170,
    width: 390,
    height: 390,
    borderRadius: 195,
    backgroundColor: colors.primaryMuted,
    opacity: 0.9,
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },

  brandHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xxl,
  },

  brandMarkOuter: {
    width: 62,
    height: 62,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 21,
    backgroundColor: colors.primaryMuted,
    transform: [{ rotate: "5deg" }],
  },

  brandMark: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: colors.primary,
    transform: [{ rotate: "-5deg" }],
  },

  brandMarkText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: fontWeights.extrabold,
    letterSpacing: -0.8,
  },

  brandCopy: {
    flex: 1,
  },

  brandName: {
    color: colors.text,
    fontSize: 24,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.1,
  },

  brandNumber: {
    color: colors.primary,
  },

  brandTagline: {
    marginTop: 2,
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.45,
  },

  hero: {
    marginBottom: spacing.xxl,
  },

  heroEyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  heroLine: {
    width: 27,
    height: 3,
    marginRight: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },

  heroEyebrow: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.35,
  },

  heroTitle: {
    marginTop: spacing.md,
    color: colors.text,
    fontSize: 39,
    lineHeight: 44,
    fontWeight: fontWeights.extrabold,
    letterSpacing: -1.4,
  },

  heroTitleAccent: {
    color: colors.primary,
  },

  heroDescription: {
    maxWidth: 520,
    marginTop: spacing.md,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
  },

  heroStats: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: 20,
    backgroundColor: colors.surface,
  },

  heroStat: {
    flex: 1,
    alignItems: "center",
  },

  heroStatValue: {
    color: colors.text,
    fontSize: 22,
    lineHeight: 26,
    fontWeight: fontWeights.extrabold,
  },

  heroStatLabel: {
    marginTop: 3,
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.7,
    textAlign: "center",
  },

  heroStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.surfaceMuted,
  },

  loginCard: {
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: 28,
    backgroundColor: colors.surfaceElevated,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 16,
    },
    shadowOpacity: 0.18,
    shadowRadius: 28,
    elevation: 12,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  cardEyebrow: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.2,
  },

  cardTitle: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: 27,
    lineHeight: 32,
    fontWeight: fontWeights.extrabold,
    letterSpacing: -0.7,
  },

  secureBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: spacing.md,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: colors.primaryMuted,
  },

  secureBadgeText: {
    marginLeft: 5,
    color: colors.primary,
    fontSize: 9,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.7,
  },

  cardDescription: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
  },

  form: {
    marginTop: spacing.xl,
  },

  field: {
    marginBottom: spacing.lg,
  },

  label: {
    marginBottom: spacing.sm,
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1,
  },

  inputContainer: {
    minHeight: 60,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },

  inputIcon: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.xs,
    borderRadius: 13,
    backgroundColor: colors.primaryMuted,
  },

  input: {
    flex: 1,
    minHeight: 58,
    paddingHorizontal: spacing.sm,
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.bold,
  },

  visibilityButton: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
  },

  visibilityButtonPressed: {
    backgroundColor: colors.surfaceMuted,
  },

  primaryButton: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xs,
    paddingHorizontal: spacing.lg,
    borderRadius: 20,
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },

  primaryButtonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: fontWeights.extrabold,
  },

  buttonArrow: {
    position: "absolute",
    right: spacing.lg,
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 17,
    backgroundColor: "rgba(0, 0, 0, 0.12)",
  },

  buttonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },

  buttonDisabled: {
    opacity: 0.55,
  },

  registrationArea: {
    marginTop: spacing.xl,
  },

  registrationDivider: {
    flexDirection: "row",
    alignItems: "center",
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.surfaceMuted,
  },

  dividerText: {
    marginHorizontal: spacing.md,
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1,
  },

  footer: {
    alignItems: "center",
    marginTop: spacing.lg,
  },

  footerText: {
    color: colors.textSecondary,
    fontSize: fontSizes.body,
  },

  registerButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 999,
  },

  registerButtonPressed: {
    backgroundColor: colors.primaryMuted,
  },

  registerButtonText: {
    marginRight: spacing.xs,
    color: colors.primary,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.extrabold,
  },

  securityNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xl,
  },

  securityNoteText: {
    marginLeft: spacing.xs,
    color: colors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },

  footerBrand: {
    marginTop: spacing.lg,
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.25,
    textAlign: "center",
  },
});
