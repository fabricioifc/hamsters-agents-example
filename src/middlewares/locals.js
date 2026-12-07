// src/middlewares/locals.js — variáveis disponíveis em todas as views
const { temPermissao } = require("../config/permissoes");

module.exports = (req, res, next) => {
    res.locals.usuarioEmail = req.session.usuarioEmail || null;
    res.locals.usuarioPapel = req.session.papel || null;
    res.locals.pode = (permissao) => temPermissao(req.session.papel, permissao);
    next();
};
