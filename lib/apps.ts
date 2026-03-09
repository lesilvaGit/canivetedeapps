export type AppModule = {
  id: string;
  name: string;
  summary: string;
  status: "migrado" | "pendente" | "parcial";
  sourcePath: string;
  category: string;
};

export const appModules: AppModule[] = [
  {
    id: "boletins",
    name: "Boletins SINDSCOPE",
    summary: "Scraping de boletins + geração de textos sociais + cache local.",
    status: "parcial",
    sourcePath: "gera-boletim / beta",
    category: "Conteúdo"
  },
  {
    id: "gera-post",
    name: "Gerador de Post RSS",
    summary: "Coleta RSS e formata conteúdo para redes sociais e HTML.",
    status: "parcial",
    sourcePath: "gera-post",
    category: "Conteúdo"
  },
  {
    id: "controle-wp",
    name: "Controle WP",
    summary: "Listagem e edição de posts no WordPress via REST API.",
    status: "pendente",
    sourcePath: "controle-wp",
    category: "CMS"
  },
  {
    id: "gera-rem",
    name: "Gerador REM",
    summary: "Importa planilha, valida contas e gera arquivo de remessa .rem.",
    status: "pendente",
    sourcePath: "gera-rem",
    category: "Financeiro"
  },
  {
    id: "ler-siape",
    name: "Conversor SIAPE",
    summary: "Processa arquivo SIAPE e gera planilha com mensalidades e empréstimos.",
    status: "pendente",
    sourcePath: "ler-siape",
    category: "Financeiro"
  },
  {
    id: "gera-sala",
    name: "Gerador de Sala Zoom",
    summary: "Cria reunião no Zoom e gera convites prontos para envio.",
    status: "pendente",
    sourcePath: "gera-sala",
    category: "Produtividade"
  }
];
