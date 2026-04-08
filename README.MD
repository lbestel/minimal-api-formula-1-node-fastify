# 🏎️ Project Formula 1 — API com Fastify + TypeScript

> Projeto didático para aprender os conceitos fundamentais do framework **Fastify** e como construir uma API REST básica com **Node.js** e **TypeScript**.

---

## 📌 Objetivo

Este projeto tem como propósito ser um ponto de partida simples e direto para quem está aprendendo a construir APIs com Node.js. Usando dados fictícios da Fórmula 1, ele demonstra os conceitos essenciais de um servidor HTTP, definição de rotas e manipulação de parâmetros — sem nenhuma complexidade desnecessária.

---

## 🚀 Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| [Node.js](https://nodejs.org/) | 20+ | Ambiente de execução JavaScript |
| [TypeScript](https://www.typescriptlang.org/) | ^5.4 | Tipagem estática |
| [Fastify](https://fastify.dev/) | ^5.8 | Framework HTTP de alta performance |
| [@fastify/cors](https://github.com/fastify/fastify-cors) | ^11.2 | Plugin para habilitar CORS |
| [tsx](https://github.com/privatenumber/tsx) | ^4.7 | Execução de TypeScript sem compilação prévia |
| [tsup](https://tsup.egoist.dev/) | ^8.0 | Bundler para gerar o build de produção |

---

## 🗂️ Estrutura do Projeto

```
project-formula1/
├── src/
│   └── server.ts       # Ponto de entrada: configuração do servidor e definição das rotas
├── .env                # Variáveis de ambiente (porta, etc.)
├── .gitignore
├── package.json
├── tsconfig.json       # Configuração do compilador TypeScript
└── README.md
```

> **Conceito chave:** Em uma API mínima como esta, toda a lógica — inicialização do servidor, dados e rotas — vive em um único arquivo (`server.ts`). À medida que o projeto cresce, esses elementos são separados em camadas (controllers, services, repositories).

---

## ⚙️ Como Rodar o Projeto

### Pré-requisitos

- Node.js 20 ou superior instalado
- npm

### Instalação

```bash
npm install
```

### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run start:dev` | Roda o servidor em modo desenvolvimento (execução única) |
| `npm run start:watch` | Roda o servidor com **hot-reload** (reinicia automaticamente ao salvar) |
| `npm run dist` | Gera o **build de produção** na pasta `dist/` |
| `npm run start:dist` | Gera o build e inicia o servidor a partir dos arquivos compilados |

```bash
# Para desenvolver, use:
npm run start:watch
```

O servidor ficará disponível em: **`http://localhost:3333`**

---

## 🛣️ Rotas da API

### `GET /teams`
Retorna a lista de todas as equipes de Fórmula 1.

**Exemplo de resposta:**
```json
{
  "teams": [
    { "id": 1, "name": "McLaren", "base": "Woking, Reino Unido" },
    { "id": 2, "name": "Mercedes", "base": "Brackley, Reino Unido" }
  ]
}
```

---

### `GET /drivers`
Retorna a lista de todos os pilotos cadastrados.

**Exemplo de resposta:**
```json
{
  "drivers": [
    { "id": 1, "name": "Max Verstappen", "team": "Red Bull Racing" },
    { "id": 2, "name": "Lewis Hamilton", "team": "Ferrari" }
  ]
}
```

---

### `GET /drivers/:id`
Retorna um piloto específico pelo seu `id`.

**Parâmetro de rota:** `:id` (número inteiro)

**Exemplo de requisição:**
```
GET http://localhost:3333/drivers/1
```

**Exemplo de resposta (200 OK):**
```json
{
  "driver": { "id": 1, "name": "Max Verstappen", "team": "Red Bull Racing" }
}
```

**Exemplo de resposta (404 Not Found):**
```json
{
  "message": "Driver not found"
}
```

---

## 🧠 Conceitos Abordados

### 1. Inicialização do Servidor com Fastify

```typescript
import fastify from "fastify";

const server = fastify({})

server.listen({ port: 3333 }, () => {
    console.log('Servidor inicializado!')
})
```

O Fastify é instanciado e configurado para escutar em uma porta. O segundo argumento do `.listen()` é um **callback** executado quando o servidor sobe com sucesso.

---

### 2. Plugins — Sistema de Extensão do Fastify

```typescript
import cors from '@fastify/cors'

server.register(cors, {
    origin: '*'
})
```

O Fastify usa um sistema de **plugins** para adicionar funcionalidades. O `@fastify/cors` é um plugin oficial que adiciona os cabeçalhos necessários para que o navegador aceite requisições de origens diferentes (útil quando um front-end consome a API).

`origin: '*'` significa que **qualquer origem** pode acessar a API.

---

### 3. Definição de Rotas

```typescript
server.get('/teams', async (request, response) => {
    response.type('application/json').code(200)
    return { teams }
})
```

- **`server.get()`** registra uma rota que responde ao método HTTP `GET`.
- O primeiro argumento é o **caminho (path)** da rota.
- O segundo é um **handler assíncrono** que recebe o `request` (dados da requisição) e o `response` (objeto para construir a resposta).
- **`.type()`** define o `Content-Type` da resposta.
- **`.code()`** define o status HTTP.
- O valor retornado pelo handler é automaticamente serializado para JSON.

---

### 4. Parâmetros de Rota (Route Params) + Tipagem com TypeScript

```typescript
interface DriverParams {
    id: string,
}

server.get<{ Params: DriverParams }>('/drivers/:id', async (request, response) => {
    const id = parseInt(request.params.id)
    const driver = drivers.find(d => d.id === id)
    ...
})
```

- `:id` na URL define um **parâmetro de rota dinâmico**.
- O Fastify suporta **generics TypeScript** para tipar o shape de `request.params`, garantindo segurança de tipos.
- O parâmetro chega como `string` e é convertido para `number` com `parseInt()`.

---

### 5. Respostas com Códigos de Status HTTP

```typescript
if (!driver) {
    response.type('application/json').code(404)
    return { message: 'Driver not found' }
} else {
    response.type('application/json').code(200)
    return { driver }
}
```

Uma boa prática de API REST é retornar o **código de status HTTP correto**:
- `200 OK` — requisição bem-sucedida
- `404 Not Found` — recurso não encontrado

---

## 📁 Configuração TypeScript (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES6",
    "module": "CommonJS",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true
  }
}
```

| Opção | Descrição |
|---|---|
| `target: "ES6"` | Compila o código para a versão ES6 do JavaScript |
| `module: "CommonJS"` | Usa o sistema de módulos do Node.js (`require/exports`) |
| `outDir: "./dist"` | Pasta de destino dos arquivos compilados |
| `strict: true` | Habilita todas as checagens de tipo rigorosas |
| `esModuleInterop: true` | Permite importar módulos CommonJS com a sintaxe `import ... from` |

---

## 📚 Próximos Passos (Evolução Natural do Projeto)

Após entender esta base, os próximos conceitos a explorar são:

- [ ] **Separação em camadas** — dividir o código em `routes/`, `controllers/` e `services/`
- [ ] **Banco de dados** — substituir os arrays por um banco real (ex: SQLite com Prisma)
- [ ] **Validação de dados** — usar schemas do Fastify ou bibliotecas como `zod`
- [ ] **Variáveis de ambiente** — centralizar configurações sensíveis no `.env`
- [ ] **Tratamento de erros global** — usar `setErrorHandler` do Fastify
- [ ] **Autenticação** — JWT com `@fastify/jwt`
