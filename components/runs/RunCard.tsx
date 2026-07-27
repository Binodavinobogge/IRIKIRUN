import { StyleSheet, Text, View } from "react-native";

import { Badge, type BadgeVariant } from "../ui/Badge";
import { Card } from "../ui/Card";
import {
  colors,
  fontSizes,
  fontWeights,
  letterSpacing,
  lineHeights,
  radii,
  spacing,
} from "../../theme/tokens";
import type { Run, RunStatus } from "../../types/run";

type RunCardProps = {
  run: Run;
};

type StatusConfig = {
  label: string;
  variant: BadgeVariant;
  accentColor: string;
  backgroundColor: string;
  symbol: string;
};

function formatDistance(distanceKm: number) {
  return new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(distanceKm);
}

function formatPace(paceSecondsPerKm: number) {
  const minutes = Math.floor(paceSecondsPerKm / 60);
  const seconds = Math.round(paceSecondsPerKm % 60);

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function formatActivityDate(activityDate: string) {
  const date = new Date(activityDate);

  if (Number.isNaN(date.getTime())) {
    return "Data non disponibile";
  }

  return new Intl.DateTimeFormat("it-IT", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function getStatusConfig(status: RunStatus): StatusConfig {
  switch (status) {
    case "validated":
      return {
        label: "Validata",
        variant: "success",
        accentColor: colors.successText,
        backgroundColor: colors.successBackground,
        symbol: "✓",
      };

    case "in_review":
      return {
        label: "In revisione",
        variant: "warning",
        accentColor: colors.warningText,
        backgroundColor: colors.warningBackground,
        symbol: "…",
      };

    case "rejected":
      return {
        label: "Rifiutata",
        variant: "danger",
        accentColor: colors.dangerText,
        backgroundColor: colors.dangerBackground,
        symbol: "×",
      };
  }
}

export function RunCard({ run }: RunCardProps) {
  const status = getStatusConfig(run.status);

  return (
    <Card style={styles.card}>
      <View
        style={[
          styles.statusRail,
          {
            backgroundColor: status.accentColor,
          },
        ]}
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.distanceContainer}>
            <Text style={styles.distanceLabel}>
              DISTANZA REGISTRATA
            </Text>

            <View style={styles.distanceRow}>
              <Text style={styles.distanceValue}>
                {formatDistance(run.distance_km)}
              </Text>

              <Text style={styles.distanceUnit}>
                KM
              </Text>
            </View>
          </View>

          <Badge
            label={status.label}
            variant={status.variant}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.details}>
          <View style={styles.detail}>
            <Text style={styles.detailLabel}>
              PASSO MEDIO
            </Text>

            <View style={styles.detailValueRow}>
              <Text style={styles.detailValue}>
                {formatPace(run.pace_seconds_per_km)}
              </Text>

              <Text style={styles.detailUnit}>
                MIN/KM
              </Text>
            </View>
          </View>

          <View style={styles.detailDivider} />

          <View style={styles.detail}>
            <Text style={styles.detailLabel}>
              DATA ATTIVITÀ
            </Text>

            <Text style={styles.dateValue}>
              {formatActivityDate(run.activity_date)}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.statusMessage,
            {
              backgroundColor: status.backgroundColor,
              borderColor: status.accentColor,
            },
          ]}
        >
          <View
            style={[
              styles.statusSymbol,
              {
                borderColor: status.accentColor,
              },
            ]}
          >
            <Text
              style={[
                styles.statusSymbolText,
                {
                  color: status.accentColor,
                },
              ]}
            >
              {status.symbol}
            </Text>
          </View>

          <View style={styles.statusTextContainer}>
            <Text
              style={[
                styles.statusTitle,
                {
                  color: status.accentColor,
                },
              ]}
            >
              {run.status === "validated"
                ? "Corsa conteggiata"
                : run.status === "in_review"
                  ? "Controllo in corso"
                  : "Corsa non conteggiata"}
            </Text>

            <Text style={styles.statusDescription}>
              {run.status === "validated"
                ? "Questa distanza contribuisce al tuo obiettivo."
                : run.status === "in_review"
                  ? "L'attività sarà conteggiata dopo la validazione."
                  : "Questa attività non rispetta i criteri richiesti."}
            </Text>
          </View>
        </View>

        {run.notes ? (
          <View style={styles.notesContainer}>
            <Text style={styles.notesLabel}>
              NOTE DELL'ATLETA
            </Text>

            <Text style={styles.notes}>
              {run.notes}
            </Text>
          </View>
        ) : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "relative",
    overflow: "hidden",
    padding: spacing.none,
  },

  statusRail: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: 4,
  },

  content: {
    padding: spacing.lg,
    paddingLeft: spacing.xl,
  },

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  distanceContainer: {
    flex: 1,
    marginRight: spacing.md,
  },

  distanceLabel: {
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  distanceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: spacing.xs,
  },

  distanceValue: {
    color: colors.text,
    fontSize: 36,
    fontWeight: fontWeights.black,
    lineHeight: 40,
    letterSpacing: letterSpacing.tight,
  },

  distanceUnit: {
    marginLeft: spacing.xs,
    color: colors.primary,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  divider: {
    height: 1,
    marginVertical: spacing.lg,
    backgroundColor: colors.surfaceMuted,
  },

  details: {
    flexDirection: "row",
    alignItems: "stretch",
  },

  detail: {
    flex: 1,
  },

  detailDivider: {
    width: 1,
    marginHorizontal: spacing.lg,
    backgroundColor: colors.surfaceMuted,
  },

  detailLabel: {
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  detailValueRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: spacing.xs,
  },

  detailValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: fontWeights.black,
    lineHeight: 26,
  },

  detailUnit: {
    marginLeft: spacing.xs,
    color: colors.textSecondary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.bold,
  },

  dateValue: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.body,
    textTransform: "capitalize",
  },

  statusMessage: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderRadius: radii.lg,
  },

  statusSymbol: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    borderWidth: 1,
    borderRadius: radii.pill,
  },

  statusSymbolText: {
    fontSize: fontSizes.body,
    fontWeight: fontWeights.black,
  },

  statusTextContainer: {
    flex: 1,
  },

  statusTitle: {
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.bodySmall,
  },

  statusDescription: {
    marginTop: spacing.xxs,
    color: colors.textSecondary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodySmall,
  },

  notesContainer: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceMuted,
  },

  notesLabel: {
    color: colors.primary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  notes: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.body,
  },
});
