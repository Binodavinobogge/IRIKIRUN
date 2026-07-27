import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { StatCard } from "../../../components/dashboard/StatCard";
import { RunCard } from "../../../components/runs/RunCard";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { Screen } from "../../../components/ui/Screen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { SectionTitle } from "../../../components/ui/SectionTitle";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  spacing,
} from "../../../theme/tokens";
import {
  getAthleteDashboard,
  type AthleteDashboard,
} from "../../../services/dashboard";

const TOTAL_COUNTDOWN_DAYS = 30;
const DAYS_REMAINING = 10;

const COUNTDOWN_PROGRESS = Math.min(
  100,
  Math.max(
    0,
    ((TOTAL_COUNTDOWN_DAYS - DAYS_REMAINING) /
      TOTAL_COUNTDOWN_DAYS) *
      100,
  ),
);

function formatPace(paceSecondsPerKm: number | null) {
  if (paceSecondsPerKm === null) {
    return "--:--";
  }

  const minutes = Math.floor(paceSecondsPerKm / 60);
  const seconds = paceSecondsPerKm % 60;

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export default function AthleteDashboardScreen() {
  const [dashboard, setDashboard] =
    useState<AthleteDashboard | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    null,
  );

  const loadDashboard = useCallback(
    async (showInitialLoader = true) => {
      try {
        if (showInitialLoader) {
          setIsLoading(true);
        }

        setErrorMessage(null);

        const data = await getAthleteDashboard();

        setDashboard(data);
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Non è stato possibile caricare il dashboard.";

        setErrorMessage(message);
      } finally {
        if (showInitialLoader) {
          setIsLoading(false);
        }

        setIsRefreshing(false);
      }
    },
    [],
  );

  useFocusEffect(
    useCallback(() => {
      void loadDashboard();
    }, [loadDashboard]),
  );

  const handleRefresh = () => {
    setIsRefreshing(true);
    void loadDashboard(false);
  };

  const handleRetry = () => {
    void loadDashboard();
  };

  const handleAddRun = () => {
    router.push("/run");
  };

  const handleOpenHistory = () => {
    router.push("/runs");
  };

  if (isLoading) {
    return (
      <Screen
        scroll={false}
        contentContainerStyle={styles.loadingContainer}
      >
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

        <Text style={styles.loadingText}>
          Caricamento del dashboard...
        </Text>
      </Screen>
    );
  }

  return (
    <Screen
      refreshing={isRefreshing}
      onRefresh={handleRefresh}
    >
      <ScreenHeader
        eyebrow="La tua esperienza"
        title="Dashboard"
        subtitle="Preparati, partecipa e mettiti alla prova."
      />

      {errorMessage ? (
        <Card style={styles.errorCard}>
          <Text style={styles.errorTitle}>
            Errore di caricamento
          </Text>

          <Text style={styles.errorText}>
            {errorMessage}
          </Text>

          <Button
            label="Riprova"
            variant="danger"
            fullWidth={false}
            onPress={handleRetry}
            style={styles.retryButton}
          />
        </Card>
      ) : null}

      {dashboard ? (
        <>
          <Card style={styles.countdownCard}>
            <View style={styles.countdownHeader}>
              <View>
                <Text style={styles.countdownEyebrow}>
                  IRIKIRUN EXPERIENCE
                </Text>

                <Text style={styles.countdownTitle}>
                  L'esperienza si avvicina
                </Text>
              </View>

              <View style={styles.countdownBadge}>
                <Text style={styles.countdownBadgeText}>
                  COUNTDOWN
                </Text>
              </View>
            </View>

            <View style={styles.countdownContent}>
              <Text style={styles.countdownHelper}>
                Mancano
              </Text>

              <View style={styles.countdownValueRow}>
                <Text style={styles.countdownValue}>
                  {DAYS_REMAINING}
                </Text>

                <View style={styles.countdownUnitContainer}>
                  <Text style={styles.countdownUnit}>
                    GIORNI
                  </Text>

                  <Text style={styles.countdownUnitHelper}>
                    alla partenza
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.progressSection}>
              <View style={styles.progressLabels}>
                <Text style={styles.progressLabel}>
                  Il tuo viaggio verso IrikiRun
                </Text>

                <Text style={styles.progressPercentage}>
                  {Math.round(COUNTDOWN_PROGRESS)}%
                </Text>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${COUNTDOWN_PROGRESS}%`,
                    },
                  ]}
                />
              </View>

              <View style={styles.progressFooter}>
                <Text style={styles.progressFooterText}>
                  Preparazione
                </Text>

                <Text style={styles.progressFooterText}>
                  Partenza
                </Text>
              </View>
            </View>

            <Text style={styles.countdownMessage}>
              Continua ad allenarti e preparati a vivere
              un'esperienza unica.
            </Text>
          </Card>

          <View style={styles.statsRow}>
            <StatCard
              label="CORSE"
              value={String(
                dashboard.validatedRunsCount,
              )}
              helper="Attività validate"
            />

            <StatCard
              label="PASSO MEDIO"
              value={formatPace(
                dashboard.averagePaceSecondsPerKm,
              )}
              helper="min/km"
            />
          </View>

          <View style={styles.statsRow}>
            <StatCard
              label="IN REVISIONE"
              value={String(
                dashboard.runsInReviewCount,
              )}
              helper="In attesa di controllo"
            />
          </View>

          <View style={styles.section}>
            <SectionTitle
              title="Ultima attività"
              subtitle="La corsa inserita più recentemente."
            />

            {dashboard.latestRun ? (
              <RunCard run={dashboard.latestRun} />
            ) : (
              <Card>
                <Text style={styles.emptyTitle}>
                  Nessuna attività
                </Text>

                <Text style={styles.emptyText}>
                  Inserisci la tua prima corsa per iniziare
                  il tuo percorso.
                </Text>
              </Card>
            )}
          </View>

          <View style={styles.actions}>
            <Button
              label="Aggiungi una corsa"
              onPress={handleAddRun}
            />

            <Button
              label="Vedi storico"
              variant="secondary"
              onPress={handleOpenHistory}
            />
          </View>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    marginTop: spacing.md,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
  },

  errorCard: {
    marginBottom: spacing.xl,
    backgroundColor: colors.dangerBackground,
    borderColor: colors.dangerBackground,
  },

  errorTitle: {
    color: colors.dangerText,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.extrabold,
  },

  errorText: {
    marginTop: spacing.xs,
    color: colors.dangerText,
    fontSize: fontSizes.bodySmall,
    lineHeight: lineHeights.bodySmall,
  },

  retryButton: {
    alignSelf: "flex-start",
    marginTop: spacing.md,
  },

  countdownCard: {
    overflow: "hidden",
    backgroundColor: colors.primaryLight,
    borderColor: colors.primaryLight,
  },

  countdownHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.md,
  },

  countdownEyebrow: {
    color: colors.primary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.2,
  },

  countdownTitle: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: fontSizes.subtitle,
    lineHeight: lineHeights.subtitle,
    fontWeight: fontWeights.extrabold,
  },

  countdownBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },

  countdownBadgeText: {
    color: colors.surface,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.8,
  },

  countdownContent: {
    marginTop: spacing.xl,
  },

  countdownHelper: {
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    lineHeight: lineHeights.bodySmall,
  },

  countdownValueRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.xs,
  },

  countdownValue: {
    color: colors.text,
    fontSize: fontSizes.hero,
    lineHeight: lineHeights.hero,
    fontWeight: fontWeights.extrabold,
  },

  countdownUnitContainer: {
    marginLeft: spacing.sm,
  },

  countdownUnit: {
    color: colors.primary,
    fontSize: fontSizes.subtitle,
    lineHeight: lineHeights.subtitle,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1,
  },

  countdownUnitHelper: {
    color: colors.textSecondary,
    fontSize: fontSizes.caption,
    lineHeight: lineHeights.caption,
  },

  progressSection: {
    marginTop: spacing.xl,
  },

  progressLabels: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },

  progressLabel: {
    flex: 1,
    color: colors.text,
    fontSize: fontSizes.bodySmall,
    lineHeight: lineHeights.bodySmall,
    fontWeight: fontWeights.bold,
  },

  progressPercentage: {
    marginLeft: spacing.sm,
    color: colors.primary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.extrabold,
  },

  progressTrack: {
    height: 10,
    overflow: "hidden",
    borderRadius: 999,
    backgroundColor: colors.surface,
  },

  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: colors.primary,
  },

  progressFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.xs,
  },

  progressFooterText: {
    color: colors.textSecondary,
    fontSize: fontSizes.caption,
    lineHeight: lineHeights.caption,
  },

  countdownMessage: {
    marginTop: spacing.lg,
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    lineHeight: lineHeights.bodySmall,
  },

  statsRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.md,
  },

  section: {
    marginTop: spacing.xxl,
  },

  emptyTitle: {
    color: colors.text,
    fontSize: fontSizes.subtitle,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.subtitle,
  },

  emptyText: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
  },

  actions: {
    gap: spacing.sm,
    marginTop: spacing.xxl,
  },
});
