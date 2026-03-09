"use client";

import { useMemo, useState } from "react";
import HtmlTemplateGenerator from "@/components/html-template-generator";
import { appModules } from "@/lib/apps";
import BoletinsModule from "@/components/boletins-module";
import RssModule from "@/components/rss-module";
import WpModule from "@/components/wp-module";
import SiapeModule from "@/components/siape-module";
import RemModule from "@/components/rem-module";
import ZoomModule from "@/components/zoom-module";

type ActiveTab =
  | "overview"
  | "html"
  | "boletins"
  | "rss"
  | "wp"
  | "siape"
  | "rem"
  | "zoom"
  | "integrations";
type Theme = "light" | "dark";

const statusLabel: Record<string, string> = {
  migrado: "Migrado",
  parcial: "Parcial",
  pendente: "Pendente"
};

export default function DashboardShell() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [theme, setTheme] = useState<Theme>("light");

  const groupedModules = useMemo(() => {
    return appModules.reduce<Record<string, typeof appModules>>((groups, module) => {
      groups[module.category] ??= [];
      groups[module.category].push(module);
      return groups;
    }, {});
  }, []);

  return (
    <main data-theme={theme} className="app-root">
      <header className="topbar">
        <div>
          <p className="eyebrow">CANIVETE APPS</p>
          <h1>Dashboard Unificada</h1>
          <p className="subtitle">
            Central de operação com tema claro/escuro e módulos integrados.
          </p>
        </div>

        <button
          className="btn btn-secondary"
          onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
        >
          Tema: {theme === "light" ? "Claro" : "Escuro"}
        </button>
      </header>

      <nav className="tabs" aria-label="Seções do dashboard">
        <button className={`tab ${activeTab === "overview" ? "active" : ""}`} onClick={() => setActiveTab("overview")}>Visão Geral</button>
        <button className={`tab ${activeTab === "boletins" ? "active" : ""}`} onClick={() => setActiveTab("boletins")}>Boletins</button>
        <button className={`tab ${activeTab === "rss" ? "active" : ""}`} onClick={() => setActiveTab("rss")}>RSS/Post</button>
        <button className={`tab ${activeTab === "html" ? "active" : ""}`} onClick={() => setActiveTab("html")}>Gerador HTML</button>
        <button className={`tab ${activeTab === "wp" ? "active" : ""}`} onClick={() => setActiveTab("wp")}>Controle WP</button>
        <button className={`tab ${activeTab === "siape" ? "active" : ""}`} onClick={() => setActiveTab("siape")}>SIAPE</button>
        <button className={`tab ${activeTab === "rem" ? "active" : ""}`} onClick={() => setActiveTab("rem")}>REM</button>
        <button className={`tab ${activeTab === "zoom" ? "active" : ""}`} onClick={() => setActiveTab("zoom")}>Zoom</button>
        <button className={`tab ${activeTab === "integrations" ? "active" : ""}`} onClick={() => setActiveTab("integrations")}>Integrações</button>
      </nav>

      {activeTab === "overview" && (
        <section className="panel">
          <div className="panel-header">
            <h2>Mapa de módulos</h2>
            <p>Apps consolidados em uma base única pronta para Vercel.</p>
          </div>

          <div className="overview-grid">
            {Object.entries(groupedModules).map(([category, modules]) => (
              <article className="group-card" key={category}>
                <h3>{category}</h3>
                <ul className="module-list">
                  {modules.map((module) => (
                    <li key={module.id}>
                      <div className="module-head">
                        <strong>{module.name}</strong>
                        <span className={`status status-${module.status}`}>
                          {statusLabel[module.status]}
                        </span>
                      </div>
                      <p>{module.summary}</p>
                      <small>Origem: {module.sourcePath}</small>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === "boletins" && <BoletinsModule />}
      {activeTab === "rss" && <RssModule />}
      {activeTab === "html" && <HtmlTemplateGenerator />}
      {activeTab === "wp" && <WpModule />}
      {activeTab === "siape" && <SiapeModule />}
      {activeTab === "rem" && <RemModule />}
      {activeTab === "zoom" && <ZoomModule />}

      {activeTab === "integrations" && (
        <section className="panel">
          <div className="panel-header">
            <h2>Integrações e variáveis de ambiente</h2>
            <p>Configure estas variáveis na Vercel para habilitar integrações externas.</p>
          </div>

          <div className="integrations-grid">
            <article className="card">
              <h3>WordPress</h3>
              <p><code>WP_API_URL</code>, <code>WP_USERNAME</code>, <code>WP_APP_PASSWORD</code></p>
            </article>
            <article className="card">
              <h3>Zoom</h3>
              <p><code>ZOOM_ACCOUNT_ID</code>, <code>ZOOM_CLIENT_ID</code>, <code>ZOOM_CLIENT_SECRET</code></p>
            </article>
            <article className="card">
              <h3>Boletins</h3>
              <p><code>BOLETINS_SOURCE_URL</code> (opcional, padrão SINASEFE).</p>
            </article>
          </div>
        </section>
      )}
    </main>
  );
}
