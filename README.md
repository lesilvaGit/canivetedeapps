# Dashboard Unificado - Canivete Apps

Aplicação unificada para centralizar os módulos:
- Boletins
- RSS/Gerador de post
- Gerador de HTML (modelo Sindscope do print aprovado)
- Controle WP
- Conversor SIAPE
- Gerador REM
- Gerador de Sala Zoom

## Stack

- Next.js 15 + TypeScript
- App Router
- APIs internas para integrações

## Execução local

1. Entre na pasta do projeto:

```bash
cd C:\DEVELOPERS\CANIVETE-APPS\canivete\dashboard-unificado
```

2. Instale as dependências:

```bash
npm install
```

3. Crie `.env.local` com base no `.env.example` (preencha as integrações que quiser ativar).

4. Rode localmente:

```bash
npm run dev
```

5. Build de produção:

```bash
npm run build
npm run start
```

## Variáveis de ambiente

Use o arquivo `.env.example` como base:

- `WP_API_URL`
- `WP_USERNAME`
- `WP_APP_PASSWORD`
- `ZOOM_ACCOUNT_ID`
- `ZOOM_CLIENT_ID`
- `ZOOM_CLIENT_SECRET`
- `BOLETINS_SOURCE_URL` (opcional)

## Passo a passo: enviar para GitHub

1. Crie um repositório vazio no GitHub (ex.: `dashboard-unificado-canivete`).
2. No terminal, dentro da pasta `dashboard-unificado`, execute:

```bash
git init
git add .
git commit -m "feat: dashboard unificada inicial"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/dashboard-unificado-canivete.git
git push -u origin main
```

Se o repositório já existir localmente, só faça `git add`, `git commit` e `git push`.

## Passo a passo: deploy GitHub -> Vercel

1. Acesse [https://vercel.com](https://vercel.com).
2. Clique em `Add New...` -> `Project`.
3. Conecte sua conta GitHub (se ainda não conectou).
4. Selecione o repositório `dashboard-unificado-canivete`.
5. Em `Framework Preset`, deixe `Next.js`.
6. Em `Root Directory`, use a raiz do repositório (ou ajuste se subir como monorepo).
7. Em `Environment Variables`, adicione as variáveis do `.env.example`.
8. Clique em `Deploy`.

## Atualizações futuras

Depois de qualquer alteração local:

```bash
git add .
git commit -m "sua mensagem"
git push
```

A Vercel fará novo deploy automático a cada push na branch configurada.

## Observações

- O módulo HTML já segue o layout solicitado no print (estrutura visual de newsletter Sindscope).
- Os módulos WP e Zoom dependem das credenciais no ambiente para funcionar.
- SIAPE e REM já estão operacionais na dashboard com geração de arquivos para download.
