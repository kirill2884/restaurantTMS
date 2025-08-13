import React from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { TableFormData } from "@/types/forms/TableFormData";
import { TableTypeExtended } from "@/types/TableTypeExtended";


type Props = {
  data: TableFormData;
  onChange: (field: keyof TableFormData, value: string | number) => void;
  onSubmit: () => void;
  onCancel: () => void;
  onDelete: (id:number) => void
  title?: string;
  selectedTable?:TableTypeExtended|null
}

const TableForm: React.FC<Props> = ({
  data,
  onChange,
  onSubmit,
  onCancel,
  onDelete,
  title = "Добавить новый столик",
}) => {


  return (
    <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: 'background.paper',
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
          minWidth: 300,
        }}>
      <Typography variant="h6" mb={2}>
        {title}
      </Typography>
      <Stack spacing={2}>
        <TextField
          label="Имя столика"
          value={data.name}
          onChange={(e) => onChange("name", e.target.value)}
          fullWidth
        />
        <TextField
          label="Вместимость"
          type="number"
          inputProps={{ min: 1 }}
          value={data.capacity}
          onChange={(e) => onChange("capacity", Number(e.target.value))}
          fullWidth
        />
        <TextField
          label="Координата X"
          type="number"
          value={data.x}
          onChange={(e) => onChange("x", Number(e.target.value))}
          fullWidth
        />
        <TextField
          label="Координата Y"
          type="number"
          value={data.y}
          onChange={(e) => onChange("y", Number(e.target.value))}
          fullWidth
        />
        <Box display="flex" justifyContent="flex-end" gap={2}>
          <Button variant="contained" onClick={() => onDelete(data.id!)}>
            Удалить
          </Button>
          <Button variant="outlined" onClick={onCancel}>
            Отмена
          </Button>
          <Button variant="contained" onClick={onSubmit}>
            Сохранить
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};

export default TableForm;
