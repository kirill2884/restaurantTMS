import { Reservation, Table, TableStatus } from "@prisma/client";

export type TableTypeExtended = Table & {
  status?: TableStatus;
  reservation?: Reservation;
};