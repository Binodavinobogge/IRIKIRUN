import { getMyRuns } from "./runs";
import type { Run } from "../types/run";

export type AthleteDashboard = {
  validatedDistanceKm: number;
  validatedRunsCount: number;
  averagePaceSecondsPerKm: number | null;
  runsInReviewCount: number;
  latestRun: Run | null;
};

function calculateWeightedAveragePace(
  runs: Run[],
): number | null {
  const totalDistance = runs.reduce(
    (sum, run) => sum + run.distance_km,
    0,
  );

  if (totalDistance <= 0) {
    return null;
  }

  const totalRunningSeconds = runs.reduce(
    (sum, run) =>
      sum +
      run.pace_seconds_per_km * run.distance_km,
    0,
  );

  return Math.round(
    totalRunningSeconds / totalDistance,
  );
}

export async function getAthleteDashboard(): Promise<AthleteDashboard> {
  const runs = await getMyRuns();

  const validatedRuns = runs.filter(
    (run) => run.status === "validated",
  );

  const validatedDistanceKm = validatedRuns.reduce(
    (sum, run) => sum + run.distance_km,
    0,
  );

  const runsInReviewCount = runs.filter(
    (run) => run.status === "in_review",
  ).length;

  return {
    validatedDistanceKm,
    validatedRunsCount: validatedRuns.length,
    averagePaceSecondsPerKm:
      calculateWeightedAveragePace(validatedRuns),
    runsInReviewCount,
    latestRun: runs[0] ?? null,
  };
}
