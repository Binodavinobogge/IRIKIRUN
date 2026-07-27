import { StyleSheet, Text, View } from "react-native";

import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  spacing,
} from "../../theme/tokens";
import type { Run } from "../../types/run";

type ReviewRunCardProps = {
  run: Run;
  isSubmitting: boolean;
  onApprove: () => void;
  onReject: () => void;
};

function formatDistance(distanceKm: number) {
  return new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(distanceKm);
}

function formatPace(paceSecondsPerKm: number) {
  const minutes = Math.floor(paceSecondsPerKm / 60);
  const seconds = paceSecondsPerKm % 60;

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function formatActivityDate(activityDate: string) {
  const date = new Date(activityDate);

  if (Number.isNaN(date.getTime())) {
    return "Data non disponibile";
  }

  return new Intl.DateTimeFormat("it-IT", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function ReviewRunCard({
  run,
  isSubmitting,
  onApprove,
  onReject,
}: ReviewRunCardProps) {
  return (
    <Card>
      <View style={styles.header}>
        <View style={styles.athleteContainer}>
          <Text style={styles.label}>ATLETA</Text>

          <Text style={styles.userId} numberOfLines={1}>
            {run.user_id}
          </Text>
        </View>

        <Badge
          label="In revisione"
          variant="warning"
        />
      </View>

      <View style={styles.mainStats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>
            DISTANZA
          </Text>

          <Text style={styles.statValue}>
            {formatDistance(run.distance_km)}
            <Text style={styles.statUnit}>
              {" "}
              km
            </Text>
          </Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.statLabel}>
            PASSO
          </Text>

          <Text style={styles.statValue}>
            {formatPace(run.pace_seconds_per_km)}
            <Text style={styles.statUnit}>
              {" "}
              min/km
            </Text>
          </Text>
        </View>
      </View>

      <View style={styles.dateContainer}>
        <Text style={styles.label}>
          DATA ATTIVITÀ
        </Text>

        <Text style={styles.date}>
          {formatActivityDate(run.activity_date)}
        </Text>
      </View>

      {run.notes ? (
        <View style={styles.notesContainer}>
          <Text style={styles.label}>
            NOTE
          </Text>

          <Text style={styles.notes}>
            {run.notes}
          </Text>
        </View>
      ) : null}

      <View style={styles.actions}>
        <Button
          label="Rifiuta"
          variant="danger"
          fullWidth={false}
          disabled={isSubmitting}
          onPress={onReject}
          accessibilityLabel="Rifiuta corsa"
          style={styles.actionButton}
        />

        <Button
          label="Approva"
          fullWidth={false}
          isLoading={isSubmitting}
          disabled={isSubmitting}
          onPress={onApprove}
          accessibilityLabel="Approva corsa"
          style={styles.actionButton}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.md,
  },

  athleteContainer: {
    flex: 1,
  },

  label: {
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1,
  },

  userId: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontSize: fontSizes.label,
  },

  mainStats: {
    flexDirection: "row",
    gap: spacing.lg,
    marginTop: spacing.xl,
  },

  stat: {
    flex: 1,
  },

  statLabel: {
    color: colors.textSecondary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 1,
  },

  statValue: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: fontSizes.cardTitle,
    fontWeight: fontWeights.extrabold,
  },

  statUnit: {
    color: colors.textSecondary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.bold,
  },

  dateContainer: {
    marginTop: spacing.lg,
  },

  date: {
    marginTop: spacing.xs,
    color: colors.text,
    fontSize: fontSizes.bodyLarge,
    fontWeight: fontWeights.bold,
  },

  notesContainer: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  notes: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.body,
  },

  actions: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.xl,
  },

  actionButton: {
    flex: 1,
  },
});
