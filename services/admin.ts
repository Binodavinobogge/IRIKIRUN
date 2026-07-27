import { supabase } from "../lib/supabase/client";
import type { Run } from "../types/run";

export type AdminRunDecision =
  | "validated"
  | "rejected";

export async function getRunsInReview(): Promise<Run[]> {
  const { data, error } = await supabase
    .from("runs")
    .select(
      "id, user_id, distance_km, pace_seconds_per_km, activity_date, source, status, notes, created_at",
    )
    .eq("status", "in_review")
    .order("activity_date", {
      ascending: false,
    })
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function reviewRun(
  runId: string,
  decision: AdminRunDecision,
): Promise<Run> {
  const { data, error } = await supabase
    .from("runs")
    .update({
      status: decision,
    })
    .eq("id", runId)
    .eq("status", "in_review")
    .select(
      "id, user_id, distance_km, pace_seconds_per_km, activity_date, source, status, notes, created_at",
    )
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error(
      "La corsa non è più disponibile per la revisione.",
    );
  }

  return data;
}

export async function approveRun(
  runId: string,
): Promise<Run> {
  return reviewRun(runId, "validated");
}

export async function rejectRun(
  runId: string,
): Promise<Run> {
  return reviewRun(runId, "rejected");
}
