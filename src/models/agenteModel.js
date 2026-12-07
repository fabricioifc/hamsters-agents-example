// src/models/agenteModel.js — acesso à tabela agentes
const pool = require("../data/db");

async function listar() {
    const result = await pool.query("SELECT * FROM agentes ORDER BY id");
    return result.rows;
}

async function buscarPorId(id) {
    const result = await pool.query("SELECT * FROM agentes WHERE id = $1", [id]);
    return result.rows[0];
}

async function criar({ nome, codinome, criadoPor }) {
    await pool.query(
        "INSERT INTO agentes (nome, codinome, criado_por) VALUES ($1, $2, $3)",
        [nome, codinome, criadoPor]
    );
}

// Devolve true se apagou, false se o agente não existia
async function remover(id) {
    const result = await pool.query("DELETE FROM agentes WHERE id = $1", [id]);
    return result.rowCount > 0;
}

module.exports = { listar, buscarPorId, criar, remover };
