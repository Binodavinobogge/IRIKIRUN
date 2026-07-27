import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { RunCard } from "../../../components/runs/RunCard";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { Screen } from "../../../components/ui/Screen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import {
  colors,
  fontSizes,
  fontWeights,
  letterSpacing,
  lineHeights,
  radii,
  spacing,
} from "../../../theme/tokens";
import { getMyRuns } from "../../../services/runs";
import type { Run } from "../../../types/run";

export default function RunsScreen() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    null,
  );

  const loadRuns = useCallback(
    async (showInitialLoader = true) => {
      try {
        if (showInitialLoader) {
          setIsLoading(true);
        }

        setErrorMessage(null);

        const data = await getMyRuns();

        setRuns(data);
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Non è stato possibile caricare le corse.";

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
      void loadRuns();
    }, [loadRuns]),
  );

  const handleRefresh = () => {
    setIsRefreshing(true);
    void loadRuns(false);
  };

  const handleRetry = () => {
    void loadRuns();
  };

  const handleAddRun = () => {
    router.push("/run");
  };

  if (isLoading) {
    return (
      <Screen
        scroll={false}
        contentContainerStyle={styles.loadingContainer}
      >
        <View style={styles.loadingIndicatorContainer}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />
        </View>

        <Text style={styles.loadingEyebrow}>
          IRIKI 100
        </Text>

        <Text style={styles.loadingTitle}>
          Prepariamo il tuo storico
        </Text>

        <Text style={styles.loadingText}>
          Stiamo recuperando le attività e il loro stato di
          validazione.
        </Text>
      </Screen>
    );
  }

  return (
    <Screen
      scroll={false}
      noHorizontalPadding
      noTopPadding
      noBottomPadding
    >
      <FlatList
        data={runs}
        keyExtractor={(run) => run.id}
        renderItem={({ item }) => (
          <RunCard run={item} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          runs.length === 0 && styles.emptyContent,
        ]}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
            progressBackgroundColor={colors.surface}
          />
        }
        ListHeaderComponent={
          <View>
            <ScreenHeader
              eyebrow="Registro atleta"
              title="Le tue corse"
              subtitle="Monitora ogni attività inviata e segui il percorso di validazione verso la challenge."
              action={
                <View style={styles.totalBadge}>
                  <Text style={styles.totalBadgeValue}>
                    {runs.length}
                  </Text>

                  <Text style={styles.totalBadgeLabel}>
                    RUN
                  </Text>
                </View>
              }
            />

            <Card
              variant="highlight"
              style={styles.heroCard}
            >
              <View style={styles.heroHeader}>
                <View style={styles.heroIcon}>
                  <Text style={styles.heroIconText}>
                    +
                  </Text>
                </View>

                <View style={styles.heroTextContainer}>
                  <Text style={styles.heroEyebrow}>
                    NUOVA ATTIVITÀ
                  </Text>

                  <Text style={styles.heroTitle}>
                    Porta i tuoi chilometri nel deserto
                  </Text>
                </View>
              </View>

              <Text style={styles.heroDescription}>
                Registra manualmente una corsa oppure importa un file
                GPX o FIT per avviare il controllo del passo.
              </Text>

              <Button
                label="Aggiungi una corsa"
                onPress={handleAddRun}
                style={styles.heroButton}
              />
            </Card>

            <View style={styles.listHeading}>
              <View>
                <Text style={styles.listEyebrow}>
                  ARCHIVIO ATTIVITÀ
                </Text>

                <Text style={styles.listTitle}>
                  Storico corse
                </Text>
              </View>

              {runs.length > 0 ? (
                <Text style={styles.listCount}>
                  {runs.length}{" "}
                  {runs.length === 1 ? "attività" : "attività"}
                </Text>
              ) : null}
            </View>

            {errorMessage ? (
              <Card
                variant="outlined"
                style={styles.errorCard}
              >
                <View style={styles.errorHeader}>
                  <View style={styles.errorIcon}>
                    <Text style={styles.errorIconText}>
                      !
                    </Text>
                  </View>

                  <View style={styles.errorContent}>
                    <Text style={styles.errorTitle}>
                      Errore di caricamento
                    </Text>

                    <Text style={styles.errorText}>
                      {errorMessage}
                    </Text>
                  </View>
                </View>

                <Button
                  label="Riprova"
                  variant="danger"
                  fullWidth={false}
                  onPress={handleRetry}
                  style={styles.retryButton}
                />
              </Card>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          errorMessage ? null : (
            <Card
              variant="outlined"
              style={styles.emptyCard}
            >
              <View style={styles.emptyIconOuter}>
                <View style={styles.emptyIconInner}>
                  <Text style={styles.emptyIconText}>
                    0
                  </Text>
                </View>
              </View>

              <Text style={styles.emptyEyebrow}>
                IL VIAGGIO INIZIA QUI
              </Text>

              <Text style={styles.emptyTitle}>
                Nessuna corsa registrata
              </Text>

              <Text style={styles.emptyText}>
                La tua prima attività comparirà qui con distanza,
                passo medio e stato di validazione.
              </Text>

              <View style={styles.validationInfo}>
                <View style={styles.validationDot} />

                <Text style={styles.validationText}>
                  Sono conteggiate solo le corse validate.
                </Text>
              </View>

              <Button
                label="Registra la prima corsa"
                onPress={handleAddRun}
                style={styles.addButton}
              />
            </Card>
          )
        }
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xxl,
  },

  loadingIndicatorContainer: {
    width: 76,
    height: 76,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.surfaceOrange,
    backgroundColor: colors.surfaceElevated,
  },

  loadingEyebrow: {
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  loadingTitle: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.black,
    lineHeight: lineHeights.sectionTitle,
    textAlign: "center",
  },

  loadingText: {
    maxWidth: 320,
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
    textAlign: "center",
  },

  content: {
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.screenBottom,
  },

  emptyContent: {
    flexGrow: 1,
  },

  totalBadge: {
    minWidth: 62,
    minHeight: 62,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.surfaceOrange,
    backgroundColor: colors.surfaceElevated,
  },

  totalBadgeValue: {
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.black,
    lineHeight: lineHeights.sectionTitle,
  },

  totalBadgeLabel: {
    marginTop: spacing.xxs,
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  heroCard: {
    marginBottom: spacing.xxl,
  },

  heroHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  heroIcon: {
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },

  heroIconText: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: fontWeights.regular,
    lineHeight: 30,
  },

  heroTextContainer: {
    flex: 1,
  },

  heroEyebrow: {
    marginBottom: spacing.xxs,
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  heroTitle: {
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.black,
    lineHeight: lineHeights.sectionTitle,
  },

  heroDescription: {
    marginTop: spacing.lg,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodyLarge,
  },

  heroButton: {
    marginTop: spacing.xl,
  },

  listHeading: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },

  listEyebrow: {
    marginBottom: spacing.xxs,
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  listTitle: {
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.black,
    lineHeight: lineHeights.sectionTitle,
  },

  listCount: {
    marginLeft: spacing.md,
    color: colors.textMuted,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.bold,
  },

  separator: {
    height: spacing.md,
  },

  errorCard: {
    marginBottom: spacing.xl,
    borderColor: colors.dangerText,
    backgroundColor: colors.dangerBackground,
  },

  errorHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  errorIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.dangerText,
  },

  errorIconText: {
    color: colors.dangerText,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.black,
  },

  errorContent: {
    flex: 1,
  },

  errorTitle: {
    color: colors.dangerText,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.body,
  },

  errorText: {
    marginTop: spacing.xs,
    color: colors.dangerText,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodySmall,
  },

  retryButton: {
    alignSelf: "flex-start",
    marginTop: spacing.lg,
  },

  emptyCard: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },

  emptyIconOuter: {
    width: 92,
    height: 92,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.surfaceOrange,
    backgroundColor: colors.primaryMuted,
  },

  emptyIconInner: {
    width: 58,
    height: 58,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.surfaceElevated,
  },

  emptyIconText: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: fontWeights.black,
  },

  emptyEyebrow: {
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
    textAlign: "center",
  },

  emptyTitle: {
    marginTop: spacing.sm,
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.black,
    lineHeight: lineHeights.sectionTitle,
    textAlign: "center",
  },

  emptyText: {
    maxWidth: 340,
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodyLarge,
    textAlign: "center",
  },

  validationInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceElevated,
  },

  validationDot: {
    width: 7,
    height: 7,
    marginRight: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },

  validationText: {
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.bold,
  },

  addButton: {
    marginTop: spacing.xl,
  },
});
