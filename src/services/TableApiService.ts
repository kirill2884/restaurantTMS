import { TableDto } from "@/types/dto/TableDto";
import { TableTypeExtended } from "@/types/TableTypeExtended";
import { Table } from "@prisma/client";

const API_URL = "/api/tables";

export async function fetchTablesByDate(dateFrom: string, dateTo: string,) {
  const res = await fetch(`/api/tables?dateFrom=${encodeURIComponent(dateFrom)}&dateTo=${encodeURIComponent(dateTo)}`);

  if (!res.ok) {
    throw new Error(`Ошибка загрузки столов: ${res.statusText}`);
  }

  return res.json();
}

export async function fetchAllTables() {
  const res = await fetch(`${API_URL}`);

  if (!res.ok) {
    throw new Error(`Ошибка загрузки столов: ${res.statusText}`);
  }

  return res.json();
}

export async function createTable(newTable: TableDto): Promise<TableTypeExtended> {
  const response = await fetch(`${API_URL}/createTable`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newTable),
  });

  if (!response.ok) {
    throw new Error("Ошибка при сохранении");
  }

  const data = await response.json();  
  return data.createdTable;
}

export async function updateTable(table: TableDto): Promise<Table> {
  const response = await fetch(`${API_URL}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(table),
  });

  if (!response.ok) {
    throw new Error("Ошибка при сохранении");
  }

  return await response.json();
}

export async function updatePositions(tables: TableDto[]): Promise<void> {
  const res = await fetch(`${API_URL}/updatePositions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tables),
  });
  if (!res.ok) throw new Error("Ошибка при сохранении");
}

export async function deleteTable(id: number): Promise<Table> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Ошибка при удалении стола API");
  }

  return await response.json();
}
