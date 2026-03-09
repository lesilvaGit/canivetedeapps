"use client";

import { useState } from "react";

type ParsedRow = {
  matricula: string;
  nome: string;
  total: number;
  tipo: "mensalidade" | "emprestimo";
};

function parseSiape(content: string): ParsedRow[] {
  const rows = content.split(/\r?\n/).filter(Boolean);
  const parsed: ParsedRow[] = [];

  for (const row of rows) {
    if (row.length < 110) continue;

    const nome = row.slice(23, 73).trim();
    const valorRaw = row.slice(90, 101).trim();
    const prazo = row.slice(101, 104).trim();
    const matricula = row.slice(5, 12).trim();

    if (!nome) continue;

    const total = Number(valorRaw.replace(/\D/g, "")) / 100;
    parsed.push({
      matricula,
      nome,
      total: Number.isFinite(total) ? total : 0,
      tipo: prazo === "000" ? "mensalidade" : "emprestimo"
    });
  }

  return parsed;
}

function toCsv(data: ParsedRow[]) {
  const header = "matricula,nome,total,tipo";
  const lines = data.map((item) =>
    [item.matricula, item.nome, item.total.toFixed(2), item.tipo]
      .map((value) => `"${String(value).replaceAll('"', '""')}"`)
      .join(",")
  );
  return [header, ...lines].join("\n");
}

function download(content: string, fileName: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

export default function SiapeModule() {
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function onFile(file: File) {
    setError(null);
    try {
      const content = await file.text();
      const parsed = parseSiape(content);
      setRows(parsed);
      if (parsed.length === 0) {
        setError("Nenhuma linha válida encontrada no arquivo SIAPE.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao processar arquivo");
    }
  }

  const mensalidades = rows.filter((r) => r.tipo === "mensalidade");
  const emprestimos = rows.filter((r) => r.tipo === "emprestimo");

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Conversor SIAPE</h2>
        <p>Upload de arquivo SIAPE e exportação em CSV para fechamento financeiro.</p>
      </div>

      <label className="file-input-wrap">
        Arquivo SIAPE (.txt/.ret/.rem)
        <input
          type="file"
          accept=".txt,.ret,.rem"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onFile(file);
          }}
        />
      </label>

      {error && <p className="error-text">{error}</p>}

      <div className="stats-row">
        <div className="stat"><strong>{rows.length}</strong><span>Total de registros</span></div>
        <div className="stat"><strong>{mensalidades.length}</strong><span>Mensalidades</span></div>
        <div className="stat"><strong>{emprestimos.length}</strong><span>Empréstimos</span></div>
      </div>

      {rows.length > 0 && (
        <div className="button-row">
          <button
            className="btn btn-primary"
            onClick={() => download(toCsv(rows), "siape-convertido.csv", "text/csv;charset=utf-8")}
          >
            Baixar CSV completo
          </button>
          <button
            className="btn btn-secondary"
            onClick={() =>
              download(
                toCsv(mensalidades),
                "siape-mensalidades.csv",
                "text/csv;charset=utf-8"
              )
            }
          >
            Mensalidades
          </button>
          <button
            className="btn btn-secondary"
            onClick={() =>
              download(toCsv(emprestimos), "siape-emprestimos.csv", "text/csv;charset=utf-8")
            }
          >
            Empréstimos
          </button>
        </div>
      )}
    </section>
  );
}
