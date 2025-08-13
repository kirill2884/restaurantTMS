import { cancelReservation } from "@/services/ReservationDBService";
import { Reservation } from "@prisma/client";
import { NextResponse } from "next/server";

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const reservationId = Number(id); 

  
  if (isNaN(reservationId)) {
    return NextResponse.json({ error:"Invalid reservation id" }, { status: 400 });
  }

  try {
    const canceledReservation:Reservation = await cancelReservation(reservationId);
    return NextResponse.json({ canceledReservation });
  } catch (error) {
      console.error("Ошибка при отмене брони:", error);
      return NextResponse.json({ error: "Ошибка при отмене брони" }, { status: 500 });
  }
}