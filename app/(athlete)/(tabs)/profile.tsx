import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { supabase } from "../../../lib/supabase/client";
import { useAuthStore } from "../../../stores/authStore";
import {
  colors,
  fontSizes,
  fontWeights,
  letterSpacing,
  lineHeights,
  radii,
  spacing,
} from "../../../theme/tokens";

function getInitials(fullName: string) {
  const initials = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return initials || "IR";
}

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const role = useAuthStore((state) => state.role);

  const [isSigningOut, setIsSigningOut] = useState(false);

  const fullName =
    typeof user?.user_metadata?.full_name === "string" &&
    user.user_metadata.full_name.trim().length > 0
      ? user.user_metadata.full_name.trim()
      : "Atleta IrikiRun";

  const email = user?.email ?? "Email non disponibile";

  const initials = useMemo(
    () => getInitials(fullName),
    [fullName],
  );

  const roleLabel =
    role === "admin" ? "Amministratore" : "Atleta";

  const memberSince = useMemo(() => {
    if (!user?.created_at) {
      return "Data non disponibile";
    }

    const date = new Date(user.created_at);

    if (Number.isNaN(date.getTime())) {
      return "Data non disponibile";
    }

    return new Intl.DateTimeFormat("it-IT", {
      month: "long",
      year: "numeric",
    }).format(date);
  }, [user?.created_at]);

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      const { error } = await supabase.auth.signOut();

      if (error) {
        Alert.alert(
          "Logout non riuscito",
          error.message,
        );
      }
    } catch {
      Alert.alert(
        "Errore",
        "Non è stato possibile uscire dall'account.",
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  const confirmSignOut = () => {
    Alert.alert(
      "Esci da IrikiRun",
      "Vuoi davvero terminare la sessione su questo dispositivo?",
      [
        {
          text: "Annulla",
          style: "cancel",
        },
        {
          text: "Esci",
          style: "destructive",
          onPress: () => {
            void handleSignOut();
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View
        pointerEvents="none"
        style={styles.ambientGlow}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.eyebrowRow}>
            <View style={styles.eyebrowLine} />

            <Text style={styles.eyebrow}>
              PROFILO ATLETA
            </Text>
          </View>

          <Text style={styles.title}>
            La tua identità Iriki
          </Text>

          <Text style={styles.subtitle}>
            Gestisci il tuo account e controlla le informazioni
            associate alla partecipazione.
          </Text>
        </View>

        <View style={styles.identityCard}>
          <View style={styles.identityAccent} />

          <View style={styles.identityTop}>
            <View style={styles.avatarOuter}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {initials}
                </Text>
              </View>

              <View style={styles.onlineIndicator} />
            </View>

            <View style={styles.roleBadge}>
              <View style={styles.roleDot} />

              <Text style={styles.roleText}>
                {roleLabel.toUpperCase()}
              </Text>
            </View>
          </View>

          <Text style={styles.name}>
            {fullName}
          </Text>

          <Text style={styles.email}>
            {email}
          </Text>

          <View style={styles.identityDivider} />

          <View style={styles.memberRow}>
            <View>
              <Text style={styles.memberLabel}>
                MEMBRO DAL
              </Text>

              <Text style={styles.memberValue}>
                {memberSince}
              </Text>
            </View>

            <View style={styles.accountStatus}>
              <View style={styles.accountStatusDot} />

              <Text style={styles.accountStatusText}>
                Account attivo
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionEyebrow}>
            INFORMAZIONI ACCOUNT
          </Text>

          <Text style={styles.sectionTitle}>
            Dettagli personali
          </Text>
        </View>

        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Text style={styles.detailIconText}>
                @
              </Text>
            </View>

            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>
                Indirizzo email
              </Text>

              <Text
                style={styles.detailValue}
                numberOfLines={1}
              >
                {email}
              </Text>
            </View>
          </View>

          <View style={styles.separator} />

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Text style={styles.detailIconText}>
                ID
              </Text>
            </View>

            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>
                Ruolo nell'app
              </Text>

              <Text style={styles.detailValue}>
                {roleLabel}
              </Text>
            </View>

            <View style={styles.valueBadge}>
              <Text style={styles.valueBadgeText}>
                ATTIVO
              </Text>
            </View>
          </View>

          <View style={styles.separator} />

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Text style={styles.detailIconText}>
                100
              </Text>
            </View>

            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>
                Percorso
              </Text>

              <Text style={styles.detailValue}>
                Iriki 100
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.securityCard}>
          <View style={styles.securityIcon}>
            <Text style={styles.securityIconText}>
              ✓
            </Text>
          </View>

          <View style={styles.securityContent}>
            <Text style={styles.securityTitle}>
              Sessione protetta
            </Text>

            <Text style={styles.securityText}>
              Il tuo accesso è gestito in modo sicuro. Usa il logout
              quando accedi da un dispositivo condiviso.
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Esci dall'account"
          accessibilityState={{
            disabled: isSigningOut,
          }}
          onPress={confirmSignOut}
          disabled={isSigningOut}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.logoutButtonPressed,
            isSigningOut && styles.logoutButtonDisabled,
          ]}
        >
          {isSigningOut ? (
            <ActivityIndicator color={colors.dangerText} />
          ) : (
            <>
              <View style={styles.logoutIcon}>
                <Text style={styles.logoutIconText}>
                  →
                </Text>
              </View>

              <View style={styles.logoutContent}>
                <Text style={styles.logoutTitle}>
                  Esci dall’account
                </Text>

                <Text style={styles.logoutDescription}>
                  Termina la sessione su questo dispositivo
                </Text>
              </View>

              <Text style={styles.logoutArrow}>
                ›
              </Text>
            </>
          )}
        </Pressable>

        <Text style={styles.footer}>
          IRIKIRUN · ATHLETE EXPERIENCE
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: colors.background,
  },

  ambientGlow: {
    position: "absolute",
    top: -170,
    right: -170,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: colors.primaryMuted,
    opacity: 0.85,
  },

  content: {
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.screenBottom,
  },

  header: {
    marginBottom: spacing.xl,
  },

  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  eyebrowLine: {
    width: 26,
    height: 3,
    marginRight: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },

  eyebrow: {
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  title: {
    marginTop: spacing.md,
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
    fontSize: fontSizes.body,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodyLarge,
  },

  identityCard: {
    position: "relative",
    overflow: "hidden",
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.surfaceOrange,
    borderRadius: radii.hero,
    backgroundColor: colors.surfaceElevated,
  },

  identityAccent: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 110,
    height: 7,
    borderBottomLeftRadius: radii.pill,
    backgroundColor: colors.primary,
  },

  identityTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  avatarOuter: {
    position: "relative",
    width: 94,
    height: 94,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.surfaceOrange,
    borderRadius: 47,
    backgroundColor: colors.primaryMuted,
  },

  avatar: {
    width: 78,
    height: 78,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 39,
    backgroundColor: colors.primary,
  },

  avatarText: {
    color: colors.background,
    fontSize: 26,
    fontWeight: fontWeights.black,
    letterSpacing: letterSpacing.tight,
  },

  onlineIndicator: {
    position: "absolute",
    right: 3,
    bottom: 8,
    width: 17,
    height: 17,
    borderWidth: 3,
    borderColor: colors.surfaceElevated,
    borderRadius: radii.pill,
    backgroundColor: colors.successText,
  },

  roleBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.primaryMuted,
  },

  roleDot: {
    width: 7,
    height: 7,
    marginRight: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },

  roleText: {
    color: colors.primary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.8,
  },

  name: {
    marginTop: spacing.lg,
    color: colors.text,
    fontSize: 28,
    fontWeight: fontWeights.black,
    lineHeight: 34,
    letterSpacing: letterSpacing.tight,
  },

  email: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.body,
  },

  identityDivider: {
    height: 1,
    marginVertical: spacing.lg,
    backgroundColor: colors.surfaceMuted,
  },

  memberRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  memberLabel: {
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.9,
  },

  memberValue: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.bold,
    textTransform: "capitalize",
  },

  accountStatus: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: spacing.md,
  },

  accountStatusDot: {
    width: 8,
    height: 8,
    marginRight: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.successText,
  },

  accountStatusText: {
    color: colors.successText,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
  },

  sectionHeader: {
    marginTop: spacing.xxl,
    marginBottom: spacing.lg,
  },

  sectionEyebrow: {
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  sectionTitle: {
    marginTop: spacing.xxs,
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.black,
    lineHeight: lineHeights.sectionTitle,
  },

  detailsCard: {
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: radii.hero,
    backgroundColor: colors.surface,
  },

  detailRow: {
    minHeight: 88,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
  },

  detailIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: colors.primaryMuted,
  },

  detailIconText: {
    color: colors.primary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.black,
  },

  detailContent: {
    flex: 1,
  },

  detailLabel: {
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.bold,
  },

  detailValue: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.extrabold,
  },

  valueBadge: {
    marginLeft: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    backgroundColor: colors.successBackground,
  },

  valueBadgeText: {
    color: colors.successText,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.6,
  },

  separator: {
    height: 1,
    backgroundColor: colors.surfaceMuted,
  },

  securityCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: spacing.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.surfaceOrange,
    borderRadius: radii.lg,
    backgroundColor: colors.primaryMuted,
  },

  securityIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.pill,
  },

  securityIconText: {
    color: colors.primary,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.black,
  },

  securityContent: {
    flex: 1,
  },

  securityTitle: {
    color: colors.primary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.bodySmall,
  },

  securityText: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.body,
  },

  logoutButton: {
    minHeight: 80,
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.dangerText,
    borderRadius: radii.lg,
    backgroundColor: colors.dangerBackground,
  },

  logoutButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },

  logoutButtonDisabled: {
    opacity: 0.55,
  },

  logoutIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.dangerText,
    borderRadius: radii.pill,
  },

  logoutIconText: {
    color: colors.dangerText,
    fontSize: 20,
    fontWeight: fontWeights.black,
    transform: [{ rotate: "180deg" }],
  },

  logoutContent: {
    flex: 1,
  },

  logoutTitle: {
    color: colors.dangerText,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.extrabold,
  },

  logoutDescription: {
    marginTop: spacing.xxs,
    color: colors.textSecondary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.regular,
  },

  logoutArrow: {
    marginLeft: spacing.md,
    color: colors.dangerText,
    fontSize: 28,
    fontWeight: fontWeights.bold,
  },

  footer: {
    marginTop: spacing.xxl,
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.2,
    textAlign: "center",
  },
});
