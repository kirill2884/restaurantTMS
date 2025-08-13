import { ReservationDto } from "@/types/dto/ResrvationDto";


export async function createReservation(reservation: ReservationDto) {
    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reservation),
    });

    if (!res.ok) throw new Error("Ошибка при создании брони");

    return res.json();
  }

export async function updateReservation(reservation: ReservationDto, id:number) {
    const res = await fetch(`/api/reservations/${id}/update`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reservation),
    });

    if (!res.ok) throw new Error("API Ошибка при обновлении брони");

    return res.json();
  }

export async function cancelReservation(id: number) {
    const res = await fetch(`/api/reservations/${id}/cancel`, {
      method: "POST",
    });

    if (!res.ok) throw new Error("Ошибка при отмене брони");

    return res.json();
  }

  export async function seatReservation(id: number) {
    const res = await fetch(`/api/reservations/${id}/seat`, {
      method: "POST",
    });

    if (!res.ok) throw new Error("Ошибка при обновлении брони");

    return res.json();
  }

  export async function compliteReservation(id: number) {
    const res = await fetch(`/api/reservations/${id}/complite`, {
      method: "POST",
    });

    if (!res.ok) throw new Error("Ошибка при завершении брони");

    return res.json();
  }



