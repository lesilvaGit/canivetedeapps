"use client";

import { useState } from "react";

export default function ZoomModule() {
  const [topic, setTopic] = useState("Reunião de Alinhamento");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState("19:00");
  const [duration, setDuration] = useState(60);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function createMeeting() {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const startTime = new Date(`${date}T${time}:00`).toISOString();
      const response = await fetch("/api/zoom/meetings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          startTime,
          duration,
          hostVideo: true,
          participantVideo: false,
          joinBeforeHost: false,
          muteUponEntry: true,
          waitingRoom: false
        })
      });

      const data = await response.json();
      if (!data.ok) throw new Error(data.error ?? "Falha ao criar reunião");
      setResult(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro inesperado");
    } finally {
      setLoading(false);
    }
  }

  const joinUrl = String(result?.join_url ?? "");

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Gerador de Sala Zoom</h2>
        <p>Criação de reuniões com retorno de link pronto para compartilhar.</p>
      </div>

      <article className="card">
        <label>
          Tópico
          <input value={topic} onChange={(e) => setTopic(e.target.value)} />
        </label>
        <div className="form-inline">
          <label>
            Data
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label>
            Hora
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </label>
          <label>
            Duração (min)
            <input
              type="number"
              min={15}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value) || 60)}
            />
          </label>
        </div>

        <div className="button-row">
          <button className="btn btn-primary" onClick={createMeeting} disabled={loading}>
            {loading ? "Criando..." : "Criar sala"}
          </button>
        </div>

        {error && <p className="error-text">{error}</p>}

        {result && (
          <div className="zoom-result">
            <p><strong>Reunião criada com sucesso.</strong></p>
            <p>ID: {String(result.id ?? "-")}</p>
            <p>Senha: {String(result.password ?? "-")}</p>
            <label>
              Link de acesso
              <input readOnly value={joinUrl} />
            </label>
          </div>
        )}
      </article>
    </section>
  );
}
