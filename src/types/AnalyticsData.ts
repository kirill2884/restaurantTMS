export type AnalyticsData = {
  visitorsCount: number;
  peakHours: { hour: number; count: number }[];
  avgDurationMin: number;
}