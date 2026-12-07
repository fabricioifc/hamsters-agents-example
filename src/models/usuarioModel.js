// src/models/usuarioModel.js — acesso à tabela usuarios
const pool = require("../data/db");

async function buscarPorEmail(email) {
    const result = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email]);
    return result.rows[0];
}

async function criar(email, senhaHash) {
    await pool.query(
        "INSERT INTO usuarios (email, senha_hash) VALUES ($1, $2)",
        [email, senhaHash]
    );
}

module.exports = { buscarPorEmail, criar };
