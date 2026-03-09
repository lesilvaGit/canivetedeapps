import { NextResponse } from "next/server";
import { fetchBoletins, generateSocial } from "@/lib/boletins";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id") ?? "0");

    if (!id || id < 1) {
      return NextResponse.json({ ok: false, error: "Informe id válido" }, { status: 400 });
    }

    const boletins = await fetchBoletins(20);
    const boletim = boletins.find((item) => item.id === id);

    if (!boletim) {
      return NextResponse.json({ ok: false, error: "Boletim não encontrado" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, boletim, social: generateSocial(boletim) });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Erro desconhecido" },
      { status: 500 }
    );
  }
}
