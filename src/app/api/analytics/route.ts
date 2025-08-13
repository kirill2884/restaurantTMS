import { getAnalytics } from "@/services/AnaliticsDDService";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const dateFromStr = url.searchParams.get("dateFrom");
    const dateToStr = url.searchParams.get("dateTo");

    if (!dateFromStr || !dateToStr) {
      return NextResponse.json({ error: "Не указаны dateFrom или dateTo" }, { status: 400 });
    }

    const dateFrom = new Date(dateFromStr);
    const dateTo = new Date(dateToStr);

    const analytics = await getAnalytics(dateFrom, dateTo);

    return NextResponse.json(analytics);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Ошибка при получении аналитики" }, { status: 500 });
  }
}