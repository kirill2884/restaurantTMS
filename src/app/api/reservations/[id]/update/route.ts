import { updateReservation } from "@/services/ReservationDBService";
import { ReservationDto } from "@/types/dto/ResrvationDto";
import { Reservation } from "@prisma/client";
import { NextResponse } from "next/server";


export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const reservationId = Number(id);
  const data: ReservationDto = await req.json();
  if (isNaN(reservationId)) {
    return NextResponse.json({ error: "Invalid reservation id" }, { status: 400 });
  }

  try {
    const updatedReservation:Reservation = await updateReservation(data, reservationId);
    return NextResponse.json({ updatedReservation });
  } catch (error) {
    console.error("Ошибка при обновлении брони ", error);
    return NextResponse.json({ error: "Ошибка при обновлении брони" }, { status: 500 });
  }
}