# 🐹 Agência Internacional de Hamsters Espiões

Aplicação web simples para gerenciamento de agentes espiões e suas respectivas missões secretas. Desenvolvida com Node.js, Express, EJS e PostgreSQL em container Docker.

## 🛠️ Tecnologias Utilizadas

- **Node.js** (com Express)
- **PostgreSQL** (via Docker Compose)
- **EJS** (Embedded JavaScript Templates)
- **dotenv** (Gerenciamento de variáveis de ambiente)
- **method-override** (Suporte a verbos PUT e DELETE em formulários HTML)
- **CSS3** nativo

## 📋 Pré-requisitos

- **Node.js** instalado (v18 ou superior)
- **Docker** e **Docker Compose** instalados

## ⚙️ Configuração do Ambiente (.env)

Crie um arquivo `.env` na raiz do projeto com as credenciais do banco de dados utilizadas no Docker e na aplicação:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5433
DB_USER=postgres
DB_PASSWORD=suasenha
DB_NAME=agencia_hamsters
SESSION_SECRET=use-uma-chave-aleatoria-longa
```

Gere uma chave para `SESSION_SECRET` com:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Não reutilize a chave de exemplo em produção.

## 🚀 Como Executar o Projeto

### Iniciar o Banco de Dados (PostgreSQL via Docker)

Suba o container do banco de dados. O arquivo de esquema SQL (`src/data/schema.sql`) será executado automaticamente na primeira inicialização:

```bash
docker compose up -d
```

> **Nota:** O banco de dados estará acessível na porta externa **5433**.

O esquema inicial inclui os usuários de demonstração abaixo (senha `123456`):

- `comandante@agencia.com` — comandante
- `fofucho@agencia.com` — agente
- `bolinha@agencia.com` — agente

Para aplicar o novo esquema em uma instalação existente, é necessário recriar o volume do banco. **Isso apaga os dados locais**:

```bash
docker compose down -v
docker compose up -d
```

### Iniciar a Aplicação Node.js

Para rodar a aplicação, utilize o script padrão definido no `package.json`:

```bash
npm install
npm run start   # production
npm run dev     # development
```

Acesse a aplicação no seu navegador: [http://localhost:3000](http://localhost:3000)

## 🛑 Como Parar o Banco de Dados

Para parar os serviços do Docker:

```bash
docker compose down
```
