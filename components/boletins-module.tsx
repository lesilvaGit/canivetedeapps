"use client";

import { useMemo, useState } from "react";

type Boletim = {
  id: number;
  title: string;
  url: string;
  date: string;
  excerpt: string;
};

export default function BoletinsModule() {
  const [items, setItems] = useState<Boletim[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [social, setSocial] = useState<Record<string, string> | null>(null);

  async function loadBoletins() {
    setLoading(true);
    setError(null);
    setSocial(null);
    try {
      const response = await fetch("/api/boletins?limit=12");
      const data = await response.json();
      if (!data.ok) throw new Error(data.error ?? "Falha ao carregar boletins");
      setItems(data.data ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado");
    } finally {
      setLoading(false);
    }
  }

  async function loadSocial(id: number) {
    setSelectedId(id);
    try {
      const response = await fetch(`/api/boletins/social?id=${id}`);
      const data = await response.json();
      if (!data.ok) throw new Error(data.error ?? "Falha ao gerar social");
      setSocial(data.social);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado");
    }
  }

  const selected = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId]
  );

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Boletins SINDSCOPE</h2>
        <p>Raspagem unificada de boletins com geração automática para redes sociais.</p>
      </div>

      <div className="button-row">
        <button className="btn btn-primary" onClick={loadBoletins} disabled={loading}>
          {loading ? "Carregando..." : "Atualizar boletins"}
        </button>
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="module-grid">
        <article className="card module-scroll">
          <h3>Lista</h3>
          {items.length === 0 ? (
            <p className="muted">Sem dados. Clique em Atualizar boletins.</p>
          ) : (
            <ul className="simple-list">
              {items.map((item) => (
                <li key={item.id}>
                  <strong>{item.title}</strong>
                  <small>{item.date}</small>
                  <p>{item.excerpt || "Sem resumo disponível."}</p>
                  <div className="button-row">
                    <a className="btn btn-secondary" href={item.url} target="_blank" rel="noreferrer">
                      Abrir
                    </a>
                    <button className="btn btn-secondary" onClick={() => loadSocial(item.id)}>
                      Social
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="card module-scroll">
          <h3>Social</h3>
          {!selected || !social ? (
            <p className="muted">Selecione um boletim para gerar os textos.</p>
          ) : (
            <div className="social-stack">
              <p><strong>{selected.title}</strong></p>
              {Object.entries(social).map(([network, text]) => (
                <label key={network}>
                  {network}
                  <textarea readOnly rows={5} value={text} />
                </label>
              ))}
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
