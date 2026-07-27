import { supabase } from "../lib/supabase/client";
import type { Run } from "../types/run";

export type CreateRunInput = {
  userId: string;
  distanceKm: number;
  paceSecondsPerKm: number;
  activityDate: string;
  notes?: string | null;
};

export async function createRun(
  input: CreateRunInput,
): Promise<Run> {
  const { data, error } = await supabase
    .from("runs")
    .insert({
      user_id: input.userId,
      distance_km: input.distanceKm,
      pace_seconds_per_km: input.paceSecondsPerKm,
      activity_date: input.activityDate,
      source: "manual",
      notes: input.notes ?? null,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error(
      "Supabase non ha restituito la corsa appena creata.",
    );
  }

  return data as Run;
}

export async function getMyRuns(): Promise<Run[]> {
  const { data, error } = await supabase
    .from("runs")
    .select(
      "id, user_id, distance_km, pace_seconds_per_km, activity_date, source, status, notes, created_at",
    )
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
