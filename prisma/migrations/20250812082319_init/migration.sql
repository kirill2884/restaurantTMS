-- CreateEnum
CREATE TYPE "public"."ReservationStatus" AS ENUM ('BOOKED', 'CANCELLED', 'COMPLETED', 'SEATED');

-- CreateEnum
CREATE TYPE "public"."TableStatus" AS ENUM ('FREE', 'OCCUPIED', 'RESERVED');

-- CreateTable
CREATE TABLE "public"."Table" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "capacity" INTEGER NOT NULL,
    "x" INTEGER,
    "y" INTEGER,
    "width" INTEGER,
    "height" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Table_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Reservation" (
    "id" SERIAL NOT NULL,
    "guestName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "guestsCount" INTEGER NOT NULL,
    "datetimeFrom" TIMESTAMP(3) NOT NULL,
    "durationMin" INTEGER NOT NULL,
    "datetimeTo" TIMESTAMP(3) NOT NULL,
    "tableId" INTEGER,
    "status" "public"."ReservationStatus" NOT NULL DEFAULT 'BOOKED',
    "specialReq" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Reservation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Table_name_key" ON "public"."Table"("name");

-- AddForeignKey
ALTER TABLE "public"."Reservation" ADD CONSTRAINT "Reservation_tableId_fkey" FOREIGN KEY ("tableId") REFERENCES "public"."Table"("id") ON DELETE SET NULL ON UPDATE CASCADE;
