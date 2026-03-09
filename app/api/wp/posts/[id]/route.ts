import { NextResponse } from "next/server";

type Params = { params: Promise<{ id: string }> };

const WP_BASE = process.env.WP_API_URL;
const WP_USER = process.env.WP_USERNAME;
const WP_APP_PASSWORD = process.env.WP_APP_PASSWORD;

function authHeader() {
  if (!WP_USER || !WP_APP_PASSWORD) return null;
  return `Basic ${Buffer.from(`${WP_USER}:${WP_APP_PASSWORD}`).toString("base64")}`;
}

export async function GET(_: Request, context: Params) {
  if (!WP_BASE) {
    return NextResponse.json({ ok: false, error: "WP_API_URL não configurada" }, { status: 500 });
  }

  const auth = authHeader();
  if (!auth) {
    return NextResponse.json({ ok: false, error: "Credenciais WP não configuradas" }, { status: 500 });
  }

  const { id } = await context.params;

  try {
    const response = await fetch(`${WP_BASE}/posts/${id}?_embed=author,wp:term`, {
      headers: { Authorization: auth, Accept: "application/json" },
      cache: "no-store"
    });

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: data?.message ?? `Erro WP (${response.status})` },
        { status: response.status }
      );
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Erro desconhecido" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, context: Params) {
  if (!WP_BASE) {
    return NextResponse.json({ ok: false, error: "WP_API_URL não configurada" }, { status: 500 });
  }

  const auth = authHeader();
  if (!auth) {
    return NextResponse.json({ ok: false, error: "Credenciais WP não configuradas" }, { status: 500 });
  }

  const { id } = await context.params;

  try {
    const body = await request.json();

    const payload = {
      title: body?.title ?? "",
      content: body?.content ?? "",
      status: body?.status ?? "draft"
    };

    const response = await fetch(`${WP_BASE}/posts/${id}`, {
      method: "PUT",
      headers: {
        Authorization: auth,
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: data?.message ?? `Erro WP (${response.status})` },
        { status: response.status }
      );
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Erro desconhecido" },
      { status: 500 }
    );
  }
}