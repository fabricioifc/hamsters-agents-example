// src/middlewares/erros.js — os dois últimos middlewares da aplicação
const ErroHttp = require("../utils/ErroHttp");

// Nenhuma rota respondeu
function naoEncontrado(req, res) {
    res.status(404).send("Página não encontrada.");
}

// Quatro parâmetros: é assim que o Express reconhece um middleware de erro
function tratarErros(err, req, res, next) {
    // Erro previsto, lançado por um service: já traz status e mensagem
    if (err instanceof ErroHttp) {
        return res.status(err.status).send(err.message);
    }
    // Erro inesperado (banco fora do ar, bug): registra e responde genérico
    console.error(err);
    res.status(500).send("Erro interno no servidor.");
}

module.exports = { naoEncontrado, tratarErros };
