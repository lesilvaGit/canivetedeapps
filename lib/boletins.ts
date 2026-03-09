import * as cheerio from "cheerio";

export type Boletim = {
  id: number;
  title: string;
  url: string;
  date: string;
  excerpt: string;
};

const SOURCE_URL =
  process.env.BOLETINS_SOURCE_URL ??
  "https://sinasefe.org.br/site/comunicacao/boletins/";

export async function fetchBoletins(limit = 10): Promise<Boletim[]> {
  const response = await fetch(SOURCE_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Falha ao consultar boletins: HTTP ${response.status}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  const seen = new Set<string>();
  const items: Boletim[] = [];

  $("article, .post, .entry, a").each((_, element) => {
    if (items.length >= limit) return;

    let anchor = $(element).find("h2 a, h3 a, .entry-title a").first();
    if (!anchor.length && element.tagName === "a") {
      anchor = $(element);
    }

    const title = anchor.text().trim().replace(/\s+/g, " ");
    if (!title || !/boletim/i.test(title)) return;

    const href = anchor.attr("href")?.trim();
    if (!href) return;

    const url = href.startsWith("http")
      ? href
      : new URL(href, "https://sinasefe.org.br").toString();

    if (seen.has(url)) return;
    seen.add(url);

    const container = anchor.closest("article, .post, .entry");
    const date =
      container.find("time").first().text().trim() ||
      container.find(".entry-date, .published").first().text().trim() ||
      "Data não disponível";

    const excerptRaw =
      container.find(".entry-summary, p").first().text().trim() || "";
    const excerpt = excerptRaw.length > 220 ? `${excerptRaw.slice(0, 220)}...` : excerptRaw;

    items.push({
      id: items.length + 1,
      title,
      url,
      date,
      excerpt
    });
  });

  return items;
}

export function generateSocial(boletim: Boletim) {
  const summary = boletim.excerpt || "Confira o boletim completo no link abaixo.";

  return {
    facebook: `📢 ${boletim.title}\n\n📅 ${boletim.date}\n\n${summary}\n\n🔗 ${boletim.url}\n\n#SINDSCOPE #Boletim #SINASEFE`,
    instagram: `📢 ${boletim.title}\n\n📅 ${boletim.date}\n\n${summary}\n\n🔗 ${boletim.url}\n\n#SINDSCOPE #Boletim #Educação #Servidores`,
    whatsapp: `*${boletim.title}*\n\n${boletim.date}\n\n${summary}\n\n${boletim.url}`,
    html: `<article><h2>${escapeHtml(boletim.title)}</h2><p>${escapeHtml(summary)}</p><a href="${escapeHtml(
      boletim.url
    )}" target="_blank" rel="noopener">Ler boletim</a></article>`
  };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
