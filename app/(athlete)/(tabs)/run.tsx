import { useMemo, useState } from "react";
import { router } from "expo-router";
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

import { createRun } from "../../../services/runs";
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
import type { RunStatus } from "../../../types/run";

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getStatusMessage(status: RunStatus) {
  switch (status) {
    case "validated":
      return {
        title: "Corsa validata",
        message:
          "La corsa rispetta i parametri ed è stata aggiunta ai tuoi chilometri.",
      };

    case "in_review":
      return {
        title: "Corsa in revisione",
        message:
          "La corsa è stata salvata. Un amministratore controllerà i dati prima di conteggiarla.",
      };

    case "rejected":
      return {
        title: "Corsa non valida",
        message:
          "Il passo inserito non rispetta i criteri richiesti e la corsa non sarà conteggiata.",
      };
  }
}

export default function AddRunScreen() {
  const user = useAuthStore((state) => state.user);

  const [distance, setDistance] = useState("");
  const [paceMinutes, setPaceMinutes] = useState("");
  const [paceSeconds, setPaceSeconds] = useState("");
  const [activityDate, setActivityDate] = useState(
    getTodayDate(),
  );
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const pacePreview = useMemo(() => {
    const minutes = Number.parseInt(paceMinutes, 10);
    const seconds = Number.parseInt(paceSeconds || "0", 10);

    if (
      Number.isNaN(minutes) ||
      Number.isNaN(seconds) ||
      seconds < 0 ||
      seconds > 59
    ) {
      return "--:--";
    }

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }, [paceMinutes, paceSeconds]);

  const paceStatus = useMemo(() => {
    const minutes = Number.parseInt(paceMinutes, 10);
    const seconds = Number.parseInt(paceSeconds || "0", 10);

    if (
      Number.isNaN(minutes) ||
      Number.isNaN(seconds) ||
      seconds < 0 ||
      seconds > 59
    ) {
      return {
        label: "In attesa dei dati",
        color: colors.textMuted,
        backgroundColor: colors.surfaceElevated,
      };
    }

    const totalSeconds = minutes * 60 + seconds;

    if (totalSeconds < 180) {
      return {
        label: "Richiede revisione",
        color: colors.warningText,
        backgroundColor: colors.warningBackground,
      };
    }

    if (totalSeconds > 480) {
      return {
        label: "Fuori dai parametri",
        color: colors.dangerText,
        backgroundColor: colors.dangerBackground,
      };
    }

    return {
      label: "Zona valida",
      color: colors.successText,
      backgroundColor: colors.successBackground,
    };
  }, [paceMinutes, paceSeconds]);

  const resetForm = () => {
    setDistance("");
    setPaceMinutes("");
    setPaceSeconds("");
    setActivityDate(getTodayDate());
    setNotes("");
  };

  const handleSaveRun = async () => {
    if (!user) {
      Alert.alert(
        "Sessione non disponibile",
        "Effettua nuovamente l’accesso.",
      );
      return;
    }

    const normalizedDistance = distance
      .trim()
      .replace(",", ".");

    const distanceKm = Number.parseFloat(normalizedDistance);
    const minutes = Number.parseInt(paceMinutes, 10);
    const seconds = Number.parseInt(paceSeconds || "0", 10);

    if (
      Number.isNaN(distanceKm) ||
      distanceKm <= 0 ||
      distanceKm > 1000
    ) {
      Alert.alert(
        "Distanza non valida",
        "Inserisci una distanza maggiore di zero.",
      );
      return;
    }

    if (
      Number.isNaN(minutes) ||
      minutes < 0 ||
      Number.isNaN(seconds) ||
      seconds < 0 ||
      seconds > 59
    ) {
      Alert.alert(
        "Passo non valido",
        "Inserisci minuti e secondi corretti.",
      );
      return;
    }

    const paceSecondsPerKm = minutes * 60 + seconds;

    if (paceSecondsPerKm <= 0) {
      Alert.alert(
        "Passo non valido",
        "Il passo deve essere maggiore di zero.",
      );
      return;
    }

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (!datePattern.test(activityDate)) {
      Alert.alert(
        "Data non valida",
        "Usa il formato AAAA-MM-GG.",
      );
      return;
    }

    const parsedDate = new Date(
      `${activityDate}T12:00:00.000Z`,
    );

    if (Number.isNaN(parsedDate.getTime())) {
      Alert.alert(
        "Data non valida",
        "Controlla la data inserita.",
      );
      return;
    }

    try {
      setIsSubmitting(true);

      const createdRun = await createRun({
        userId: user.id,
        distanceKm,
        paceSecondsPerKm,
        activityDate: parsedDate.toISOString(),
        notes: notes.trim() || null,
      });

      const feedback = getStatusMessage(createdRun.status);

      resetForm();

      Alert.alert(feedback.title, feedback.message, [
        {
          text: "Vedi storico",
          onPress: () => router.push("/runs"),
        },
        {
          text: "Aggiungi un’altra",
          style: "cancel",
        },
      ]);
    } catch {
      Alert.alert(
        "Errore",
        "Si è verificato un problema imprevisto.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View
        pointerEvents="none"
        style={styles.ambientGlow}
      />

      <KeyboardAvoidingView
        style={styles.container}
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
          <View style={styles.header}>
            <View style={styles.eyebrowRow}>
              <View style={styles.eyebrowLine} />

              <Text style={styles.eyebrow}>
                NUOVA ATTIVITÀ
              </Text>
            </View>

            <Text style={styles.title}>
              Registra la tua corsa
            </Text>

            <Text style={styles.subtitle}>
              Inserisci i dati della sessione. Il sistema
              controllerà automaticamente il passo e assegnerà lo
              stato corretto.
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <View>
                <Text style={styles.summaryLabel}>
                  PASSO INSERITO
                </Text>

                <View style={styles.summaryValueRow}>
                  <Text style={styles.summaryValue}>
                    {pacePreview}
                  </Text>

                  <Text style={styles.summaryUnit}>
                    MIN/KM
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.paceStatus,
                  {
                    backgroundColor:
                      paceStatus.backgroundColor,
                  },
                ]}
              >
                <View
                  style={[
                    styles.paceStatusDot,
                    {
                      backgroundColor: paceStatus.color,
                    },
                  ]}
                />

                <Text
                  style={[
                    styles.paceStatusText,
                    {
                      color: paceStatus.color,
                    },
                  ]}
                >
                  {paceStatus.label}
                </Text>
              </View>
            </View>

            <View style={styles.scaleTrack}>
              <View style={styles.scaleReview} />
              <View style={styles.scaleValid} />
              <View style={styles.scaleRejected} />
            </View>

            <View style={styles.scaleLabels}>
              <Text style={styles.scaleLabel}>
                &lt; 3:00
              </Text>

              <Text style={styles.scaleLabelValid}>
                3:00 – 8:00
              </Text>

              <Text style={styles.scaleLabel}>
                &gt; 8:00
              </Text>
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionEyebrow}>
              DATI DELLA SESSIONE
            </Text>

            <Text style={styles.sectionTitle}>
              Dettagli attività
            </Text>
          </View>

          <View style={styles.formCard}>
            <View style={styles.field}>
              <Text style={styles.label}>
                Distanza
              </Text>

              <Text style={styles.fieldHint}>
                Chilometri totali percorsi
              </Text>

              <View style={styles.inputWithUnit}>
                <TextInput
                  value={distance}
                  onChangeText={setDistance}
                  placeholder="5,00"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="decimal-pad"
                  selectionColor={colors.primary}
                  style={styles.unitInput}
                />

                <View style={styles.unitBadge}>
                  <Text style={styles.unit}>
                    KM
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.fieldDivider} />

            <View style={styles.field}>
              <Text style={styles.label}>
                Passo medio
              </Text>

              <Text style={styles.fieldHint}>
                Tempo medio impiegato per chilometro
              </Text>

              <View style={styles.paceRow}>
                <View style={styles.paceField}>
                  <TextInput
                    value={paceMinutes}
                    onChangeText={setPaceMinutes}
                    placeholder="5"
                    placeholderTextColor={colors.textMuted}
                    keyboardType="number-pad"
                    selectionColor={colors.primary}
                    maxLength={2}
                    style={styles.paceInput}
                  />

                  <Text style={styles.paceUnit}>
                    MINUTI
                  </Text>
                </View>

                <Text style={styles.paceSeparator}>
                  :
                </Text>

                <View style={styles.paceField}>
                  <TextInput
                    value={paceSeconds}
                    onChangeText={setPaceSeconds}
                    placeholder="30"
                    placeholderTextColor={colors.textMuted}
                    keyboardType="number-pad"
                    selectionColor={colors.primary}
                    maxLength={2}
                    style={styles.paceInput}
                  />

                  <Text style={styles.paceUnit}>
                    SECONDI
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.fieldDivider} />

            <View style={styles.field}>
              <Text style={styles.label}>
                Data della corsa
              </Text>

              <Text style={styles.fieldHint}>
                Usa il formato anno-mese-giorno
              </Text>

              <View style={styles.dateInputContainer}>
                <TextInput
                  value={activityDate}
                  onChangeText={setActivityDate}
                  placeholder="AAAA-MM-GG"
                  placeholderTextColor={colors.textMuted}
                  autoCapitalize="none"
                  selectionColor={colors.primary}
                  maxLength={10}
                  style={styles.dateInput}
                />

                <View style={styles.dateBadge}>
                  <Text style={styles.dateBadgeText}>
                    DATA
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.fieldDivider} />

            <View style={styles.field}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>
                  Note
                </Text>

                <Text style={styles.optional}>
                  FACOLTATIVE
                </Text>
              </View>

              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="Racconta brevemente com'è andata la corsa..."
                placeholderTextColor={colors.textMuted}
                multiline
                maxLength={500}
                selectionColor={colors.primary}
                textAlignVertical="top"
                style={[styles.input, styles.notesInput]}
              />

              <Text style={styles.characterCounter}>
                {notes.length}/500
              </Text>
            </View>
          </View>

          <View style={styles.validationCard}>
            <View style={styles.validationIcon}>
              <Text style={styles.validationIconText}>
                i
              </Text>
            </View>

            <View style={styles.validationContent}>
              <Text style={styles.validationTitle}>
                Come funziona la validazione
              </Text>

              <Text style={styles.validationText}>
                Tra 3:00 e 8:00 min/km la corsa viene validata.
                Sotto 3:00 entra in revisione. Sopra 8:00 viene
                rifiutata e non contribuisce all’obiettivo.
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Salva corsa"
            onPress={() => {
              void handleSaveRun();
            }}
            disabled={isSubmitting}
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.saveButtonPressed,
              isSubmitting && styles.saveButtonDisabled,
            ]}
          >
            {isSubmitting ? (
              <ActivityIndicator color={colors.background} />
            ) : (
              <>
                <Text style={styles.saveButtonText}>
                  Salva e valida la corsa
                </Text>

                <Text style={styles.saveButtonArrow}>
                  →
                </Text>
              </>
            )}
          </Pressable>

          <Text style={styles.footerText}>
            Saranno conteggiate esclusivamente le attività validate.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    overflow: "hidden",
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

  container: {
    flex: 1,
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

  summaryCard: {
    marginBottom: spacing.xxl,
    padding: spacing.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.surfaceOrange,
    borderRadius: radii.hero,
    backgroundColor: colors.surfaceElevated,
  },

  summaryHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  summaryLabel: {
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  summaryValueRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: spacing.xs,
  },

  summaryValue: {
    color: colors.text,
    fontSize: 42,
    fontWeight: fontWeights.black,
    lineHeight: 48,
    letterSpacing: letterSpacing.tight,
  },

  summaryUnit: {
    marginLeft: spacing.sm,
    color: colors.textSecondary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
  },

  paceStatus: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
  },

  paceStatusDot: {
    width: 7,
    height: 7,
    marginRight: spacing.sm,
    borderRadius: radii.pill,
  },

  paceStatusText: {
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  scaleTrack: {
    flexDirection: "row",
    height: 7,
    marginTop: spacing.xl,
    overflow: "hidden",
    borderRadius: radii.pill,
  },

  scaleReview: {
    flex: 1,
    backgroundColor: colors.warningText,
  },

  scaleValid: {
    flex: 3,
    backgroundColor: colors.successText,
  },

  scaleRejected: {
    flex: 1,
    backgroundColor: colors.dangerText,
  },

  scaleLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },

  scaleLabel: {
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.bold,
  },

  scaleLabelValid: {
    color: colors.successText,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
  },

  sectionHeader: {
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

  formCard: {
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: radii.hero,
    backgroundColor: colors.surface,
  },

  field: {
    width: "100%",
  },

  fieldDivider: {
    height: 1,
    marginVertical: spacing.xl,
    backgroundColor: colors.surfaceMuted,
  },

  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  label: {
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.body,
  },

  fieldHint: {
    marginTop: spacing.xxs,
    marginBottom: spacing.md,
    color: colors.textMuted,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodySmall,
  },

  optional: {
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.8,
  },

  input: {
    minHeight: 58,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceElevated,
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.bold,
  },

  inputWithUnit: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: spacing.md,
    paddingRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceElevated,
  },

  unitInput: {
    flex: 1,
    color: colors.text,
    fontSize: 22,
    fontWeight: fontWeights.black,
  },

  unitBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.primaryMuted,
  },

  unit: {
    color: colors.primary,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.extrabold,
    letterSpacing: letterSpacing.uppercase,
  },

  paceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.md,
  },

  paceField: {
    minHeight: 92,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceElevated,
  },

  paceInput: {
    minWidth: 60,
    padding: spacing.none,
    color: colors.text,
    fontSize: 32,
    fontWeight: fontWeights.black,
    textAlign: "center",
  },

  paceUnit: {
    marginTop: spacing.xs,
    color: colors.primary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.8,
  },

  paceSeparator: {
    marginHorizontal: spacing.md,
    color: colors.primary,
    fontSize: 30,
    fontWeight: fontWeights.black,
  },

  dateInputContainer: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.md,
    paddingLeft: spacing.md,
    paddingRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.surfaceMuted,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceElevated,
  },

  dateInput: {
    flex: 1,
    color: colors.text,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.bold,
  },

  dateBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.primaryMuted,
  },

  dateBadgeText: {
    color: colors.primary,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.extrabold,
    letterSpacing: 0.8,
  },

  notesInput: {
    minHeight: 128,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.body,
  },

  characterCounter: {
    marginTop: spacing.xs,
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.bold,
    textAlign: "right",
  },

  validationCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: spacing.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.surfaceOrange,
    borderRadius: radii.lg,
    backgroundColor: colors.primaryMuted,
  },

  validationIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.pill,
  },

  validationIconText: {
    color: colors.primary,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.black,
  },

  validationContent: {
    flex: 1,
  },

  validationTitle: {
    color: colors.primary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.extrabold,
    lineHeight: lineHeights.bodySmall,
  },

  validationText: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontSize: fontSizes.bodySmall,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.body,
  },

  saveButton: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
  },

  saveButtonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },

  saveButtonDisabled: {
    opacity: 0.55,
  },

  saveButtonText: {
    color: colors.background,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.black,
  },

  saveButtonArrow: {
    marginLeft: spacing.md,
    color: colors.background,
    fontSize: 24,
    fontWeight: fontWeights.black,
  },

  footerText: {
    marginTop: spacing.md,
    color: colors.textMuted,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.regular,
    lineHeight: lineHeights.bodySmall,
    textAlign: "center",
  },
});
