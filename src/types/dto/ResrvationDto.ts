import { ReservationFormData } from "../forms/ReservationFormData";

export type ReservationDto = {
  id?: number;
  fullName: string;
  phone: string;
  tableId: number;
  guestsCount:number;
  specialReq:string;
  datetimeFrom:string;
  datetimeTo:string;
  durationMin:number;
  date: string; 
}

export function toReservationsDto(data:ReservationFormData):ReservationDto {
    return {
        tableId:data.tableId,
        date:data.date,
        datetimeFrom:data.datetimeFrom,
        datetimeTo:data.datetimeTo,
        durationMin:data.durationMin,
        fullName:data.fullName,
        guestsCount:data.guestsCount,
        phone:data.phone,
        specialReq:data.specialReq
    }
}