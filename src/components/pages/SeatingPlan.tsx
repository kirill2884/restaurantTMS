import React, { useEffect, useState } from "react";
import { Box, CSSProperties } from "@mui/material";
import SeatingsArea from "../areas/SeatingArea";
import ModalWindow from "../common/ModalWindow";
import ReservationForm from "../forms/ReservationForm";
import { ReservationFormData } from "@/types/forms/ReservationFormData";
import { Table } from "@prisma/client";
import DateTimeInput from "../common/DateTimeInput";
import { toDateTimeLocalString } from "@/utils/DateFunctions";
import { fetchTablesByDate } from "@/services/TableApiService";
import { cancelReservation, compliteReservation, createReservation, seatReservation, updateReservation } from "@/services/ReservationApiService";
import { toReservationsDto } from "@/types/dto/ResrvationDto";



const SeatingPlan: React.FC = () => {

  const [dateFrom, setDateFrom] = useState(() => {
    const today = new Date();
    return toDateTimeLocalString(today);
  });

  const [dateTo, setDateTo] = useState(() => {
    const today = new Date();
    today.setHours(today.getHours() + 3);    
    return toDateTimeLocalString(today);
  });

  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [tables, setTables] = useState<Table[]>([]);

  const areaStyle:CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      p: 4,
    }

  useEffect(() => {
    fetchTablesByDate(dateFrom,dateTo)
      .then(setTables)
      .catch(console.error);
  }, [dateFrom,dateTo]);

  const handleReservation = async (reservation:ReservationFormData, upd:boolean) => {
    console.log("reservation ReservationFormData");
    console.log(reservation);
    if(!upd){
      try {
          await createReservation(toReservationsDto(reservation));
          alert("Бронь успешно создана!");
          setSelectedTable(null);
          fetchTablesByDate(dateFrom,dateTo).then(setTables).catch(console.error);
      } catch (e) {
        alert("Ошибка при бронировании: " + e);
      }
    } else {
              try {
          await updateReservation(toReservationsDto(reservation),reservation.id!);
          alert("Бронь успешно обновлена!");
          setSelectedTable(null);
          fetchTablesByDate(dateFrom,dateTo).then(setTables).catch(console.error);
      } catch (e) {
        alert("Ошибка обновления бронировании: " + e);
      }
    }

  }

  const handleSeatReservation = async (id:number|undefined) => {
    try{

      if(!id){
        alert("Отсутствует id "); return;
      }
          await seatReservation(id) 
          setSelectedTable(null);
          fetchTablesByDate(dateFrom,dateTo).then(setTables).catch(console.error);
    } catch(e) {
      alert("Ошибка отмены брони: " + e);
    }
  }

    const handleCompliteReservation = async (id:number|undefined) => {
    try{
      
          if(!id){
            alert("Отсутствует id "); return;
          }

          await compliteReservation(id) 
          setSelectedTable(null);
          fetchTablesByDate(dateFrom,dateTo).then(setTables).catch(console.error);
    } catch(e) {
      alert("Ошибка отмены брони: " + e);
    }
  }

    const handleCancelReservation = async (id:number | undefined) => {
    try{

      if(!id){
        alert("Отсутствует id "); return;
      }
        await cancelReservation(id) 
        setSelectedTable(null);
        fetchTablesByDate(dateFrom,dateTo).then(setTables).catch(console.error);

    } catch(e) {
      alert("Ошибка отмены брони: " + e);
    }
  }

return (
  <Box sx={areaStyle}>
    <DateTimeInput callbackFromFn={setDateFrom} callbackToFn={setDateTo} dateTimeFrom={dateFrom} dateTimeTo={dateTo} title="Выберите дату и время для отображения загруженности"></DateTimeInput>
    <SeatingsArea tables={tables} setSelectedTableFn={setSelectedTable} draggable = {false}></SeatingsArea>
    <ModalWindow open = {!!selectedTable} onCloseFn={() => setSelectedTable(null)} 
                component={<ReservationForm 
                selectedTable={selectedTable} 
                setSelectedTableFn={setSelectedTable} 
                onSubmit={handleReservation} 
                onCancelReservation={handleCancelReservation}
                onComplite={handleCompliteReservation}
                onSeat={handleSeatReservation}></ReservationForm>}></ModalWindow>
  </Box>
);

};

export default SeatingPlan;
