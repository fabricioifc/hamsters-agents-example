// src/controllers/missaoController.js — versão final: só HTTP
const missaoService = require("../services/missaoService");

// POST /agentes/:id/missoes
async function criar(req, res) {
    const agenteId = await missaoService.criar(req.session, req.params.id, req.body);
    res.redirect(`/agentes/${agenteId}`);
}

// PUT /missoes/:id
async function atualizar(req, res) {
    const agenteId = await missaoService.atualizarStatus(req.session, req.params.id, req.body.status);
    res.redirect(`/agentes/${agenteId}`);
}

// DELETE /missoes/:id
async function excluir(req, res) {
    const agenteId = await missaoService.excluir(req.params.id);
    res.redirect(`/agentes/${agenteId}`);
}

module.exports = { criar, atualizar, excluir };
