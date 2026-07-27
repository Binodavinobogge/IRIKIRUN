import {
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { Screen } from "../../../components/ui/Screen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { SectionTitle } from "../../../components/ui/SectionTitle";
import {
  colors,
  fontSizes,
  fontWeights,
  letterSpacing,
  lineHeights,
  radii,
  spacing,
} from "../../../theme/tokens";

const recentRuns = [
  {
    id: "1",
    date: "18 luglio",
    distance: "12,4 km",
    pace: "5:18 /km",
    status: "Validata",
  },
  {
    id: "2",
    date: "15 luglio",
    distance: "8,7 km",
    pace: "5:42 /km",
    status: "Validata",
  },
  {
    id: "3",
    date: "12 luglio",
    distance: "18,1 km",
    pace: "5:29 /km",
    status: "In revisione",
  },
];

export default function DashboardScreen() {
  return (
    <Screen>
      <ScreenHeader
        eyebrow="IRIKI 100"
        title="Viaggio nel deserto"
        subtitle="Ogni chilometro un'emozione nuova."
        action={
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>
              2026
            </Text>
          </View>
        }
      />

      <Card
        variant="highlight"
        style={styles.heroCard}
      >
        <View style={styles.heroTopRow}>
          <View>
            <Text style={styles.heroLabel}>
              Chilometri da percorre
            </Text>

            <Text style={styles.heroValue}>
                5
              <Text style={styles.heroUnit}>
                {" "}KM
              </Text>
            </Text>
          </View>

          <Badge
            label="Attivo"
            variant="info"
          />
        </View>

        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>

        <View style={styles.progressLabels}>
          <Text style={styles.progressCurrent}>
            100% completato
          </Text>

          <Text style={styles.progressTarget}>
            
          </Text>
        </View>

        <View style={styles.heroDivider} />

        <View style={styles.countdownRow}>
          <View style={styles.countdownBlock}>
            <Text style={styles.countdownValue}>
              24
            </Text>

            <Text style={styles.countdownLabel}>
              GIORNI ALLA GARA
            </Text>
          </View>

          <View style={styles.verticalDivider} />

          <View style={styles.countdownContent}>
            <Text style={styles.countdownTitle}>
            </Text>

            <Text style={styles.countdownSubtitle}>
              
            </Text>
          </View>
        </View>
      </Card>

      <View style={styles.metricsGrid}>
        <Card style={styles.metricCard}>
          <Text style={styles.metricEyebrow}>
            QUESTO MESE
          </Text>

          <Text style={styles.metricValue}>
            39,2
          </Text>

          <Text style={styles.metricUnit}>
            chilometri
          </Text>

          <Text style={styles.metricTrend}>
            ↑ 12% dal mese scorso
          </Text>
        </Card>

        <Card style={styles.metricCard}>
          <Text style={styles.metricEyebrow}>
            PASSO MEDIO
          </Text>

          <Text style={styles.metricValue}>
            5:28
          </Text>

          <Text style={styles.metricUnit}>
            min / km
          </Text>

          <Text style={styles.metricTrend}>
            Zona valida
          </Text>
        </Card>
      </View>

      <SectionTitle
        title="Ultime attività"
        subtitle="Le sessioni più recenti inviate alla piattaforma."
        action={
          <Text style={styles.sectionAction}>
            VEDI TUTTE
          </Text>
        }
      />

      <Card style={styles.activitiesCard}>
        {recentRuns.map((run, index) => {
          const isReview = run.status === "In revisione";

          return (
            <View key={run.id}>
              <View style={styles.activityRow}>
                <View
                  style={[
                    styles.activityMarker,
                    isReview && styles.activityMarkerReview,
                  ]}
                >
                  <Text style={styles.activityMarkerText}>
                    {index + 1}
                  </Text>
                </View>

                <View style={styles.activityContent}>
                  <Text style={styles.activityDate}>
                    {run.date}
                  </Text>

                  <View style={styles.activityMetrics}>
                    <Text style={styles.activityDistance}>
                      {run.distance}
                    </Text>

                    <Text style={styles.activitySeparator}>
                      •
                    </Text>

                    <Text style={styles.activityPace}>
                      {run.pace}
                    </Text>
                  </View>
                </View>

                <Badge
                  label={run.status}
                  variant={isReview ? "warning" : "success"}
                />
              </View>

              {index < recentRuns.length - 1 ? (
                <View style={styles.activityDivider} />
              ) : null}
            </View>
          );
        })}
      </Card>

      <SectionTitle
        title="Stato atleta"
      />

      <Card
        variant="outlined"
        style={styles.statusCard}
      >
        <View style={styles.statusIcon}>
          <Text style={styles.statusIconText}>
            ✓
          </Text>
        </View>

        <View style={styles.statusContent}>
          <Text style={styles.statusTitle}>
            Profilo verificato
          </Text>

          <Text style={styles.statusSubtitle}>
            Dati atleta e documentazione risultano completi.
          </Text>
        </View>

        <Text style={styles.statusArrow}>
          →
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerBadge: {
    minWidth: 58,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderWidth: 1,
    borderColor: colors.surfaceOrange,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceElevated,
  },

  headerBadgeText: {
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  heroCard: {
    marginBottom: spacing.xl,
  },

  heroTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  heroLabel: {
    marginBottom: spacing.xs,
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  heroValue: {
    color: colors.text,
    fontSize: 52,
    fontWeight: fontWeights.black,
    lineHeight: 58,
    letterSpacing: letterSpacing.tight,
  },

  heroUnit: {
    color: colors.textSecondary,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.bold,
  },

  progressTrack: {
    height: 8,
    marginTop: spacing.lg,
    overflow: "hidden",
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
  },

  progressFill: {
    width: "68%",
    height: "100%",
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },

  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },

  progressCurrent: {
    color: colors.primary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.bold,
  },

  progressTarget: {
    color: colors.textMuted,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
  },

  heroDivider: {
    height: 1,
    marginVertical: spacing.lg,
    backgroundColor: colors.surfaceOrange,
  },

  countdownRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  countdownBlock: {
    minWidth: 70,
  },

  countdownValue: {
    color: colors.text,
    fontSize: 34,
    fontWeight: fontWeights.black,
    lineHeight: 38,
  },

  countdownLabel: {
    marginTop: spacing.xxs,
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  verticalDivider: {
    width: 1,
    height: 50,
    marginHorizontal: spacing.lg,
    backgroundColor: colors.surfaceOrange,
  },

  countdownContent: {
    flex: 1,
  },

  countdownTitle: {
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.body,
  },

  countdownSubtitle: {
    marginTop: spacing.xxs,
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodySmall,
  },

  metricsGrid: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },

  metricCard: {
    flex: 1,
  },

  metricEyebrow: {
    marginBottom: spacing.sm,
    color: colors.textMuted,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.uppercase,
  },

  metricValue: {
    color: colors.text,
    fontSize: 30,
    fontWeight: fontWeights.black,
    lineHeight: 34,
  },

  metricUnit: {
    marginTop: spacing.xxs,
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
  },

  metricTrend: {
    marginTop: spacing.md,
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.bold,
  },

  sectionAction: {
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  activitiesCard: {
    marginBottom: spacing.xxl,
  },

  activityRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  activityMarker: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.pill,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primary,
  },

  activityMarkerReview: {
    borderColor: colors.warningText,
    backgroundColor: colors.warningBackground,
  },

  activityMarkerText: {
    color: colors.text,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.extrabold,
  },

  activityContent: {
    flex: 1,
    marginHorizontal: spacing.md,
  },

  activityDate: {
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.body,
  },

  activityMetrics: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.xxs,
  },

  activityDistance: {
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.bold,
  },

  activitySeparator: {
    marginHorizontal: spacing.xs,
    color: colors.textMuted,
    fontSize: fontSizes.bodySmall,
  },

  activityPace: {
    color: colors.textMuted,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
  },

  activityDivider: {
    height: 1,
    marginVertical: spacing.md,
    marginLeft: 54,
    backgroundColor: colors.surfaceMuted,
  },

  statusCard: {
    flexDirection: "row",
    alignItems: "center",
  },

  statusIcon: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.pill,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primary,
  },

  statusIconText: {
    color: colors.primary,
    fontSize: fontSizes.sectionTitle,
    fontWeight: fontWeights.black,
  },

  statusContent: {
    flex: 1,
    marginHorizontal: spacing.md,
  },

  statusTitle: {
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.body,
  },

  statusSubtitle: {
    marginTop: spacing.xxs,
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodySmall,
  },

  statusArrow: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: fontWeights.bold,
  },
});
