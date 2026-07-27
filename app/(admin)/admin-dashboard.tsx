import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import type { ComponentProps } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { Screen } from "../../components/ui/Screen";
import { ScreenHeader } from "../../components/ui/ScreenHeader";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  spacing,
} from "../../theme/tokens";

type IconName = ComponentProps<typeof Ionicons>["name"];

type AdminSection = {
  title: string;
  subtitle: string;
  icon: IconName;
  available: boolean;
  onPress?: () => void;
};

type AdminSectionCardProps = AdminSection;

function AdminSectionCard({
  title,
  subtitle,
  icon,
  available,
  onPress,
}: AdminSectionCardProps) {
  const isDisabled = !available || !onPress;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={
        isDisabled
          ? "Funzione non ancora disponibile"
          : subtitle
      }
      accessibilityState={{
        disabled: isDisabled,
      }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.sectionPressable,
        pressed && !isDisabled && styles.sectionPressed,
      ]}
    >
      <Card
        style={[
          styles.sectionCard,
          isDisabled && styles.disabledCard,
        ]}
      >
        <View
          style={[
            styles.iconContainer,
            isDisabled && styles.disabledIconContainer,
          ]}
        >
          <Ionicons
            name={icon}
            size={24}
            color={
              isDisabled
                ? colors.textSecondary
                : colors.primary
            }
          />
        </View>

        <View style={styles.sectionContent}>
          <View style={styles.sectionHeader}>
            <Text
              style={[
                styles.sectionTitle,
                isDisabled && styles.disabledText,
              ]}
            >
              {title}
            </Text>

            <Badge
              label={
                available
                  ? "Disponibile"
                  : "Prossimamente"
              }
              variant={available ? "info" : "neutral"}
            />
          </View>

          <Text
            style={[
              styles.sectionSubtitle,
              isDisabled && styles.disabledText,
            ]}
          >
            {subtitle}
          </Text>

          {available ? (
            <View style={styles.sectionAction}>
              <Text style={styles.sectionActionText}>
                Apri sezione
              </Text>

              <Ionicons
                name="arrow-forward"
                size={18}
                color={colors.primary}
              />
            </View>
          ) : null}
        </View>
      </Card>
    </Pressable>
  );
}

export default function AdminDashboardScreen() {
  const sections: AdminSection[] = [
    {
      title: "Revisioni corse",
      subtitle:
        "Controlla le attività inviate dagli atleti e scegli se approvarle o rifiutarle.",
      icon: "checkmark-done-outline",
      available: true,
      onPress: () => {
        router.push("/reviews");
      },
    },
    {
      title: "Gestione utenti",
      subtitle:
        "Consulta gli account registrati, gestisci i ruoli e verifica lo stato degli atleti.",
      icon: "people-outline",
      available: false,
    },
    {
      title: "Statistiche",
      subtitle:
        "Analizza partecipazione, chilometri registrati e andamento generale della community.",
      icon: "stats-chart-outline",
      available: false,
    },
    {
      title: "Contenuti",
      subtitle:
        "Aggiorna comunicazioni, regolamento e informazioni mostrate all'interno dell'app.",
      icon: "document-text-outline",
      available: false,
    },
    {
      title: "Notifiche",
      subtitle:
        "Invia aggiornamenti e comunicazioni importanti agli utenti registrati.",
      icon: "notifications-outline",
      available: false,
    },
  ];

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Pannello di controllo"
        title="Area amministratore"
        subtitle="Gestisci le attività e supervisiona l'esperienza IrikiRun."
      />

      <Card style={styles.heroCard}>
        <View style={styles.heroTop}>
          <View style={styles.heroIconContainer}>
            <Ionicons
              name="shield-checkmark"
              size={28}
              color={colors.primary}
            />
          </View>

          <Badge
            label="Accesso admin"
            variant="info"
          />
        </View>

        <Text style={styles.heroTitle}>
          Centro di gestione
        </Text>

        <Text style={styles.heroSubtitle}>
          Verifica le attività degli atleti e accedi agli
          strumenti riservati agli amministratori.
        </Text>

        <View style={styles.heroStatus}>
          <View style={styles.statusIndicator} />

          <Text style={styles.statusText}>
            Sistema operativo
          </Text>
        </View>
      </Card>

      <View style={styles.sectionIntro}>
        <View>
          <Text style={styles.sectionEyebrow}>
            STRUMENTI
          </Text>

          <Text style={styles.sectionHeading}>
            Gestione piattaforma
          </Text>
        </View>

        <View style={styles.sectionCount}>
          <Text style={styles.sectionCountText}>
            {sections.length}
          </Text>
        </View>
      </View>

      <View style={styles.sections}>
        {sections.map((section) => (
          <AdminSectionCard
            key={section.title}
            {...section}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    marginBottom: spacing.xxl,
    padding: spacing.xl,
    overflow: "hidden",
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },

  heroIconContainer: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
    backgroundColor: colors.primaryMuted,
  },

  heroTitle: {
    marginTop: spacing.lg,
    color: colors.text,
    fontSize: fontSizes.cardTitle,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.cardTitle,
  },

  heroSubtitle: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
  },

  heroStatus: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.surfaceMuted,
  },

  statusIndicator: {
    width: 8,
    height: 8,
    marginRight: spacing.sm,
    borderRadius: 4,
    backgroundColor: colors.success,
  },

  statusText: {
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.bold,
  },

  sectionIntro: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },

  sectionEyebrow: {
    color: colors.primary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.4,
  },

  sectionHeading: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.sectionTitle,
  },

  sectionCount: {
    minWidth: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: colors.surfaceMuted,
  },

  sectionCountText: {
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.extrabold,
  },

  sections: {
    gap: spacing.md,
  },

  sectionPressable: {
    borderRadius: 24,
  },

  sectionPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },

  sectionCard: {
    flexDirection: "row",
    minHeight: 150,
    padding: spacing.lg,
  },

  disabledCard: {
    backgroundColor: colors.surfaceMuted,
    shadowOpacity: 0,
    elevation: 0,
  },

  iconContainer: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    borderRadius: 16,
    backgroundColor: colors.primaryMuted,
  },

  disabledIconContainer: {
    backgroundColor: colors.background,
  },

  sectionContent: {
    flex: 1,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.sm,
  },

  sectionTitle: {
    flex: 1,
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.sectionTitle,
  },

  sectionSubtitle: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    lineHeight: lineHeights.bodySmall,
  },

  disabledText: {
    color: colors.textSecondary,
  },

  sectionAction: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: spacing.xs,
    marginTop: spacing.md,
  },

  sectionActionText: {
    color: colors.primary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.extrabold,
  },
});
