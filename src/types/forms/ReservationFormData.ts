export type ReservationFormData = {
  id?:number,
  fullName: string;
  phone: string;
  tableId: number;
  guestsCount:number;
  specialReq:string;
  datetimeFrom:string;
  datetimeTo:string;
  durationMin:number;
  date: string; 
};