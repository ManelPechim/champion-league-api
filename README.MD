
# Champions League API - Node.js DIO

## Sobre o projeto
API basica da Champions League  (com os campos inspirados no BombaPatch) , criada para o bootcamp de Node.js da DIO. A proposta é expor dados de jogadores e clubes, com operações CRUD simples sobre um banco em memória e um arquivo JSON para clubes.

## O que eu mudei em relação as aulas
Apesar de seguir a ideia geral do bootcamp, eu alterei alguns conceitos para dar meu toque e abstrair as camadas do meu jeito. Separei as responsabilidades feitas na aula: controllers, services e repositories, e centralizei as respostas HTTP em um helper para padronizar status e payloads. Porém, as resposta HTTP no helper eu deixei mais flexíveis para mensagens customizadas e melhor tratamento de erro, além de simplificar bastante o código sem precisar de muito "if" e "else".

## Arquitetura (camadas)
- Controllers: recebem a requisicao HTTP, chamam o service e retornam o response.
- Services: regra de negócio e validações básicas.
- Repositories: acesso aos dados (memória e JSON).
- Models: tipagem dos objetos.
- Utils: helper de respostas HTTP e enum de status (acabei descartando durante o projeto mas resolvi deixá-lo ali mesmo assim).

## Endpoints
Base: `/api`

### Players
- `GET /api/players` - lista todos os jogadores
- `GET /api/players/:id` - busca jogador por id
- `POST /api/players` - cria jogador
- `PATCH /api/players/:id` - atualiza estátisticas
- `DELETE /api/players/:id` - remove jogador

### Clubs
- `GET /api/clubs` - lista todos os clubes

## Fonte de dados
- Players: array em memoria em `src/data/database.ts`.
- Clubs: arquivo JSON em `src/data/clubs.json`. assim como feito na aula.

## Como rodar
1. Instale dependencias: `npm install`
2. Rode o servidor: `npm run dev`
3. Acesse: `http://localhost:<PORT>` (definido no `.env`)

## REST ou RESTful?
O projeto cumpre boa parte dos requisitos de uma API REST: usa recursos (players, clubs), metodos HTTP corretos (GET, POST, PATCH, DELETE) e respostas com status codes.

Mesmo assim, para o escopo do bootcamp, é uma API REST básica e funcional.
