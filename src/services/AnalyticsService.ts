import { AnalyticsData } from "@/types/AnalyticsData";

export async function fetchAnalytics(dateFrom: string, dateTo: string): Promise<AnalyticsData> {
  const res = await fetch(`/api/analytics?dateFrom=${dateFrom}&dateTo=${dateTo}`);
  if (!res.ok) throw new Error("Ошибка при загрузке аналитики");
  const data: AnalyticsData = await res.json();
  return data;
}