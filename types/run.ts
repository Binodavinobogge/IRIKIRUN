export type RunStatus =
  | "validated"
  | "rejected"
  | "in_review";

export type RunSource =
  | "manual"
  | "strava"
  | "garmin"
  | "gpx"
  | "fit";

export type Run = {
  id: string;
  user_id: string;
  distance_km: number;
  pace_seconds_per_km: number;
  activity_date: string;
  source: RunSource;
  status: RunStatus;
  notes: string | null;
  created_at: string;
};
