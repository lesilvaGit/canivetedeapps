import { NextResponse } from "next/server";

const WP_BASE = process.env.WP_API_URL;
const WP_USER = process.env.WP_USERNAME;
const WP_APP_PASSWORD = process.env.WP_APP_PASSWORD;

function authHeader() {
  if (!WP_USER || !WP_APP_PASSWORD) return null;
  return `Basic ${Buffer.from(`${WP_USER}:${WP_APP_PASSWORD}`).toString("base64")}`;
}

export async function GET(request: Request) {
  if (!WP_BASE) {
    return NextResponse.json(
      { ok: false, error: "WP_API_URL não configurada" },
      { status: 500 }
    );
  }

  const auth = authHeader();
  if (!auth) {
    return NextResponse.json(
      { ok: false, error: "Credenciais WP não configuradas" },
      { status: 500 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page") ?? 1);
    const search = searchParams.get("search") ?? "";
    const perPage = Number(searchParams.get("perPage") ?? 10);

    const url = new URL(`${WP_BASE}/posts`);
    url.searchParams.set("page", String(page));
    url.searchParams.set("per_page", String(perPage));
    url.searchParams.set("_embed", "author,wp:term");
    if (search) url.searchParams.set("search", search);

    const response = await fetch(url.toString(), {
      headers: {
        Authorization: auth,
        Accept: "application/json"
      },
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
