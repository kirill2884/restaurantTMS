import { TableTypeExtended } from "../TableTypeExtended";

export type TableDto = {
  id: number;
  name: string;
  capacity: number;
  x: number | null;
  y: number | null;
};


export function toTableDto(table: TableTypeExtended): TableDto{
  return {
      id:table.id,
      name:table.name,
      capacity:table.capacity,
      x:table.x,
      y:table.y
  }
}