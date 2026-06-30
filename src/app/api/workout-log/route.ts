import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";

const logSchema = z.object({
  exerciseId: z.string().min(1, "Exercise is required"),
  sets: z.number().min(1, "Sets must be at least 1"),
  reps: z.number().min(1, "Reps must be at least 1"),
  weight: z.number().min(0, "Weight must be non-negative"),
  duration: z.number().optional(),
  notes: z.string().optional(),
  date: z.string().optional(),
});

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const logs = await db.workoutLog.findMany({
      where: { userId: session.user.id },
      orderBy: { date: "desc" },
      include: { exercise: true },
    });

    return NextResponse.json({ success: true, logs });
  } catch (error) {
    console.error("GET logs error:", error);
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
    const validatedData = logSchema.parse(body);

    const log = await db.workoutLog.create({
      data: {
        userId: session.user.id,
        exerciseId: validatedData.exerciseId,
        sets: validatedData.sets,
        reps: validatedData.reps,
        weight: validatedData.weight,
        duration: validatedData.duration,
        notes: validatedData.notes,
        date: validatedData.date ? new Date(validatedData.date) : new Date(),
      },
    });

    return NextResponse.json({ success: true, log }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    console.error("POST log error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
