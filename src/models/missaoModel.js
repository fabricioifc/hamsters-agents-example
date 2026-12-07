// src/models/missaoModel.js — acesso à tabela missoes
const pool = require("../data/db");

async function listarPorAgente(agenteId) {
    const result = await pool.query(
        "SELECT * FROM missoes WHERE agente_id = $1 ORDER BY id",
        [agenteId]
    );
    return result.rows;
}

// A missão + quem recrutou o agente dela (para conferir o dono)
async function buscarComDono(id) {
    const result = await pool.query(
        `SELECT m.id, m.agente_id, a.criado_por
           FROM missoes m
           JOIN agentes a ON a.id = m.agente_id
          WHERE m.id = $1`,
        [id]
    );
    return result.rows[0];
}

async function criar({ titulo, status, agenteId }) {
    await pool.query(
        "INSERT INTO missoes (titulo, status, agente_id) VALUES ($1, $2, $3)",
        [titulo, status, agenteId]
    );
}

async function atualizarStatus(id, status) {
    await pool.query("UPDATE missoes SET status = $1 WHERE id = $2", [status, id]);
}

// Devolve o agente_id da missão apagada, ou undefined se ela não existia
async function remover(id) {
    const result = await pool.query(
        "DELETE FROM missoes WHERE id = $1 RETURNING agente_id",
        [id]
    );
    return result.rows[0]?.agente_id;
}

module.exports = { listarPorAgente, buscarComDono, criar, atualizarStatus, remover };
