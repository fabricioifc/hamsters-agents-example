const express = require("express");
const path = require('path')
const methodOverride = require("method-override");
const pool = require("./data/db");
const session = require("express-session");

const app = express();
const PORT = 3000;

app.use(express.json());
// Suporte ao envio de formulários HTML (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// Permite sobrescrever métodos HTTP via query string ?_method=PUT ou DELETE
app.use(methodOverride("_method"));

// Arquivos estáticos
app.use(express.static("public"));

// Define o EJS
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(session({
    // assina o cookie, evita adulteração
    secret: process.env.SESSION_SECRET || 'ifcvideira',
    resave: false,          // não salva sessão se não houver alterações
    saveUninitialized: true, // não cria sessão se não houver login
    cookie: {
        // impede acesso ao cookie via JavaScript (XSS)
        httpOnly: true,
        // true em produção, exige HTTPS
        secure: false,
        // impede envio do cookie em requisições cross-site (CSRF)
        sameSite: "strict",
        // 1 hora, depois disso o cookie expira e o usuário precisa logar novamente
        maxAge: 1000 * 60 * 60
    }
}));


app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Página inicial
app.get("/", (req, res) => {
    res.render("index", {
        titulo: "🐹 Agência Internacional de Hamsters Espiões"
    });
});

// Lista todos
app.get("/agentes", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM agentes ORDER BY id");
        res.render("agentes", {
            agentes: result.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao buscar agentes.");
    }
});

// Buscar pelo #id (com as missões do agente)
app.get("/agentes/:id", async (req, res) => {
    const id = Number(req.params.id);

    try {
        const agenteResult = await pool.query("SELECT * FROM agentes WHERE id = $1", [id]);
        const agente = agenteResult.rows[0];

        if (!agente) return res.status(404).send("Agente não encontrado.");

        const missoesResult = await pool.query(
            "SELECT * FROM missoes WHERE agente_id = $1 ORDER BY id",
            [id]
        );

        res.render("agente", { agente, missoes: missoesResult.rows });
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao buscar agente.");
    }
});

// Cadastra novo agente
app.post("/agentes", async (req, res) => {
    const { nome, codinome } = req.body;

    // Validação de campo obrigatório sem tocar no banco
    if (!nome || !nome.trim()) {
        return res.status(400).send("O campo 'nome' é obrigatório.");
    }

    try {
        await pool.query(
            "INSERT INTO agentes (nome, codinome) VALUES ($1, $2)",
            [nome.trim(), codinome ? codinome.trim() : null]
        );

        res.redirect("/agentes");
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao cadastrar agente.");
    }
});

// Cadastra nova missão para um agente
app.post("/agentes/:id/missoes", async (req, res) => {
    const agenteId = Number(req.params.id);
    const { titulo, status } = req.body;

    // Validação prévia
    if (!titulo || !titulo.trim()) {
        return res.status(400).send("O campo 'titulo' da missão é obrigatório.");
    }

    try {
        const agenteResult = await pool.query("SELECT id FROM agentes WHERE id = $1", [agenteId]);
        if (agenteResult.rows.length === 0) {
            return res.status(404).send("Agente não encontrado.");
        }

        await pool.query(
            "INSERT INTO missoes (titulo, status, agente_id) VALUES ($1, $2, $3)",
            [titulo.trim(), status || "em andamento", agenteId]
        );

        res.redirect(`/agentes/${agenteId}`);
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao cadastrar missão.");
    }
});

// Atualiza status/dados da missão (UPDATE)
app.put("/missoes/:id", async (req, res) => {
    const missaoId = Number(req.params.id);
    const { status, agente_id } = req.body;

    // Validação prévia
    if (!status || !status.trim()) {
        return res.status(400).send("O campo 'status' é obrigatório.");
    }

    try {
        await pool.query(
            "UPDATE missoes SET status = $1 WHERE id = $2",
            [status.trim(), missaoId]
        );

        // Redireciona de volta para a página do agente correspondente
        res.redirect(`/agentes/${agente_id}`);
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao atualizar missão.");
    }
});

// Deleta missão (DELETE)
app.delete("/missoes/:id", async (req, res) => {
    const missaoId = Number(req.params.id);
    const { agente_id } = req.body;

    try {
        await pool.query("DELETE FROM missoes WHERE id = $1", [missaoId]);
        res.redirect(`/agentes/${agente_id}`);
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao excluir missão.");
    }
});

// API - Listar todos (sem tela)
app.get("/api/agentes", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM agentes ORDER BY id");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: "Erro ao buscar agentes." });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});