import { ReservationFormData } from "@/types/forms/ReservationFormData";
import { TableTypeExtended } from "@/types/TableTypeExtended";
import { toDateTimeLocalString } from "@/utils/DateFunctions";

import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";

type Props = {
  selectedTable: TableTypeExtended | null;
  setSelectedTableFn: (table: TableTypeExtended | null) => void;
  onSubmit: (data: ReservationFormData, upd: boolean) => void;
  onCancelReservation: (id: number | undefined) => void;
  onSeat: (id: number | undefined) => void;
  onComplite: (id: number | undefined) => void;
};

const ReservationForm: React.FC<Props> = ({
  selectedTable,
  setSelectedTableFn,
  onSubmit,
  onCancelReservation,
  onComplite,
  onSeat,
}) => {
  const [errors, setErrors] = useState<{ [K in keyof ReservationFormData]?: string }>({});

  const [formData, setFormData] = useState<ReservationFormData>({
    fullName: selectedTable?.reservation?.guestName ?? "",
    phone: selectedTable?.reservation?.phone ?? "",
    tableId: selectedTable?.id ?? 0,
    date: new Date().toISOString().slice(0, 10),
    datetimeFrom: selectedTable?.reservation?.datetimeFrom
      ? toDateTimeLocalString(selectedTable.reservation.datetimeFrom)
      : toDateTimeLocalString(new Date()),
    datetimeTo: selectedTable?.reservation?.datetimeTo
      ? toDateTimeLocalString(selectedTable.reservation.datetimeTo)
      : toDateTimeLocalString(new Date()),
    durationMin: selectedTable?.reservation?.durationMin ?? 1,
    guestsCount: selectedTable?.reservation?.guestsCount ?? 1,
    specialReq: selectedTable?.reservation?.specialReq ?? "",
    id: selectedTable?.reservation?.id ?? undefined,
  });

  const handleChange = (field: keyof ReservationFormData, value: string | number) => {
    setFormData((prev: ReservationFormData) => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "ФИО обязательно";
    if (!formData.phone.trim()) newErrors.phone = "Телефон обязателен";
    if (!formData.guestsCount || formData.guestsCount < 1) newErrors.guestsCount = "Введите количество гостей";
    if (!formData.datetimeFrom) newErrors.datetimeFrom = "Дата и время обязательны";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <Box
      sx={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        bgcolor: "background.paper",
        borderRadius: 2,
        boxShadow: 24,
        p: 4,
        minWidth: 300,
      }}
    >
      {selectedTable && (
        <>
          <Typography id="modal-title" variant="h6" component="h2" mb={2}>
            Столик {selectedTable.name}
          </Typography>
          <Typography>Вместимость: {selectedTable.capacity}</Typography>
          <Typography>Статус: {selectedTable.status}</Typography>

          <TextField
            label="ФИО"
            value={formData.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            fullWidth
            sx={{ mt: 2 }}
            error={!!errors.fullName}
            helperText={errors.fullName}
          />
          <TextField
            label="Телефон"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            fullWidth
            sx={{ mt: 2 }}
            error={!!errors.phone}
            helperText={errors.phone}
          />
          <TextField
            label="Количество гостей"
            type="number"
            value={formData.guestsCount}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val >= 1 && val <= (selectedTable?.capacity ?? 1)) {
                handleChange("guestsCount", val);
              }
            }}
            fullWidth
            sx={{ mt: 2 }}
            inputProps={{
              min: 1,
              max: selectedTable?.capacity ?? 1,
            }}
            error={!!errors.guestsCount}
            helperText={errors.guestsCount}
          />
          <TextField
            label="Примечание"
            value={formData.specialReq}
            onChange={(e) => handleChange("specialReq", e.target.value)}
            fullWidth
            sx={{ mt: 2 }}
          />
          <TextField
            label="Дата и время"
            type="datetime-local"
            value={formData.datetimeFrom}
            onChange={(e) => handleChange("datetimeFrom", e.target.value)}
            fullWidth
            sx={{ mt: 2 }}
            InputLabelProps={{
              shrink: true,
            }}
            error={!!errors.datetimeFrom}
            helperText={errors.datetimeFrom}
          />
          <TextField
            label="Количество часов"
            type="number"
            value={formData.durationMin}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (val >= 1) handleChange("durationMin", val);
            }}
            fullWidth
            sx={{ mt: 2 }}
            inputProps={{
              min: 1,
            }}
          />
          <Box mt={3} display="flex" justifyContent="flex-end" gap={2}>
            {formData.id && (
              <Box>
                <Button
                  variant="contained"
                  onClick={() => {
                    onComplite(formData.id);
                    setSelectedTableFn(null);
                  }}
                >
                  Стол освободился
                </Button>
                <Button
                  sx={{ ml: 1 }}
                  variant="contained"
                  onClick={() => {
                    onSeat(formData.id);
                    setSelectedTableFn(null);
                  }}
                >
                  Гость пришел
                </Button>
              </Box>
            )}

            <Button
              variant="contained"
              onClick={() => {
                if (!validateForm()) return;
                onSubmit(formData, !!formData.id);
                setSelectedTableFn(null);
              }}
            >
              {formData.id ? "Редактировать" : "Забронировать"}
            </Button>

            {formData.id && (
              <Button
                variant="contained"
                onClick={() => {
                  onCancelReservation(formData.id);
                  setSelectedTableFn(null);
                }}
              >
                Отменить бронь
              </Button>
            )}

            <Button variant="outlined" onClick={() => setSelectedTableFn(null)}>
              Закрыть
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
};

export default ReservationForm;
