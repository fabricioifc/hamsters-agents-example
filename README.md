# 🐹 Agência Internacional de Hamsters Espiões

Aplicação web simples para gerenciamento de agentes espiões e suas respectivas missões secretas. Desenvolvida com Node.js, Express, EJS e PostgreSQL em container Docker.

---

## 🛠️ Tecnologias Utilizadas

- **Node.js** (com Express)
- **PostgreSQL** (via Docker Compose)
- **EJS** (Embedded JavaScript Templates)
- **dotenv** (Gerenciamento de variáveis de ambiente)
- **method-override** (Suporte a verbos PUT e DELETE em formulários HTML)
- **CSS3** nativo

---

## 📋 Pré-requisitos

- **Node.js** instalado (v18 ou superior)
- **Docker** e **Docker Compose** instalados

---

## ⚙️ Configuração do Ambiente (.env)

Crie um arquivo `.env` na raiz do projeto com as credenciais do banco de dados utilizadas no Docker e na aplicação:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5433
DB_USER=postgres
DB_PASSWORD=suasenha
DB_NAME=agencia_hamsters
```

````

---

## 🚀 Como Executar o Projeto

### 1. Clonar o repositório e instalar dependências

```bash
git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
cd seu-repositorio
npm install

```

### 2. Iniciar o Banco de Dados (PostgreSQL via Docker)

Suba o container do banco de dados. O arquivo de esquema SQL (`src/data/schema.sql`) será executado automaticamente na primeira inicialização:

```bash
docker compose up -d

```

> **Nota:** O banco de dados estará acessível na porta externa **5433**.

### 3. Iniciar a Aplicação Node.js

Para rodar a aplicação, utilize o script padrão definido no `package.json`:

```bash
npm start

```

Acesse a aplicação no seu navegador: [http://localhost:3000](http://localhost:3000)

---

## 🗄️ Esquema do Banco (`src/data/schema.sql`)

Caso precise consultar a estrutura criada automaticamente pelo Docker:

```sql
CREATE TABLE IF NOT EXISTS agentes (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    codinome VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS missoes (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    status VARCHAR(50) DEFAULT 'em andamento',
    agente_id INT REFERENCES agentes(id) ON DELETE CASCADE
);

```

---

## 📌 Funcionalidades

- **Agentes:**
- Listar todos os agentes cadastrados.
- Cadastrar novos agentes (com validação de campos obrigatórios - HTTP 400).
- Visualizar detalhes do agente e suas missões associadas.

- **Missões:**
- Cadastrar novas missões para um agente.
- Marcar/Desmarcar missões como concluídas via _checkbox_ (`PUT`).
- Excluir missões (`DELETE`).

- **API REST:**
- `GET /api/agentes` — Retorna a lista de agentes em formato JSON.

---

## 🛑 Como Parar o Banco de Dados

Para parar os serviços do Docker:

```bash
docker compose down
```
````
