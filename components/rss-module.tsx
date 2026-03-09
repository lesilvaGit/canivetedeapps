"use client";

import { useState } from "react";

type FeedItem = {
  id: number;
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

function strip(text: string, max = 240) {
  const cleaned = text.replace(/\s+/g, " ").trim();
  return cleaned.length > max ? `${cleaned.slice(0, max)}...` : cleaned;
}

export default function RssModule() {
  const [url, setUrl] = useState("https://sinasefe.org.br/site/comunicacao/boletins/feed/");
  const [items, setItems] = useState<FeedItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadFeed() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/rss?url=${encodeURIComponent(url)}`);
      const data = await response.json();
      if (!data.ok) throw new Error(data.error ?? "Erro ao ler feed");
      setItems(data.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Gerador de Post por RSS</h2>
        <p>Coleta feed RSS e transforma em material rápido para redes sociais.</p>
      </div>

      <div className="form-inline">
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL do feed RSS" />
        <button className="btn btn-primary" onClick={loadFeed} disabled={loading}>
          {loading ? "Lendo..." : "Carregar"}
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}

      <article className="card module-scroll">
        <h3>Itens do feed</h3>
        {items.length === 0 ? (
          <p className="muted">Nenhum item carregado.</p>
        ) : (
          <ul className="simple-list">
            {items.map((item) => {
              const facebook = `📢 ${item.title}\n\n${strip(item.description, 220)}\n\n🔗 ${item.link}`;
              const instagram = `📢 ${item.title}\n\n${strip(item.description, 200)}\n\n🔗 ${item.link}\n\n#SINDSCOPE #Boletim`;
              return (
                <li key={item.id}>
                  <strong>{item.title}</strong>
                  <small>{item.pubDate || "Sem data"}</small>
                  <p>{strip(item.description, 170)}</p>
                  <div className="button-row">
                    <a className="btn btn-secondary" href={item.link} target="_blank" rel="noreferrer">
                      Abrir
                    </a>
                  </div>
                  <label>
                    Facebook
                    <textarea readOnly rows={3} value={facebook} />
                  </label>
                  <label>
                    Instagram
                    <textarea readOnly rows={3} value={instagram} />
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </article>
    </section>
  );
}
