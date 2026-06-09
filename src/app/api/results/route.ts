import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });

  const { lessonId, wpm, accuracy, duration, layout } = await req.json();
  const result = await prisma.typingResult.create({
    data: { userId: session.user.id, lessonId, wpm, accuracy, duration, layout },
  });
  return NextResponse.json(result);
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });

  const results = await prisma.typingResult.findMany({
    where: { userId: session.user.id },
    include: { lesson: true },
    orderBy: { createdAt: "desc" },
    take: 20,
  });
  return NextResponse.json(results);
}
