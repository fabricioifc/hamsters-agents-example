const express = require("express");
const path = require('path')
const methodOverride = require("method-override");
const session = require("express-session");
const pool = require("./data/db");
const bcrypt = require("bcrypt");

const app = express();
const PORT = 4000;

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
    saveUninitialized: false, // não cria sessão para quem não gravou nada nela
    cookie: {
        // impede acesso ao cookie via JavaScript (XSS)
        httpOnly: true,
        // true em produção, exige HTTPS
        secure: false,
        // impede envio do cookie em requisições cross-site (CSRF)
        sameSite: "lax",
        // 1 hora, depois disso o cookie expira e o usuário precisa logar novamente
        maxAge: 1000 * 60 * 60
    }
}));


app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Disponibiliza o e-mail do usuário logado (ou null) para todas as views
app.use((req, res, next) => {
    res.locals.usuarioEmail = req.session.usuarioEmail || null;
    next();
});

async function cadastrarUsuario(email, senha) {
    const senhaHash = await bcrypt.hash(senha, 10);

    await pool.query(
        "INSERT INTO usuarios (email, senha_hash) VALUES ($1, $2)",
        [email.trim(), senhaHash]
    );
}

// Middleware: bloqueia a rota se não houver sessão ativa
function requireLogin(req, res, next) {
    if (!req.session.usuarioId) {
        return res.status(401).send("É preciso fazer login para realizar esta ação.");
    }
    next();
}

// Busca o usuário pelo email e confere a senha com bcrypt
async function autenticar(email, senha) {
    const result = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email]);
    const usuario = result.rows[0];
    if (!usuario) return null;

    const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
    return senhaValida ? usuario : null;
}

// Cadastra um novo usuário (login) para um agente
app.post("/usuarios", async (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).send("Os campos 'email' e 'senha' são obrigatórios.");
    }

    try {
        await cadastrarUsuario(email, senha);
        res.redirect("/login");
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao cadastrar usuário. O e-mail já pode estar em uso.");
    }
});

const crypto = require("crypto");

// Gera um token CSRF novo, guarda na sessão e devolve para a view
function novoCsrfToken(req) {
    req.session.csrfToken = crypto.randomBytes(32).toString("hex");
    return req.session.csrfToken;
}

// Tela de login
app.get("/login", (req, res) => {
    res.render("login", { erro: null, csrfToken: novoCsrfToken(req) });
});

// Autentica e cria a sessão
app.post("/login", async (req, res) => {
    // Sem token na sessão, undefined !== undefined seria false e a checagem passaria
    const tokenDaSessao = req.session.csrfToken;
    if (!tokenDaSessao || req.body.csrfToken !== tokenDaSessao) {
        return res.status(403).send("Token CSRF inválido.");
    }
    const { email, senha } = req.body;

    try {
        const usuario = await autenticar(email || "", senha || "");
        if (!usuario) {
            return res.status(401).render("login", {
                erro: "E-mail ou senha inválidos.",
                csrfToken: novoCsrfToken(req)
            });
        }

        // Regenera o ID de sessão no login, evitando session fixation
        req.session.regenerate((err) => {
            if (err) {
                console.error(err);
                return res.status(500).send("Erro ao criar sessão.");
            }
            req.session.usuarioId = usuario.id;
            req.session.usuarioEmail = usuario.email;
            res.redirect("/agentes");
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao autenticar.");
    }
});

// Encerra a sessão
app.post("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) console.error(err);
        res.clearCookie("connect.sid");
        res.redirect("/");
    });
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

// Cadastra novo agente (requer login)
app.post("/agentes", requireLogin, async (req, res) => {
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

// Cadastra nova missão para um agente (requer login)
app.post("/agentes/:id/missoes", requireLogin, async (req, res) => {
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

// Atualiza status/dados da missão (UPDATE) (requer login)
app.put("/missoes/:id", requireLogin, async (req, res) => {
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

// Deleta missão (DELETE) (requer login)
app.delete("/missoes/:id", requireLogin, async (req, res) => {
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

app.get("/contador", (req, res) => {
    req.session.visitas = (req.session.visitas || 0) + 1;
    res.send(`Visitas: ${req.session.visitas} · ID da sessão: ${req.sessionID}`);
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});