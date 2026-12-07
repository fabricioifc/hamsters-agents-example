// src/services/missaoService.js — regras de negócio das missões
// Não conhece req, res nem HTML: recebe dados, devolve dados ou lança ErroHttp.
const Agente = require("../models/agenteModel");
const Missao = require("../models/missaoModel");
const { podeGerenciarAgente } = require("../config/permissoes");
const ErroHttp = require("../utils/ErroHttp");

function lerId(valor, mensagem) {
    const id = Number(valor);
    if (!Number.isInteger(id) || id < 1) throw new ErroHttp(404, mensagem);
    return id;
}

async function criar(sessao, agenteIdBruto, { titulo, status }) {
    const agenteId = lerId(agenteIdBruto, "Agente não encontrado.");
    if (!titulo || !titulo.trim()) {
        throw new ErroHttp(400, "O campo 'titulo' da missão é obrigatório.");
    }

    const agente = await Agente.buscarPorId(agenteId);
    if (!agente) throw new ErroHttp(404, "Agente não encontrado.");
    if (!podeGerenciarAgente(sessao, agente)) {
        throw new ErroHttp(403, "Acesso negado: este agente não foi recrutado por você.");
    }

    await Missao.criar({ titulo: titulo.trim(), status: status || "em andamento", agenteId });
    return agenteId;
}

async function atualizarStatus(sessao, missaoIdBruto, status) {
    const missaoId = lerId(missaoIdBruto, "Missão não encontrada.");
    if (!status || !status.trim()) {
        throw new ErroHttp(400, "O campo 'status' é obrigatório.");
    }

    const missao = await Missao.buscarComDono(missaoId);
    if (!missao) throw new ErroHttp(404, "Missão não encontrada.");
    if (!podeGerenciarAgente(sessao, { criado_por: missao.criado_por })) {
        throw new ErroHttp(403, "Acesso negado: esta missão não é de um agente seu.");
    }

    await Missao.atualizarStatus(missaoId, status.trim());
    return missao.agente_id;
}

async function excluir(missaoIdBruto) {
    const missaoId = lerId(missaoIdBruto, "Missão não encontrada.");
    const agenteId = await Missao.remover(missaoId);
    if (!agenteId) throw new ErroHttp(404, "Missão não encontrada.");
    return agenteId;
}

module.exports = { criar, atualizarStatus, excluir };
