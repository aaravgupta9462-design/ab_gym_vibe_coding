import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const revalidate = 0;

export async function GET() {
  try {
    const exercises = await db.exercise.findMany({
      orderBy: { name: "asc" },
    });
    return NextResponse.json({ success: true, exercises });
  } catch (error) {
    console.error("GET exercises API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
