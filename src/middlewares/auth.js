// src/middlewares/auth.js — barram a requisição antes de chegar ao controller
const { temPermissao } = require("../config/permissoes");

// 401: não sei quem você é
function requireLogin(req, res, next) {
    if (!req.session.usuarioId) {
        return res.status(401).send("É preciso fazer login para realizar esta ação.");
    }
    next();
}

// 403: sei quem você é, e seu papel não permite
function requirePermissao(permissao) {
    return (req, res, next) => {
        if (!temPermissao(req.session.papel, permissao)) {
            return res.status(403).send("Acesso negado: seu nível de acesso não permite esta ação.");
        }
        next();
    };
}

module.exports = { requireLogin, requirePermissao };
