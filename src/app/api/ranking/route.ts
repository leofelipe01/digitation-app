import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const layout = req.nextUrl.searchParams.get("layout") ?? "qwerty";

  const ranking = await prisma.typingResult.groupBy({
    by: ["userId"],
    where: { layout },
    _max: { wpm: true },
    _avg: { accuracy: true },
    orderBy: { _max: { wpm: "desc" } },
    take: 20,
  });

  const userIds = ranking.map((r) => r.userId);
  const users = await prisma.user.findMany({
    where: { id: { in: userIds } },
    select: { id: true, name: true },
  });

  const result = ranking.map((r, i) => {
    const user = users.find((u) => u.id === r.userId);
    return {
      position: i + 1,
      name: user?.name ?? "Anônimo",
      wpm: r._max.wpm ?? 0,
      accuracy: Math.round((r._avg.accuracy ?? 0) * 10) / 10,
    };
  });

  return NextResponse.json(result);
}
