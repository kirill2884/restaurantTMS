import { NextResponse } from "next/server";
import { createTable } from "@/services/TablesDBService";
import { TableTypeExtended } from "@/types/TableTypeExtended";

export async function POST(request: Request) {
  try {
    const table = await request.json();
    const createdTable:TableTypeExtended = await createTable(table);
    return NextResponse.json({ success: true, createdTable:createdTable });
  } catch (error) {
    console.error("Ошибка сохранения ", error);
    return NextResponse.json({ error: "Ошибка сохранения" }, { status: 500 });
  }
}