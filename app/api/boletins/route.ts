import { NextResponse } from "next/server";
import { fetchBoletins } from "@/lib/boletins";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Number(searchParams.get("limit") ?? 10);
    const data = await fetchBoletins(Number.isFinite(limit) ? limit : 10);

    return NextResponse.json({ ok: true, count: data.length, data });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Erro desconhecido"
      },
      { status: 500 }
    );
  }
}
