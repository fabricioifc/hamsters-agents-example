// src/controllers/agenteController.js — telas e ações sobre agentes
const Agente = require("../models/agenteModel");
const Missao = require("../models/missaoModel");
const { podeGerenciarAgente } = require("../config/permissoes");

// GET /agentes
async function listar(req, res) {
    const agentes = await Agente.listar();
    res.render("agentes", { agentes });
}

// GET /agentes/:id
async function mostrar(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(404).send("Agente não encontrado.");

    const agente = await Agente.buscarPorId(id);
    if (!agente) return res.status(404).send("Agente não encontrado.");

    const missoes = await Missao.listarPorAgente(id);
    const podeGerenciar = req.session.usuarioId
        ? podeGerenciarAgente(req.session, agente)
        : false;

    res.render("agente", { agente, missoes, podeGerenciar });
}

// POST /agentes
async function criar(req, res) {
    const { nome, codinome } = req.body;
    if (!nome || !nome.trim()) {
        return res.status(400).send("O campo 'nome' é obrigatório.");
    }

    await Agente.criar({
        nome: nome.trim(),
        codinome: codinome ? codinome.trim() : null,
        criadoPor: req.session.usuarioId   // dono vem da sessão, nunca do formulário
    });
    res.redirect("/agentes");
}

// DELETE /agentes/:id
async function aposentar(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(404).send("Agente não encontrado.");

    const apagou = await Agente.remover(id);
    if (!apagou) return res.status(404).send("Agente não encontrado.");
    res.redirect("/agentes");
}

// GET /api/agentes — mesmo model, outra "view": JSON
async function listarJson(req, res) {
    res.json(await Agente.listar());
}

module.exports = { listar, mostrar, criar, aposentar, listarJson };
