"use client";

import { useState } from "react";

type WpPost = {
  id: number;
  title?: { rendered?: string };
  content?: { rendered?: string };
  status?: string;
};

export default function WpModule() {
  const [search, setSearch] = useState("");
  const [posts, setPosts] = useState<WpPost[]>([]);
  const [selected, setSelected] = useState<WpPost | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("draft");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function loadPosts() {
    setError(null);
    setMessage(null);
    const response = await fetch(`/api/wp/posts?search=${encodeURIComponent(search)}&perPage=8`);
    const data = await response.json();
    if (!data.ok) {
      setError(data.error ?? "Falha ao carregar posts");
      return;
    }
    setPosts(data.data ?? []);
  }

  function selectPost(post: WpPost) {
    setSelected(post);
    setTitle(post.title?.rendered ?? "");
    setContent(post.content?.rendered ?? "");
    setStatus(post.status ?? "draft");
  }

  async function savePost() {
    if (!selected) return;
    setError(null);
    setMessage(null);
    const response = await fetch(`/api/wp/posts/${selected.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, status })
    });
    const data = await response.json();
    if (!data.ok) {
      setError(data.error ?? "Erro ao salvar");
      return;
    }
    setMessage("Post atualizado com sucesso.");
    await loadPosts();
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Controle WP</h2>
        <p>Busca e edição básica de posts WordPress por API.</p>
      </div>

      <div className="form-inline">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar posts" />
        <button className="btn btn-primary" onClick={loadPosts}>Buscar</button>
      </div>

      {error && <p className="error-text">{error}</p>}
      {message && <p className="ok-text">{message}</p>}

      <div className="module-grid">
        <article className="card module-scroll">
          <h3>Resultados</h3>
          {posts.length === 0 ? (
            <p className="muted">Nenhum post carregado.</p>
          ) : (
            <ul className="simple-list">
              {posts.map((post) => (
                <li key={post.id}>
                  <strong>{post.title?.rendered || `Post #${post.id}`}</strong>
                  <small>Status: {post.status || "desconhecido"}</small>
                  <div className="button-row">
                    <button className="btn btn-secondary" onClick={() => selectPost(post)}>
                      Editar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="card module-scroll">
          <h3>Edição</h3>
          {!selected ? (
            <p className="muted">Selecione um post para editar.</p>
          ) : (
            <>
              <label>
                Título
                <input value={title} onChange={(e) => setTitle(e.target.value)} />
              </label>
              <label>
                Conteúdo (HTML)
                <textarea value={content} rows={10} onChange={(e) => setContent(e.target.value)} />
              </label>
              <label>
                Status
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="draft">Rascunho</option>
                  <option value="publish">Publicado</option>
                </select>
              </label>
              <div className="button-row">
                <button className="btn btn-primary" onClick={savePost}>Salvar</button>
              </div>
            </>
          )}
        </article>
      </div>
    </section>
  );
}
