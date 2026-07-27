import { useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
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

export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");
  const [isPasswordVisible, setIsPasswordVisible] =
    useState(false);
  const [
    isConfirmPasswordVisible,
    setIsConfirmPasswordVisible,
  ] = useState(false);
  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const passwordChecks = useMemo(
    () => ({
      hasMinimumLength: password.length >= 8,
      passwordsMatch:
        confirmPassword.length > 0 &&
        password === confirmPassword,
    }),
    [confirmPassword, password],
  );

  const handleRegister = async () => {
    const normalizedName = fullName.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (
      !normalizedName ||
      !normalizedEmail ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert(
        "Dati mancanti",
        "Compila tutti i campi.",
      );
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Password troppo corta",
        "La password deve contenere almeno 8 caratteri.",
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Password diverse",
        "Le due password non coincidono.",
      );
      return;
    }

    try {
      setIsSubmitting(true);

      const { data, error } =
        await supabase.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            data: {
              full_name: normalizedName,
            },
          },
        });

      if (error) {
        Alert.alert(
          "Registrazione non riuscita",
          error.message,
        );
        return;
      }

      if (!data.session) {
        Alert.alert(
          "Controlla la tua email",
          "Ti abbiamo inviato un link per confermare l'account.",
          [
            {
              text: "Vai al login",
              onPress: () => router.replace("/login"),
            },
          ],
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
                DESERT ULTRA EXPERIENCE
              </Text>
            </View>
          </View>

          <View style={styles.hero}>
            <View style={styles.heroEyebrowRow}>
              <View style={styles.heroLine} />

              <Text style={styles.heroEyebrow}>
                JOIN THE CHALLENGE
              </Text>
            </View>

            <Text style={styles.heroTitle}>
              Il deserto non aspetta.{"\n"}
              <Text style={styles.heroTitleAccent}>
                Inizia ora.
              </Text>
            </Text>

            <Text style={styles.heroDescription}>
              Crea il tuo profilo atleta e registra o carica una nuova corsa
            </Text>

            <View style={styles.journey}>
              <View style={styles.journeyStep}>
                <View style={styles.journeyIcon}>
                  <Ionicons
                    name="person-add-outline"
                    size={18}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.journeyCopy}>
                  <Text style={styles.journeyLabel}>
                    STEP 01
                  </Text>

                  <Text style={styles.journeyTitle}>
                    Crea il profilo
                  </Text>
                </View>
              </View>

              <View style={styles.journeyConnector} />

              <View style={styles.journeyStep}>
                <View style={styles.journeyIcon}>
                  <Ionicons
                    name="footsteps-outline"
                    size={18}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.journeyCopy}>
                  <Text style={styles.journeyLabel}>
                    STEP 02
                  </Text>

                  <Text style={styles.journeyTitle}>
                    Registra le corse
                  </Text>
                </View>
              </View>

              <View style={styles.journeyConnector} />

              <View style={styles.journeyStep}>
                <View style={styles.journeyIcon}>
                  <Ionicons
                    name="flag-outline"
                    size={18}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.journeyCopy}>
                  <Text style={styles.journeyLabel}>
                    STEP 03
                  </Text>

                  <Text style={styles.journeyTitle}>
                    Vinci la gara!
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.registerCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardHeaderCopy}>
                <Text style={styles.cardEyebrow}>
                  PROFILO ATLETA
                </Text>

                <Text style={styles.cardTitle}>
                  Crea il tuo account
                </Text>
              </View>

              <View style={styles.stepBadge}>
                <Text style={styles.stepBadgeNumber}>
                  01
                </Text>

                <Text style={styles.stepBadgeLabel}>
                  START
                </Text>
              </View>
            </View>

            <Text style={styles.cardDescription}>
              Inserisci i tuoi dati per entrare
              nell’esperienza IrikiRun.
            </Text>

            <View style={styles.form}>
              <View style={styles.field}>
                <Text style={styles.label}>
                  NOME E COGNOME
                </Text>

                <View style={styles.inputContainer}>
                  <View style={styles.inputIcon}>
                    <Ionicons
                      name="person-outline"
                      size={19}
                      color={colors.primary}
                    />
                  </View>

                  <TextInput
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Mario Rossi"
                    placeholderTextColor={colors.textMuted}
                    autoCapitalize="words"
                    autoCorrect={false}
                    textContentType="name"
                    returnKeyType="next"
                    selectionColor={colors.primary}
                    editable={!isSubmitting}
                    style={styles.input}
                  />
                </View>
              </View>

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
                    textContentType="emailAddress"
                    returnKeyType="next"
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
                    placeholder="Almeno 8 caratteri"
                    placeholderTextColor={colors.textMuted}
                    autoCapitalize="none"
                    autoCorrect={false}
                    secureTextEntry={!isPasswordVisible}
                    textContentType="newPassword"
                    returnKeyType="next"
                    selectionColor={colors.primary}
                    editable={!isSubmitting}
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
                      pressed &&
                        styles.visibilityButtonPressed,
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

              <View style={styles.field}>
                <Text style={styles.label}>
                  CONFERMA PASSWORD
                </Text>

                <View style={styles.inputContainer}>
                  <View style={styles.inputIcon}>
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={19}
                      color={colors.primary}
                    />
                  </View>

                  <TextInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Ripeti la password"
                    placeholderTextColor={colors.textMuted}
                    autoCapitalize="none"
                    autoCorrect={false}
                    secureTextEntry={
                      !isConfirmPasswordVisible
                    }
                    textContentType="newPassword"
                    returnKeyType="go"
                    selectionColor={colors.primary}
                    editable={!isSubmitting}
                    onSubmitEditing={() => {
                      void handleRegister();
                    }}
                    style={styles.input}
                  />

                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={
                      isConfirmPasswordVisible
                        ? "Nascondi conferma password"
                        : "Mostra conferma password"
                    }
                    hitSlop={10}
                    onPress={() => {
                      setIsConfirmPasswordVisible(
                        (currentValue) => !currentValue,
                      );
                    }}
                    style={({ pressed }) => [
                      styles.visibilityButton,
                      pressed &&
                        styles.visibilityButtonPressed,
                    ]}
                  >
                    <Ionicons
                      name={
                        isConfirmPasswordVisible
                          ? "eye-off-outline"
                          : "eye-outline"
                      }
                      size={20}
                      color={colors.textSecondary}
                    />
                  </Pressable>
                </View>
              </View>

              <View style={styles.passwordRequirements}>
                <PasswordRequirement
                  label="Almeno 8 caratteri"
                  isValid={
                    passwordChecks.hasMinimumLength
                  }
                />

                <PasswordRequirement
                  label="Le password coincidono"
                  isValid={passwordChecks.passwordsMatch}
                />
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Crea account IrikiRun"
                accessibilityState={{
                  disabled: isSubmitting,
                  busy: isSubmitting,
                }}
                onPress={() => {
                  void handleRegister();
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
                      Inizia la sfida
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

            <View style={styles.terms}>
              <Ionicons
                name="shield-checkmark-outline"
                size={15}
                color={colors.textMuted}
              />

              <Text style={styles.termsText}>
                Creando l’account confermi di voler
                partecipare all’esperienza IrikiRun.
              </Text>
            </View>

            <View style={styles.loginArea}>
              <View style={styles.loginDivider}>
                <View style={styles.dividerLine} />

                <Text style={styles.dividerText}>
                  SEI GIÀ DEI NOSTRI?
                </Text>

                <View style={styles.dividerLine} />
              </View>

              <Text style={styles.loginPrompt}>
                Hai già un profilo atleta?
              </Text>

              <Link href="/login" asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel="Vai alla schermata di accesso"
                  style={({ pressed }) => [
                    styles.loginButton,
                    pressed && styles.loginButtonPressed,
                  ]}
                >
                  <Ionicons
                    name="log-in-outline"
                    size={18}
                    color={colors.primary}
                  />

                  <Text style={styles.loginButtonText}>
                    Accedi al tuo account
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>

          <View style={styles.securityNote}>
            <Ionicons
              name="lock-closed"
              size={13}
              color={colors.textMuted}
            />

            <Text style={styles.securityNoteText}>
              Registrazione protetta e dati gestiti in modo
              sicuro
            </Text>
          </View>

          <Text style={styles.footerBrand}>
            IRIKIRUN · ATHLETE EXPERIENCE
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type PasswordRequirementProps = {
  label: string;
  isValid: boolean;
};

function PasswordRequirement({
  label,
  isValid,
}: PasswordRequirementProps) {
  return (
    <View style={styles.requirement}>
      <View
        style={[
          styles.requirementIcon,
          isValid && styles.requirementIconValid,
        ]}
      >
        <Ionicons
          name={isValid ? "checkmark" : "remove"}
          size={12}
          color={
            isValid ? colors.background : colors.textMuted
          }
        />
      </View>

      <Text
        style={[
          styles.requirementText,
          isValid && styles.requirementTextValid,
        ]}
      >
        {label}
      </Text>
    </View>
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
    top: -190,
    right: -180,
    width: 400,
    height: 400,
    borderRadius: 200,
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
    maxWidth: 540,
    marginTop: spacing.md,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
  },

  journey: {
    marginTop: spacing.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: 22,
    backgroundColor: colors.surface,
  },

  journeyStep: {
    flexDirection: "row",
    alignItems: "center",
  },

  journeyIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: colors.primaryMuted,
  },

  journeyCopy: {
    flex: 1,
    marginLeft: spacing.md,
  },

  journeyLabel: {
    color: colors.primary,
    fontSize: 9,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1,
  },

  journeyTitle: {
    marginTop: 2,
    color: colors.text,
    fontSize: 14,
    fontWeight: fontWeights.bold,
  },

  journeyConnector: {
    width: 1,
    height: 18,
    marginVertical: 3,
    marginLeft: 20,
    backgroundColor: colors.surfaceMuted,
  },

  registerCard: {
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

  cardHeaderCopy: {
    flex: 1,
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

  stepBadge: {
    width: 54,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 18,
    backgroundColor: colors.primaryMuted,
  },

  stepBadgeNumber: {
    color: colors.primary,
    fontSize: 17,
    lineHeight: 19,
    fontWeight: fontWeights.extrabold,
  },

  stepBadgeLabel: {
    marginTop: 1,
    color: colors.textMuted,
    fontSize: 7,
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

  passwordRequirements: {
    marginTop: -spacing.xs,
    marginBottom: spacing.lg,
    padding: spacing.md,
    borderRadius: 16,
    backgroundColor: colors.surface,
  },

  requirement: {
    flexDirection: "row",
    alignItems: "center",
  },

  requirementIcon: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: 10,
  },

  requirementIconValid: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },

  requirementText: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 20,
  },

  requirementTextValid: {
    color: colors.textSecondary,
    fontWeight: fontWeights.bold,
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

  terms: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xs,
  },

  termsText: {
    flex: 1,
    marginLeft: spacing.sm,
    color: colors.textMuted,
    fontSize: 11,
    lineHeight: 17,
  },

  loginArea: {
    alignItems: "center",
    marginTop: spacing.xl,
  },

  loginDivider: {
    width: "100%",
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

  loginPrompt: {
    marginTop: spacing.lg,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
  },

  loginButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 999,
  },

  loginButtonPressed: {
    backgroundColor: colors.primaryMuted,
  },

  loginButtonText: {
    marginLeft: spacing.sm,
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
