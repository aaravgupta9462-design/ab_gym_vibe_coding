import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";

const goalSchema = z.object({
  type: z.string().min(1, "Goal type is required"),
  title: z.string().min(2, "Goal title is required"),
  target: z.number().min(0.01, "Target value must be positive"),
  current: z.number().min(0, "Current value must be non-negative"),
  unit: z.string().min(1, "Unit is required"),
  deadline: z.string().min(1, "Deadline is required"),
});

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const goals = await db.fitnessGoal.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, goals });
  } catch (error) {
    console.error("GET goals error:", error);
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
    const validatedData = goalSchema.parse(body);

    const goal = await db.fitnessGoal.create({
      data: {
        userId: session.user.id,
        type: validatedData.type,
        title: validatedData.title,
        target: validatedData.target,
        current: validatedData.current,
        unit: validatedData.unit,
        deadline: new Date(validatedData.deadline),
        status: "IN_PROGRESS",
      },
    });

    return NextResponse.json({ success: true, goal }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    console.error("POST goal error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, current, status } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Goal ID is required" }, { status: 400 });
    }

    const updateData: any = {};
    if (current !== undefined) updateData.current = parseFloat(current);
    if (status !== undefined) updateData.status = status;

    await db.fitnessGoal.updateMany({
      where: { id, userId: session.user.id },
      data: updateData,
    });

    return NextResponse.json({ success: true, message: "Goal updated successfully" });
  } catch (error) {
    console.error("PATCH goal error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Goal ID is required" }, { status: 400 });
    }

    await db.fitnessGoal.deleteMany({
      where: { id, userId: session.user.id },
    });

    return NextResponse.json({ success: true, message: "Goal deleted successfully" });
  } catch (error) {
    console.error("DELETE goal error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
