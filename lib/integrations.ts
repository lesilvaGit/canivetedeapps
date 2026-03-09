export type IntegrationKey =
  | "wordpress"
  | "boletins"
  | "rss"
  | "siape"
  | "remessa"
  | "zoom";

export type IntegrationStatus = "ready" | "planned";

export type IntegrationInfo = {
  key: IntegrationKey;
  status: IntegrationStatus;
  description: string;
};

export const integrations: IntegrationInfo[] = [
  {
    key: "wordpress",
    status: "planned",
    description:
      "Migrar cliente WP REST para rotas server-side com variáveis de ambiente."
  },
  {
    key: "boletins",
    status: "planned",
    description:
      "Unificar scraping de boletins em endpoint com cache e fallback."
  },
  {
    key: "rss",
    status: "planned",
    description:
      "Centralizar parser RSS e sanitização de conteúdo."
  },
  {
    key: "siape",
    status: "planned",
    description:
      "Extrair motor de processamento SIAPE para serviço dedicado."
  },
  {
    key: "remessa",
    status: "planned",
    description:
      "Gerar arquivo .rem com validação e histórico centralizados."
  },
  {
    key: "zoom",
    status: "planned",
    description:
      "Criar endpoint seguro para token/account credentials e reuniões."
  }
];
