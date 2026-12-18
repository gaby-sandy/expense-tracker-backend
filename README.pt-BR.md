# Expense Tracker API

API REST em NestJS, TypeScript, TypeORM e PostgreSQL para cadastrar e consultar despesas.

## Funcionalidades

- Criar despesas
- Listar despesas
- Ordenar despesas por data e data de criação
- Validar dados de entrada
- Impedir valores menores ou iguais a zero
- Persistir dados no PostgreSQL

## Tecnologias

- Node.js e TypeScript
- NestJS
- TypeORM
- PostgreSQL
- class-validator e class-transformer
- Vitest

## Pré-requisitos

- Node.js
- npm
- PostgreSQL

## Configuração

1. Instale as dependências:

```bash
npm install
```

2. Crie o arquivo de ambiente:

```bash
cp .env.example .env
```

3. Configure o arquivo `.env`:

```dotenv
NODE_ENV=development
PORT=3000

DB_HOST=127.0.0.1
DB_PORT=5432
DB_USERNAME=expense_user
DB_PASSWORD=sua_senha
DB_DATABASE=expense_tracker
```

4. Crie o banco e o usuário no PostgreSQL. Para gerar UUIDs, a extensão `uuid-ossp` pode ser necessária:

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

5. Execute as migrations:

```bash
npm run migration:run
```

## Executando

```bash
npm run start          # desenvolvimento
npm run start:dev      # hot reload
npm run start:debug    # debug
npm run build
npm run start:prod     # produção
```

Por padrão, a API estará disponível em `http://127.0.0.1:3000`.

## API

Base URL: `/expenses`

### Criar despesa

```http
POST /expenses
Content-Type: application/json
```

```json
{
  "title": "Compras no mercado",
  "amount": "125.50",
  "category": "food",
  "date": "2026-12-11"
}
```

```bash
curl --request POST http://127.0.0.1:3000/expenses \
  --header 'Content-Type: application/json' \
  --data '{"title":"Compras no mercado","amount":"125.50","category":"food","date":"2026-12-11"}'
```

### Listar despesas

```http
GET /expenses
```

```bash
curl http://127.0.0.1:3000/expenses
```

Os registros são ordenados pela data da despesa em ordem decrescente e, depois, pela data de criação em ordem decrescente.

## Categorias

- `food`
- `travel`
- `entertainment`
- `shopping`
- `bills`
- `other`

## Validações

- `title`: string não vazia, com até 120 caracteres.
- `amount`: string positiva com exatamente duas casas decimais.
- `category`: uma das categorias permitidas.
- `date`: data válida no formato `YYYY-MM-DD`.
- Campos não reconhecidos pelo DTO são rejeitados.

## Migrations

```bash
npm run migration:show
npm run migration:run
npm run migration:revert
npm run migration:generate -- src/database/migrations/NomeDaMigration
```

A migration inicial cria o enum de categorias, a tabela `expenses`, os UUIDs e a restrição que impede valores menores ou iguais a zero.

## Testes e qualidade

```bash
npm test
npm run test:watch
npm run test:e2e
npm run test:cov
npm run lint
npm run format
npm run build
```

## Estrutura

```text
src/
├── app.module.ts
├── main.ts
├── database/
│   ├── data-source.ts
│   ├── database.config.ts
│   └── migrations/
└── expenses/
    ├── dto/
    ├── entities/
    ├── enums/
    ├── expenses.controller.ts
    ├── expenses.module.ts
    └── expenses.service.ts
```
