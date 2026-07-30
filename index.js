const express = require("express");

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

// Banco de dados "fake"
const agentes = [
    { id: 1, nome: "Fofucho", missao: "Roubar sementes" },
    { id: 2, nome: "Bolinha", missao: "Espionar os gatos" }
];



// Página inicial
app.get("/", (req, res) => {
    res.render("index", {
        titulo: "🐹 Agência Internacional de Hamsters Espiões"
    });

});

// Lista todos
app.get("/agentes", (req, res) => {
    res.render("agentes", {
        agentes
    });

});

// Buscar pelo #id
app.get("/agentes/:id", (req, res) => {
    const id = Number(req.params.id);
    const agente = agentes.find(a => a.id === id);

    if (!agente) return res.status(404).send("Agente não encontrado.");
    res.render("agente", { agente });
});

// Cadastra novo agente
app.post("/agentes", (req, res) => {

    const novo = {
        id: agentes.length + 1,
        nome: req.body.nome,
        missao: req.body.missao
    };

    agentes.push(novo);

    // volta para a lista de agentes
    res.redirect("/agentes");

});

// Listar todos (sem tela)
app.get("/api/agentes", (req, res) => {
    res.json(agentes);
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});