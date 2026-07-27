import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { ReviewRunCard } from "../../components/admin/ReviewRunCard";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Screen } from "../../components/ui/Screen";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  spacing,
} from "../../theme/tokens";
import {
  approveRun,
  getRunsInReview,
  rejectRun,
} from "../../services/admin";
import type { Run } from "../../types/run";

export default function AdminReviewScreen() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [submittingRunId, setSubmittingRunId] =
    useState<string | null>(null);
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

        const data = await getRunsInReview();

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

  const removeRunFromList = (runId: string) => {
    setRuns((currentRuns) =>
      currentRuns.filter((run) => run.id !== runId),
    );
  };

  const handleApprove = async (run: Run) => {
    try {
      setSubmittingRunId(run.id);

      await approveRun(run.id);

      removeRunFromList(run.id);

      Alert.alert(
        "Corsa approvata",
        "La corsa è stata validata correttamente.",
      );
    } catch (error) {
      Alert.alert(
        "Errore",
        error instanceof Error
          ? error.message
          : "Errore durante l'approvazione.",
      );
    } finally {
      setSubmittingRunId(null);
    }
  };

  const handleReject = async (run: Run) => {
    try {
      setSubmittingRunId(run.id);

      await rejectRun(run.id);

      removeRunFromList(run.id);

      Alert.alert(
        "Corsa rifiutata",
        "La revisione è stata completata.",
      );
    } catch (error) {
      Alert.alert(
        "Errore",
        error instanceof Error
          ? error.message
          : "Errore durante il rifiuto.",
      );
    } finally {
      setSubmittingRunId(null);
    }
  };

  if (isLoading) {
    return (
      <Screen
        scroll={false}
        contentContainerStyle={styles.loadingContainer}
      >
        <View style={styles.loadingIconContainer}>
          <Ionicons
            name="shield-checkmark-outline"
            size={32}
            color={colors.primary}
          />
        </View>

        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={styles.loadingIndicator}
        />

        <Text style={styles.loadingTitle}>
          Preparazione revisioni
        </Text>

        <Text style={styles.loadingText}>
          Stiamo recuperando le attività in attesa di controllo.
        </Text>
      </Screen>
    );
  }

  return (
    <Screen
      scroll={false}
      noHorizontalPadding
      noBottomPadding
    >
      <FlatList
        data={runs}
        keyExtractor={(item) => item.id}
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
          />
        }
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        ListHeaderComponent={
          <View>
            <View style={styles.topBar}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Torna alla dashboard"
                onPress={() => {
                  router.back();
                }}
                style={({ pressed }) => [
                  styles.backButton,
                  pressed && styles.backButtonPressed,
                ]}
              >
                <Ionicons
                  name="arrow-back"
                  size={22}
                  color={colors.text}
                />
              </Pressable>

              <View style={styles.adminLabel}>
                <Ionicons
                  name="shield-checkmark"
                  size={15}
                  color={colors.primary}
                />

                <Text style={styles.adminLabelText}>
                  AREA ADMIN
                </Text>
              </View>
            </View>

            <View style={styles.header}>
              <Text style={styles.headerTitle}>
                Revisioni corse
              </Text>

              <Text style={styles.headerSubtitle}>
                Verifica i dati inviati dagli atleti prima di
                renderli validi sulla piattaforma.
              </Text>
            </View>

            <Card style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <View style={styles.summaryIcon}>
                  <Ionicons
                    name="time-outline"
                    size={24}
                    color={colors.primary}
                  />
                </View>

                <View style={styles.summaryStatus}>
                  <View style={styles.summaryStatusDot} />

                  <Text style={styles.summaryStatusText}>
                    Coda aggiornata
                  </Text>
                </View>
              </View>

              <View style={styles.summaryContent}>
                <View>
                  <Text style={styles.summaryValue}>
                    {runs.length}
                  </Text>

                  <Text style={styles.summaryLabel}>
                    {runs.length === 1
                      ? "corsa da controllare"
                      : "corse da controllare"}
                  </Text>
                </View>

                <View style={styles.summaryDecoration}>
                  <Ionicons
                    name="checkmark-done-outline"
                    size={32}
                    color={colors.primary}
                  />
                </View>
              </View>

              <Text style={styles.summaryDescription}>
                Approva solo le attività complete e coerenti con
                i requisiti della piattaforma.
              </Text>
            </Card>

            <View style={styles.listHeading}>
              <View>
                <Text style={styles.listEyebrow}>
                  ATTIVITÀ IN ATTESA
                </Text>

                <Text style={styles.listTitle}>
                  Coda di revisione
                </Text>
              </View>

              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>
                  {runs.length}
                </Text>
              </View>
            </View>

            {errorMessage ? (
              <Card style={styles.errorCard}>
                <View style={styles.errorHeader}>
                  <View style={styles.errorIcon}>
                    <Ionicons
                      name="alert-circle-outline"
                      size={22}
                      color={colors.dangerText}
                    />
                  </View>

                  <View style={styles.errorContent}>
                    <Text style={styles.errorTitle}>
                      Impossibile aggiornare la coda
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
            <Card style={styles.emptyCard}>
              <View style={styles.emptyIconContainer}>
                <Ionicons
                  name="checkmark-done"
                  size={34}
                  color={colors.success}
                />
              </View>

              <Text style={styles.emptyTitle}>
                Coda completata
              </Text>

              <Text style={styles.emptyText}>
                Non ci sono corse in attesa di revisione. Tutte
                le attività ricevute sono state gestite.
              </Text>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Aggiorna revisioni"
                onPress={handleRefresh}
                style={({ pressed }) => [
                  styles.refreshAction,
                  pressed && styles.refreshActionPressed,
                ]}
              >
                <Ionicons
                  name="refresh"
                  size={17}
                  color={colors.primary}
                />

                <Text style={styles.refreshActionText}>
                  Controlla di nuovo
                </Text>
              </Pressable>
            </Card>
          )
        }
        renderItem={({ item }) => (
          <ReviewRunCard
            run={item}
            isSubmitting={submittingRunId === item.id}
            onApprove={() => {
              void handleApprove(item);
            }}
            onReject={() => {
              void handleReject(item);
            }}
          />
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

  loadingIconContainer: {
    width: 72,
    height: 72,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    backgroundColor: colors.primaryMuted,
  },

  loadingIndicator: {
    marginTop: spacing.xl,
  },

  loadingTitle: {
    marginTop: spacing.lg,
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.sectionTitle,
    textAlign: "center",
  },

  loadingText: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
    textAlign: "center",
  },

  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.screenBottom,
  },

  emptyContent: {
    flexGrow: 1,
  },

  separator: {
    height: spacing.md,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: spacing.sm,
  },

  backButton: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: colors.surfaceMuted,
  },

  backButtonPressed: {
    opacity: 0.72,
    transform: [{ scale: 0.96 }],
  },

  adminLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.primaryMuted,
  },

  adminLabelText: {
    color: colors.primary,
    fontSize: fontSizes.micro,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1,
  },

  header: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },

  headerTitle: {
    color: colors.text,
    fontSize: fontSizes.screenTitle,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.screenTitle,
  },

  headerSubtitle: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.bodyLarge,
    lineHeight: lineHeights.bodyLarge,
  },

  summaryCard: {
    marginBottom: spacing.xxl,
    padding: spacing.xl,
  },

  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  summaryIcon: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: colors.primaryMuted,
  },

  summaryStatus: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    backgroundColor: colors.surfaceMuted,
  },

  summaryStatusDot: {
    width: 7,
    height: 7,
    marginRight: spacing.sm,
    borderRadius: 4,
    backgroundColor: colors.success,
  },

  summaryStatusText: {
    color: colors.textSecondary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.bold,
  },

  summaryContent: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: spacing.xl,
  },

  summaryValue: {
    color: colors.text,
    fontSize: fontSizes.metric,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.metric,
  },

  summaryLabel: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.bodySmall,
  },

  summaryDecoration: {
    width: 58,
    height: 58,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: colors.primaryMuted,
  },

  summaryDescription: {
    marginTop: spacing.lg,
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    lineHeight: lineHeights.bodySmall,
  },

  listHeading: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },

  listEyebrow: {
    color: colors.primary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1.2,
  },

  listTitle: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.sectionTitle,
  },

  countBadge: {
    minWidth: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: colors.surfaceMuted,
  },

  countBadgeText: {
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.extrabold,
  },

  errorCard: {
    marginBottom: spacing.xl,
    backgroundColor: colors.dangerBackground,
    borderColor: colors.dangerBackground,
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
    borderRadius: 14,
    backgroundColor: colors.background,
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
    lineHeight: lineHeights.bodySmall,
  },

  retryButton: {
    alignSelf: "flex-start",
    marginTop: spacing.lg,
  },

  emptyCard: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
  },

  emptyIconContainer: {
    width: 72,
    height: 72,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    backgroundColor: colors.surfaceMuted,
  },

  emptyTitle: {
    marginTop: spacing.lg,
    color: colors.text,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.sectionTitle,
    textAlign: "center",
  },

  emptyText: {
    marginTop: spacing.sm,
    maxWidth: 320,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
    textAlign: "center",
  },

  refreshAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 999,
    backgroundColor: colors.primaryMuted,
  },

  refreshActionPressed: {
    opacity: 0.72,
    transform: [{ scale: 0.98 }],
  },

  refreshActionText: {
    color: colors.primary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.extrabold,
  },
});
