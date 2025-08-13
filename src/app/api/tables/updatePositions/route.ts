import { NextResponse } from "next/server";
import { updateTablesPositions } from "@/services/TablesDBService";

export async function POST(request: Request) {
  try {
    const tables = await request.json();
    await updateTablesPositions(tables);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Ошибка сохранения ", error);
    return NextResponse.json({ error: "Ошибка сохранения" }, { status: 500 });
  }
}