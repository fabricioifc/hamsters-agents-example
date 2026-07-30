const express = require("express");
const pool = require("./data/db");

const app = express();
const PORT = 3000;

app.use(express.json());

// arquivos estáticos
app.use(express.static("public"));

// define o EJS
app.set("view engine", "ejs");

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

    try {
        await pool.query(
            "INSERT INTO agentes (nome, codinome) VALUES ($1, $2)",
            [nome, codinome]
        );

        // volta para a lista de agentes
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

    try {
        const agenteResult = await pool.query("SELECT id FROM agentes WHERE id = $1", [agenteId]);
        if (agenteResult.rows.length === 0) {
            return res.status(404).send("Agente não encontrado.");
        }

        await pool.query(
            "INSERT INTO missoes (titulo, status, agente_id) VALUES ($1, $2, $3)",
            [titulo, status || "em andamento", agenteId]
        );

        res.redirect(`/agentes/${agenteId}`);
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao cadastrar missão.");
    }
});

// Listar todos (sem tela)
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
