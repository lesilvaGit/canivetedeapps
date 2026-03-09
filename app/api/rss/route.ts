import { XMLParser } from "fast-xml-parser";
import { NextResponse } from "next/server";

function text(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    if (typeof obj["#text"] === "string") return obj["#text"];
  }
  return "";
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const url = searchParams.get("url")?.trim();

    if (!url) {
      return NextResponse.json({ ok: false, error: "Informe a URL do feed" }, { status: 400 });
    }

    if (!/^https?:\/\//i.test(url)) {
      return NextResponse.json({ ok: false, error: "URL inválida" }, { status: 400 });
    }

    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: `Falha ao ler feed (${response.status})` },
        { status: 502 }
      );
    }

    const xml = await response.text();
    const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "" });
    const parsed = parser.parse(xml);

    const rssItems = parsed?.rss?.channel?.item;
    const atomItems = parsed?.feed?.entry;
    const itemsRaw = Array.isArray(rssItems)
      ? rssItems
      : rssItems
      ? [rssItems]
      : Array.isArray(atomItems)
      ? atomItems
      : atomItems
      ? [atomItems]
      : [];

    const items = itemsRaw.map((item: Record<string, unknown>, index: number) => {
      const title = text(item.title) || `Item ${index + 1}`;
      const link =
        typeof item.link === "string"
          ? item.link
          : (item.link as Record<string, unknown>)?.href?.toString?.() ?? "";
      const description =
        text(item.description) || text(item.summary) || text(item.content) || "";
      const pubDate =
        text(item.pubDate) || text(item.updated) || text(item.published) || "";

      return {
        id: index + 1,
        title,
        link,
        description: description.replace(/<[^>]+>/g, "").trim(),
        pubDate
      };
    });

    return NextResponse.json({ ok: true, count: items.length, data: items.slice(0, 30) });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Erro desconhecido" },
      { status: 500 }
    );
  }
}
