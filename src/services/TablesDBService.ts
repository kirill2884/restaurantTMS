import { TableTypeExtended } from "@/types/TableTypeExtended";
import { PrismaClient, ReservationStatus, Table, Reservation } from "@prisma/client";

const prisma = new PrismaClient();

export async function getTablesWithStatusByDate(dateFrom: Date,dateTo: Date): Promise<(TableTypeExtended & { reservation?: Reservation })[]> {
  const dayStart = new Date(dateFrom);
  const dayEnd = new Date(dateTo);

  const tables = await prisma.table.findMany({
    where: {
        deleted: false, 
      },
    include: {
      reservations: {
        where: {
          AND: [
            { status: { in: [ReservationStatus.BOOKED, ReservationStatus.SEATED] } },
            { datetimeFrom: { lte: dayEnd } },
            { datetimeTo: { gte: dayStart } },
          ],
        },
      },
    },
  });

  return tables.map((table) => ({
    ...table,
    reservation: table.reservations.length > 0 ? table.reservations[0] : undefined,
  }));
}

export async function getAllTables():Promise<Table[]> {
  const tables:Table[] = await prisma.table.findMany({
    where:{
      deleted: false
    }
  });

  return tables
}

export async function updateTablesPositions(tables: Table[]) {
  const updatePromises = tables.map(table =>
    prisma.table.update({
      where: { id: table.id },
      data: {
        x: table.x,
        y: table.y,
      },
    })
  );

  await Promise.all(updatePromises);
}

export async function createTable(data: Table): Promise<TableTypeExtended> {
  const table = await prisma.table.create({
    data: {
      name: data.name,
      capacity: data.capacity,
      x: data.x,
      y: data.y,
    },
  });

  return table;
}

export async function updateTable(tableData: Partial<Table> & { id: number }): Promise<Table> {
    
  return prisma.table.update({
    where: { id: tableData.id },
    data: tableData,
  });
}

export async function deleteTable(id: number ): Promise<Table> {
    
  return prisma.table.update({
    where: { id: id },
    data: {
      deleted:true,
      deletedAt:new Date()
    },
  });
}