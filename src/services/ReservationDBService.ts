import { ReservationDto } from "@/types/dto/ResrvationDto";
import { PrismaClient, Reservation, ReservationStatus } from "@prisma/client";

 const prisma = new PrismaClient();


  export async function createReservation(data: ReservationDto): Promise<Reservation> {
  const dateTimeTo:Date = new Date(data.datetimeFrom) 
  dateTimeTo.setHours(dateTimeTo.getHours() + data.durationMin)
  const created = await prisma.reservation.create({
    data: {
      tableId: data.tableId,
      guestName: data.fullName,
      phone: data.phone,
      guestsCount: data.guestsCount,
      specialReq: data.specialReq,
      datetimeFrom: new Date(data.datetimeFrom).toISOString(),
      datetimeTo: dateTimeTo.toISOString(),
      durationMin:data.durationMin
    },
  });
  
    return created;
  }

export async function cancelReservation(reservationId: number): Promise<Reservation> {
    const reservation = await prisma.reservation.update({
      where: { id: reservationId },
      data: { status: ReservationStatus.CANCELLED }, 
    });
  
    return reservation;
  }

  export async function seatStatusReservation(reservationId: number): Promise<Reservation> {
    console.log("seat");
    
    const reservation = await prisma.reservation.update({
      where: { id: reservationId },
      data: { status: ReservationStatus.SEATED, datetimeFrom: new Date()}, 
    });
  
    return reservation;
  }

  export async function compliteStatusReservation(reservationId: number): Promise<Reservation> {
    console.log("complite");
    const reservation = await prisma.reservation.update({
      where: { id: reservationId },
      data: { status: ReservationStatus.COMPLETED, datetimeTo: new Date()}, 
    });
  
    return reservation;
  }

export async function updateReservation(reservation: ReservationDto, id: number): Promise<Reservation> {
  try {
    console.log("update data");
    console.log(reservation);
    console.log(id);
    
    const updated = await prisma.reservation.update({
      where: { id },
      data: {
            table: {
                connect: { id: reservation.tableId }
            },
            guestName: reservation.fullName,
            phone: reservation.phone,
            guestsCount: reservation.guestsCount,
            datetimeFrom: new Date(reservation.datetimeFrom),
            datetimeTo: new Date(reservation.datetimeTo),
            durationMin: reservation.durationMin,
            specialReq: reservation.specialReq
            }
    });
    return updated;
  } catch (error) {
    console.log(error);
    throw new Error("Бронь не найдена или ошибка обновления");
  }
}

  


    