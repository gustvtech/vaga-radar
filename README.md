# VagaRadar

> Organizador de candidaturas para quem está procurando emprego: kanban de processos seletivos, prazos de testes e entrevistas, e estatísticas de retorno.

[![CI](https://github.com/gustvtech/vaga-radar/actions/workflows/ci.yml/badge.svg)](https://github.com/gustvtech/vaga-radar/actions/workflows/ci.yml)

**Status:** 🚧 Em desenvolvimento — scaffold (api + web), CI e regra das etapas do funil prontos

## O problema

Quem se candidata a muitas vagas perde o controle: não lembra em que etapa cada processo está, perde prazo de teste, repete candidatura na mesma empresa e não sabe quais canais realmente dão retorno.

## A solução

O VagaRadar trata a busca de emprego como um funil: cada candidatura vira um cartão que anda pelas etapas, com prazos visíveis e números que mostram onde vale a pena insistir.

## Funcionalidades planejadas

- [ ] Kanban de candidaturas (aplicada → triagem → teste → entrevista → proposta)
- [ ] Prazos com alerta (teste, entrevista, retorno prometido)
- [ ] Detecção de candidatura duplicada (mesma empresa + cargo)
- [ ] Estatísticas: taxa de retorno por canal, tempo médio por etapa
- [ ] Registro de currículo usado em cada candidatura
- [ ] Importação/exportação CSV

## Stack

| Camada | Tecnologia |
| --- | --- |
| Frontend | React + TypeScript + Vite |
| Backend | NestJS (Node.js + TypeScript) |
| Banco de dados | PostgreSQL |
| Testes | Vitest |
| CI | GitHub Actions |

## Como rodar

Pré-requisitos: Node.js 22+ e npm. Docker é opcional (sobe PostgreSQL + API).

```bash
npm install
npm run dev:api   # API NestJS em http://localhost:3000/api/health
npm run dev       # frontend Vite em http://127.0.0.1:5173 (proxy /api)
```

Com Docker:

```bash
docker compose up --build   # PostgreSQL 17 + API
```

Qualidade:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Estrutura: monorepo com workspaces npm — `apps/api` (NestJS) e `apps/web`
(React + Vite). A regra das etapas do funil (avanço de uma etapa por vez,
encerramento de qualquer etapa ativa, sem reabrir encerrada) já vive em
`apps/api/src/applications/` com testes; o kanban em si é a próxima etapa
do [roadmap](docs/ROADMAP.md).

## Roadmap

Veja [docs/ROADMAP.md](docs/ROADMAP.md).

## Licença

MIT
