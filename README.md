# VagaRadar

> Organizador de candidaturas para quem está procurando emprego: kanban de processos seletivos, prazos de testes e entrevistas, e estatísticas de retorno.

**Status:** 🚧 Em desenvolvimento (na fila, após o AgendaPet)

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
| Testes | Jest |
| CI | GitHub Actions |

## Como rodar

> Em construção. Quando o MVP estiver pronto, esta seção terá o passo a passo (`docker compose up` + `npm run dev`).

## Roadmap

Veja [docs/ROADMAP.md](docs/ROADMAP.md).

## Licença

MIT
