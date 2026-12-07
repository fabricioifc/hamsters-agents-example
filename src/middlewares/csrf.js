// src/middlewares/csrf.js — token CSRF do formulário de login
const crypto = require("crypto");

// Gera um token novo, guarda na sessão e devolve para a view
function novoCsrfToken(req) {
    req.session.csrfToken = crypto.randomBytes(32).toString("hex");
    return req.session.csrfToken;
}

// Middleware: confere o token enviado pelo formulário
function verificarCsrf(req, res, next) {
    // Sem token na sessão, undefined !== undefined seria false e a checagem passaria
    const tokenDaSessao = req.session.csrfToken;
    if (!tokenDaSessao || !req.body || req.body.csrfToken !== tokenDaSessao) {
        return res.status(403).send("Token CSRF inválido.");
    }
    next();
}

module.exports = { novoCsrfToken, verificarCsrf };
