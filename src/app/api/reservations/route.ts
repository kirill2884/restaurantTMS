import { NextResponse } from "next/server";

import { ReservationDto } from "@/types/dto/ResrvationDto";
import { Reservation } from "@prisma/client";
import { createReservation } from "@/services/ReservationDBService";

export async function POST(req: Request) {
  try {
    const data: ReservationDto = await req.json();
    const createdReservation:Reservation = await createReservation(data);
    return NextResponse.json({ success: true, reservations:createdReservation });
  } catch (error) {
    console.error("Ошибка сохранения брони ", error);
    return NextResponse.json({ error: "Ошибка сохранения брони" }, { status: 500 });
  }
}
