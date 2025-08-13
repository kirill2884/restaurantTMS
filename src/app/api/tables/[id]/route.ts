import { NextResponse } from "next/server";
import { deleteTable } from "@/services/TablesDBService";
import { TableTypeExtended } from "@/types/TableTypeExtended";

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const tableId = Number(id); 

  
  if (isNaN(tableId)) {
   
    return NextResponse.json({ error: "Invalid reservation id" }, { status: 400 });
  }

  try {
    const deletedTable:TableTypeExtended = await deleteTable(tableId);
    return NextResponse.json({ deletedTable });
  } catch (error) {
    console.error("Ошибка при удалении стола ", error);
    return NextResponse.json({ error: "Ошибка при удалении стола" }, { status: 500 });
  }
}