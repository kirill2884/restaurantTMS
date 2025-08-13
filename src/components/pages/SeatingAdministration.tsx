import React, { useEffect, useState } from "react";
import { Box, Button, CSSProperties } from "@mui/material";
import { TableTypeExtended } from "@/types/TableTypeExtended";
import SeatingsArea from "../areas/SeatingArea";
import { TableFormData } from "@/types/forms/TableFormData";
import ModalWindow from "../common/ModalWindow";
import TableForm from "../forms/TableForm";
import { TableDto, toTableDto } from "@/types/dto/TableDto";
import { createTable, deleteTable, fetchAllTables, updatePositions, updateTable } from "@/services/TableApiService";

const SeatingAdministration: React.FC = () => {



  const [tables, setTables] = useState<TableTypeExtended[]>([]);
  const [selectedTable, setSelectedTable] = useState<TableTypeExtended | null>(null);

  const [openAddModal, setOpenAddModal] = useState(false);

  const [formData, setFormData] = useState<TableFormData>({
    name: "",
    capacity: 2,
    x: 0,
    y: 0,
  });

  const areaStyle:CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      p: 4,
    }

  useEffect(() => {
    fetchAllTables()
      .then(setTables)
      .catch(console.error);
  }, []);

  useEffect(() => {
  if (selectedTable) {
    setFormData({
      id:selectedTable.id,
      name: selectedTable.name,
      capacity: selectedTable.capacity,
      x: selectedTable.x ?? 0,
      y: selectedTable.y ?? 0,
    });
  }
}, [selectedTable]);

  const handleFormChange = (field: keyof TableFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdatePosition = async () => {
    try {
      await updatePositions(tables.map(table => toTableDto(table)));
      alert("Позиции столов успешно сохранены!");
    } catch (e) {
      alert("Ошибка сохранения: " + e);
    }
  };

  const handleAddNewTable = async () => {
    if (!formData.name.trim()) {
      alert("Введите имя столика");
      return;
    }
    if (formData.capacity < 1) {
      alert("Вместимость должна быть не меньше 1");
      return;
    }

    const newTable:TableDto  = {
      id: Math.max(0, ...tables.map((t) => t.id)) + 1,
      name: formData.name,
      capacity: formData.capacity,
      x: formData.x,
      y: formData.y,
    };

    try {
        const created = await createTable(newTable);
        console.log(created);
        
        setTables([...tables, created]);
        setOpenAddModal(false);
        setFormData({ name: "", capacity: 2, x: 0, y: 0 });
    } catch (e) {
        alert('Ошибка сохранения: ' + e);
    }
  };

  const handleUpdateTable = async () => {
    if (!formData.name.trim()) {
      alert("Введите имя столика");
      return;
    }
    if (formData.capacity < 1) {
      alert("Вместимость должна быть не меньше 1");
      return;
    }
    const tableForUpd: TableDto = {
      id:selectedTable!.id,
      name: formData.name,
      capacity: formData.capacity,
      x: formData.x,
      y: formData.y,
    };

    try {
        const updatedTable = await updateTable(tableForUpd);
        setTables(tables.map(t => t.id === updatedTable.id ? updatedTable : t));
        setSelectedTable(null);
    } catch (e) {
        alert('Ошибка сохранения: ' + e);
    }
  };

  const handlePositionChange = (id: number, x: number, y: number) => {
    setTables((prev) =>
      prev.map((t) => (t.id === id ? { ...t, x, y } : t))
    );
  };

  const handleDeleteTable = async (id: number) => {
    try {
        await deleteTable(id);
        setTables((prev) => prev.filter((t) => t.id !== id)); 
        setSelectedTable(null);
    } catch (e) {
        alert('Ошибка удаления: ' + e);
    }
  };

return (
  <Box sx={areaStyle}>
     <Button variant="contained" color="primary" sx={{ mb: 3, alignSelf: "center" }} onClick={() => setOpenAddModal(true)}>
        Добавить стол
      </Button>
          <Button sx={{ mb: 3, alignSelf: "center" }} variant="contained" onClick={handleUpdatePosition}>
        Сохранить новые позиции столов
      </Button>
         <SeatingsArea tables={tables} setSelectedTableFn={setSelectedTable} draggable onPositionChange={handlePositionChange}></SeatingsArea>
      <ModalWindow open = {openAddModal} onCloseFn={() => setOpenAddModal(false)} 
        component={<TableForm onDelete={handleDeleteTable} data={formData} onCancel={() => setOpenAddModal(false)}
        onChange={handleFormChange} onSubmit={handleAddNewTable} title="Создать столик">
           </TableForm>}>
      </ModalWindow>
      <ModalWindow open = {!!selectedTable} onCloseFn={() => setSelectedTable(null)} 
        component={<TableForm onDelete={handleDeleteTable} data={formData} onCancel={() => setSelectedTable(null)}
        onChange={handleFormChange} onSubmit={handleUpdateTable} title="Изменить столик">
           </TableForm>}>
      </ModalWindow>
  </Box>
);

};

export default SeatingAdministration;
