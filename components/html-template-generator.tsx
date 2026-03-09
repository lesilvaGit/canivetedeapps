"use client";

import { useMemo, useState } from "react";

type Story = {
  title: string;
  excerpt: string;
  imageUrl: string;
  link: string;
  buttonLabel: string;
};

type SecondaryStory = {
  title: string;
  excerpt: string;
  imageUrl: string;
  link: string;
  buttonLabel: string;
};

const initialMainStory: Story = {
  title: "ASSEMBLEIA NO CPII APROVA PARALISAÇÃO NO DIA 3 DE MARÇO E RATIFICA INDICATIVO NACIONAL DE GREVE",
  excerpt:
    "Categoria aprovou paralisação para esta terça-feira e confirmou adesão ao calendário nacional. Acompanhe os encaminhamentos e as próximas ações.",
  imageUrl:
    "https://sindscope.org.br/lutas/wp-content/uploads/2026/02/assembleia-cpii.jpg",
  link: "https://sindscope.org.br/lutas/",
  buttonLabel: "LER NOTÍCIA COMPLETA"
};

const initialSecondaryStories: SecondaryStory[] = [
  {
    title: "Sindscope defenderá respeito ao plano contra assédios aprovado na reunião do Consup",
    excerpt:
      "Entidade cobra a aplicação do documento deliberado no colegiado e reforça o combate institucional aos assédios.",
    imageUrl:
      "https://sindscope.org.br/lutas/wp-content/uploads/2026/02/consup-adiada.jpeg",
    link: "https://sindscope.org.br/lutas/",
    buttonLabel: "ACESSAR"
  },
  {
    title: "Reitoria desrespeita decisão do Consup e desmonta plano para enfrentar assédios",
    excerpt:
      "Sindscope publica análise e convoca categoria para acompanhar os próximos encaminhamentos no Colégio Pedro II.",
    imageUrl:
      "https://sindscope.org.br/lutas/wp-content/uploads/2026/02/reitoria-desmonta.jpeg",
    link: "https://sindscope.org.br/lutas/",
    buttonLabel: "ACESSAR"
  }
];

const logoUrl =
  "https://sindscope.org.br/lutas/wp-content/uploads/2020/03/logo-2022-removebg-preview.png";

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderSecondaryCard(item: SecondaryStory): string {
  return `
    <article class="secondary-card">
      <img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)}" class="secondary-image" />
      <div class="secondary-content">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.excerpt)}</p>
        <a href="${escapeHtml(item.link)}" class="mini-btn" target="_blank" rel="noopener noreferrer">${escapeHtml(item.buttonLabel)}</a>
      </div>
    </article>
  `;
}

function generateNewsHtml(mainStory: Story, secondary: SecondaryStory[]): string {
  const secondaryHtml = secondary.map((item) => renderSecondaryCard(item)).join("\n");

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(mainStory.title)}</title>
  <meta name="description" content="${escapeHtml(mainStory.excerpt)}" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #e6e6e6;
      font-family: Arial, Helvetica, sans-serif;
      color: #1d1d1d;
      padding: 12px;
    }
    .newsletter {
      max-width: 520px;
      margin: 0 auto;
      background: #f5f5f5;
      border: 1px solid #d3d3d3;
    }
    .top-line,
    .bottom-line {
      height: 4px;
      background: #cf2d2d;
    }
    .header {
      padding: 18px;
      text-align: center;
      background: #ffffff;
    }
    .header img {
      max-width: 220px;
      width: 100%;
      height: auto;
    }
    .main-image {
      width: 100%;
      height: 220px;
      object-fit: cover;
      display: block;
    }
    .main-content {
      padding: 16px;
      background: #f8f8f8;
    }
    .main-content h1 {
      margin: 0 0 10px;
      font-size: 28px;
      line-height: 1.1;
      text-transform: uppercase;
      font-weight: 900;
      letter-spacing: 0.2px;
    }
    .main-content p {
      margin: 0;
      color: #454545;
      line-height: 1.5;
      font-size: 14px;
    }
    .primary-btn,
    .cta-btn,
    .mini-btn {
      display: inline-block;
      background: #cf2d2d;
      color: #ffffff;
      text-decoration: none;
      font-weight: 700;
      border-radius: 3px;
    }
    .primary-btn {
      margin-top: 14px;
      padding: 10px 14px;
      font-size: 12px;
      letter-spacing: 0.4px;
    }
    .secondary-list {
      padding: 14px 16px 6px;
      display: grid;
      gap: 14px;
    }
    .secondary-card {
      display: grid;
      grid-template-columns: 114px 1fr;
      gap: 12px;
      background: #efefef;
      border: 1px solid #dfdfdf;
      padding: 8px;
      align-items: start;
    }
    .secondary-image {
      width: 114px;
      height: 140px;
      object-fit: cover;
      display: block;
    }
    .secondary-content h3 {
      margin: 0 0 6px;
      font-size: 16px;
      line-height: 1.2;
    }
    .secondary-content p {
      margin: 0 0 8px;
      font-size: 13px;
      color: #515151;
      line-height: 1.4;
    }
    .mini-btn {
      font-size: 10px;
      padding: 6px 10px;
      letter-spacing: 0.4px;
    }
    .cta-wrap {
      padding: 20px 16px 22px;
      text-align: center;
    }
    .cta-btn {
      width: 100%;
      max-width: 360px;
      text-align: center;
      padding: 12px 16px;
      font-size: 15px;
      letter-spacing: 0.6px;
    }
    .footer {
      background: #111;
      color: #fff;
      text-align: center;
      padding: 18px 12px;
      font-size: 12px;
    }
    .social {
      margin-bottom: 8px;
      letter-spacing: 10px;
      font-size: 18px;
      line-height: 1;
    }
  </style>
</head>
<body>
  <div class="newsletter">
    <div class="top-line"></div>
    <header class="header">
      <img src="${escapeHtml(logoUrl)}" alt="Sindscope" />
    </header>
    <div class="bottom-line"></div>

    <img src="${escapeHtml(mainStory.imageUrl)}" alt="${escapeHtml(mainStory.title)}" class="main-image" />

    <section class="main-content">
      <h1>${escapeHtml(mainStory.title)}</h1>
      <p>${escapeHtml(mainStory.excerpt)}</p>
      <a href="${escapeHtml(mainStory.link)}" class="primary-btn" target="_blank" rel="noopener noreferrer">${escapeHtml(mainStory.buttonLabel)}</a>
    </section>

    <section class="secondary-list">
      ${secondaryHtml}
    </section>

    <div class="cta-wrap">
      <a href="https://sindscope.org.br/lutas/" class="cta-btn" target="_blank" rel="noopener noreferrer">ACOMPANHAR LUTAS</a>
    </div>

    <footer class="footer">
      <div class="social">● ● ● ●</div>
      <div><strong>SINDSCOPE</strong></div>
      <div>Sindicato dos Servidores do Colégio Pedro II</div>
    </footer>
  </div>
</body>
</html>`;
}

function downloadHtml(htmlContent: string, fileName: string): void {
  const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function HtmlTemplateGenerator() {
  const [mainStory, setMainStory] = useState<Story>(initialMainStory);
  const [secondaryStories, setSecondaryStories] = useState<SecondaryStory[]>(
    initialSecondaryStories
  );

  const htmlOutput = useMemo(
    () => generateNewsHtml(mainStory, secondaryStories),
    [mainStory, secondaryStories]
  );

  const updateSecondary = (
    index: number,
    field: keyof SecondaryStory,
    value: string
  ) => {
    setSecondaryStories((current) => {
      const next = [...current];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Gerador de HTML - Modelo Sindscope</h2>
        <p>
          Template alinhado ao print aprovado: estrutura de newsletter com destaque
          principal, cards secundários e CTA final.
        </p>
      </div>

      <div className="generator-grid">
        <div className="form-stack">
          <article className="card">
            <h3>Matéria Principal</h3>
            <label>
              Título
              <textarea
                value={mainStory.title}
                onChange={(event) =>
                  setMainStory((current) => ({ ...current, title: event.target.value }))
                }
                rows={4}
              />
            </label>
            <label>
              Resumo
              <textarea
                value={mainStory.excerpt}
                onChange={(event) =>
                  setMainStory((current) => ({ ...current, excerpt: event.target.value }))
                }
                rows={4}
              />
            </label>
            <label>
              URL da imagem principal
              <input
                type="url"
                value={mainStory.imageUrl}
                onChange={(event) =>
                  setMainStory((current) => ({ ...current, imageUrl: event.target.value }))
                }
              />
            </label>
            <label>
              Link principal
              <input
                type="url"
                value={mainStory.link}
                onChange={(event) =>
                  setMainStory((current) => ({ ...current, link: event.target.value }))
                }
              />
            </label>
            <label>
              Texto do botão principal
              <input
                value={mainStory.buttonLabel}
                onChange={(event) =>
                  setMainStory((current) => ({ ...current, buttonLabel: event.target.value }))
                }
              />
            </label>
          </article>

          {secondaryStories.map((story, index) => (
            <article className="card" key={index}>
              <h3>Card Secundário {index + 1}</h3>
              <label>
                Título
                <textarea
                  value={story.title}
                  onChange={(event) =>
                    updateSecondary(index, "title", event.target.value)
                  }
                  rows={3}
                />
              </label>
              <label>
                Resumo
                <textarea
                  value={story.excerpt}
                  onChange={(event) =>
                    updateSecondary(index, "excerpt", event.target.value)
                  }
                  rows={3}
                />
              </label>
              <label>
                URL da imagem
                <input
                  type="url"
                  value={story.imageUrl}
                  onChange={(event) =>
                    updateSecondary(index, "imageUrl", event.target.value)
                  }
                />
              </label>
              <label>
                Link
                <input
                  type="url"
                  value={story.link}
                  onChange={(event) =>
                    updateSecondary(index, "link", event.target.value)
                  }
                />
              </label>
              <label>
                Texto do botão
                <input
                  value={story.buttonLabel}
                  onChange={(event) =>
                    updateSecondary(index, "buttonLabel", event.target.value)
                  }
                />
              </label>
            </article>
          ))}

          <div className="button-row">
            <button
              className="btn btn-primary"
              onClick={() => downloadHtml(htmlOutput, "sindscope-newsletter.html")}
            >
              Baixar HTML
            </button>
          </div>
        </div>

        <article className="preview-card">
          <div className="preview-header">
            <h3>Preview em tempo real</h3>
            <span>Modelo fiel ao print</span>
          </div>
          <iframe title="preview-html" srcDoc={htmlOutput} className="preview-frame" />
        </article>
      </div>
    </section>
  );
}
