
import { AnalyticsData } from "@/types/AnalyticsData";
import { PrismaClient, ReservationStatus } from "@prisma/client";

 const prisma = new PrismaClient();

export async function getAnalytics(dateFrom: Date, dateTo: Date): Promise<AnalyticsData> {
  // --- 1. Количество посетителей ---
  const visitorsAgg = await prisma.reservation.aggregate({
    _sum: { guestsCount: true },
    where: {
      status: { in: [ReservationStatus.BOOKED, ReservationStatus.SEATED, ReservationStatus.COMPLETED] },
      datetimeFrom: { gte: dateFrom },
      datetimeTo: { lte: dateTo },
    },
  });

  const visitorsCount = visitorsAgg._sum.guestsCount || 0;

  // --- 2. Часы пик ---
  const reservations = await prisma.reservation.findMany({
    where: {
      status: { in: [ReservationStatus.BOOKED, ReservationStatus.SEATED] },
      datetimeFrom: { gte: dateFrom },
      datetimeTo: { lte: dateTo },
    },
    select: { datetimeFrom: true },
  });

  const peakHoursMap: Record<number, number> = {};
  reservations.forEach((r) => {
    const hour = new Date(r.datetimeFrom).getHours();
    peakHoursMap[hour] = (peakHoursMap[hour] || 0) + 1;
  });

  const peakHours = Object.entries(peakHoursMap).map(([hour, count]) => ({
    hour: Number(hour),
    count,
  }));

  // --- 3. Среднее время пребывания ---
  const completedReservations = await prisma.reservation.findMany({
    where: {
      status: { in: [ReservationStatus.COMPLETED, ReservationStatus.SEATED] },
      datetimeFrom: { gte: dateFrom },
      datetimeTo: { lte: dateTo },
    },
    select: { datetimeFrom: true, datetimeTo: true },
  });

  const avgDurationMs =
    completedReservations.reduce(
      (sum, r) => sum + (r.datetimeTo.getTime() - r.datetimeFrom.getTime()),
      0
    ) / (completedReservations.length || 1);

  const avgDurationMin = avgDurationMs / 1000 / 60;

  return { visitorsCount, peakHours, avgDurationMin };
}
