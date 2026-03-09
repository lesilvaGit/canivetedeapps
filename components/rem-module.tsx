"use client";

import { useMemo, useState } from "react";
import * as XLSX from "xlsx";

type SourceRow = {
  matricula: string;
  cooperado: string;
  total: number;
};

type Account = {
  agencia: string;
  conta: string;
};

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function parseXlsx(file: File): Promise<SourceRow[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Falha ao ler planilha"));
    reader.onload = () => {
      try {
        const workbook = XLSX.read(reader.result, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });

        const normalized = data
          .map((row) => {
            const matricula = String(
              row["Matrícula"] ?? row["Matricula"] ?? row["matricula"] ?? ""
            ).trim();
            const cooperado = String(
              row["Cooperado"] ?? row["Nome"] ?? row["cooperado"] ?? ""
            ).trim();
            const totalRaw = String(row["TOTAL"] ?? row["Total"] ?? row["total"] ?? "0");
            const total = Number(totalRaw.toString().replace(".", "").replace(",", "."));

            return {
              matricula: onlyDigits(matricula),
              cooperado,
              total: Number.isFinite(total) ? total : 0
            };
          })
          .filter((row) => row.matricula && row.cooperado);

        resolve(normalized);
      } catch (error) {
        reject(error);
      }
    };
    reader.readAsArrayBuffer(file);
  });
}

function buildRem(rows: SourceRow[], accounts: Record<string, Account>, fileNumber: number) {
  const now = new Date();
  const yyyymmdd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;

  const header = `0REMESSA${String(fileNumber).padStart(6, "0")}${yyyymmdd}`.padEnd(150, " ");

  let total = 0;
  const details = rows.map((row, index) => {
    const acc = accounts[row.matricula] ?? { agencia: "0000", conta: "00000000" };
    const cents = Math.round(row.total * 100);
    total += cents;

    return [
      "1",
      String(index + 1).padStart(6, "0"),
      row.matricula.padStart(10, "0"),
      acc.agencia.padStart(4, "0"),
      acc.conta.padStart(8, "0"),
      String(cents).padStart(12, "0"),
      row.cooperado.slice(0, 40).padEnd(40, " ")
    ]
      .join("")
      .padEnd(150, " ");
  });

  const trailer = `9${String(rows.length).padStart(6, "0")}${String(total).padStart(14, "0")}`.padEnd(
    150,
    " "
  );

  return [header, ...details, trailer].join("\r\n");
}

function download(content: string, fileName: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

export default function RemModule() {
  const [rows, setRows] = useState<SourceRow[]>([]);
  const [accounts, setAccounts] = useState<Record<string, Account>>({});
  const [fileNumber, setFileNumber] = useState(1);
  const [error, setError] = useState<string | null>(null);

  async function onFile(file: File) {
    setError(null);
    try {
      const parsed = await parseXlsx(file);
      setRows(parsed);
      const initial: Record<string, Account> = {};
      for (const row of parsed) {
        initial[row.matricula] ??= { agencia: "", conta: "" };
      }
      setAccounts(initial);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao processar planilha");
    }
  }

  const total = useMemo(() => rows.reduce((sum, row) => sum + row.total, 0), [rows]);

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Gerador REM</h2>
        <p>Importa planilha, completa contas bancárias e gera arquivo de remessa.</p>
      </div>

      <div className="form-inline">
        <label className="file-input-wrap">
          Planilha (.xlsx)
          <input
            type="file"
            accept=".xlsx"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onFile(file);
            }}
          />
        </label>
        <label>
          Nº arquivo
          <input
            type="number"
            min={1}
            value={fileNumber}
            onChange={(e) => setFileNumber(Number(e.target.value) || 1)}
          />
        </label>
      </div>

      {error && <p className="error-text">{error}</p>}

      {rows.length > 0 && (
        <>
          <div className="stats-row">
            <div className="stat"><strong>{rows.length}</strong><span>Registros</span></div>
            <div className="stat"><strong>R$ {total.toFixed(2)}</strong><span>Total</span></div>
          </div>

          <article className="card module-scroll">
            <h3>Contas por matrícula</h3>
            <ul className="simple-list">
              {rows.map((row) => (
                <li key={row.matricula}>
                  <strong>
                    {row.matricula} - {row.cooperado}
                  </strong>
                  <div className="form-inline compact">
                    <input
                      placeholder="Agência"
                      value={accounts[row.matricula]?.agencia ?? ""}
                      onChange={(e) =>
                        setAccounts((current) => ({
                          ...current,
                          [row.matricula]: {
                            ...current[row.matricula],
                            agencia: onlyDigits(e.target.value).slice(0, 4)
                          }
                        }))
                      }
                    />
                    <input
                      placeholder="Conta"
                      value={accounts[row.matricula]?.conta ?? ""}
                      onChange={(e) =>
                        setAccounts((current) => ({
                          ...current,
                          [row.matricula]: {
                            ...current[row.matricula],
                            conta: onlyDigits(e.target.value).slice(0, 8)
                          }
                        }))
                      }
                    />
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <div className="button-row">
            <button
              className="btn btn-primary"
              onClick={() => {
                const rem = buildRem(rows, accounts, fileNumber);
                const fileName = `D${String(fileNumber).padStart(6, "0")}.rem`;
                download(rem, fileName);
              }}
            >
              Baixar .rem
            </button>
          </div>
        </>
      )}
    </section>
  );
}
