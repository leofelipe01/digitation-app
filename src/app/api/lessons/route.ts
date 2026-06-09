import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const layout = req.nextUrl.searchParams.get("layout") ?? "qwerty";
  const lessons = await prisma.lesson.findMany({
    where: { layout },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json(lessons);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });

  const { title, text, difficulty, layout } = await req.json();
  const lesson = await prisma.lesson.create({ data: { title, text, difficulty, layout } });
  return NextResponse.json(lesson);
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });

  const { id } = await req.json();
  await prisma.lesson.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
