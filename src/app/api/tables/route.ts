import { NextResponse } from "next/server";
import { getAllTables, getTablesWithStatusByDate, updateTable} from "../../../services/TablesDBService";
import { Table } from "@prisma/client";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const dateFromParam = url.searchParams.get("dateFrom");
  const dateToParam = url.searchParams.get("dateTo");
  if (dateFromParam && dateToParam) {
        const dateFrom = new Date(dateFromParam);
        const dateTo= new Date(dateToParam);
        return await getTablesByDateWithStatus(dateFrom,dateTo);
  }
    return await getTables();

}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ error: "Missing table ID" }, { status: 400 });
    }
    const updatedTable: Table = await updateTable(body);
    return NextResponse.json(updatedTable);
  } catch (error) {
    console.error("Internal error ", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

async function getTables(){
    try {
        const tables = await getAllTables();
        return NextResponse.json(tables);
    } catch (error) {
        console.error("Internal error ", error);
        return NextResponse.json({ error: "Internal error" }, { status: 500 });
    }
}

async function getTablesByDateWithStatus(dateFrom:Date,dateTo:Date) {
    try {
        const tables = await getTablesWithStatusByDate(dateFrom,dateTo);
        return NextResponse.json(tables);
    } catch (error) {
        console.error("Internal error ", error);
        return NextResponse.json({ error: "Internal error" }, { status: 500 });
    }    
}
