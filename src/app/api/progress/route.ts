import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";

const progressSchema = z.object({
  weight: z.number().nullable().optional(),
  bodyFat: z.number().nullable().optional(),
  chest: z.number().nullable().optional(),
  waist: z.number().nullable().optional(),
  hips: z.number().nullable().optional(),
  biceps: z.number().nullable().optional(),
  thighs: z.number().nullable().optional(),
  notes: z.string().optional(),
  date: z.string().optional(),
});

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const progress = await db.progressEntry.findMany({
      where: { userId: session.user.id },
      orderBy: { date: "desc" },
    });

    return NextResponse.json({ success: true, progress });
  } catch (error) {
    console.error("GET progress error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = progressSchema.parse(body);

    const progress = await db.progressEntry.create({
      data: {
        userId: session.user.id,
        weight: validatedData.weight,
        bodyFat: validatedData.bodyFat,
        chest: validatedData.chest,
        waist: validatedData.waist,
        hips: validatedData.hips,
        biceps: validatedData.biceps,
        thighs: validatedData.thighs,
        notes: validatedData.notes,
        date: validatedData.date ? new Date(validatedData.date) : new Date(),
      },
    });

    return NextResponse.json({ success: true, progress }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    console.error("POST progress error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
