// src/controllers/authController.js — login, logout e cadastro de usuário
const bcrypt = require("bcrypt");
const Usuario = require("../models/usuarioModel");
const { novoCsrfToken } = require("../middlewares/csrf");

// GET /login
function telaLogin(req, res) {
    res.render("login", { erro: null, csrfToken: novoCsrfToken(req) });
}

// POST /login (o verificarCsrf já rodou antes, na rota)
async function entrar(req, res, next) {
    const email = typeof req.body.email === "string" ? req.body.email.trim() : "";
    const senha = typeof req.body.senha === "string" ? req.body.senha : "";

    const usuario = await Usuario.buscarPorEmail(email);
    const senhaValida = usuario && await bcrypt.compare(senha, usuario.senha_hash);

    if (!senhaValida) {
        return res.status(401).render("login", {
            erro: "E-mail ou senha inválidos.",
            csrfToken: novoCsrfToken(req)
        });
    }

    // Regenera o ID de sessão no login, evitando session fixation
    req.session.regenerate((err) => {
        if (err) return next(err);
        req.session.usuarioId = usuario.id;
        req.session.usuarioEmail = usuario.email;
        req.session.papel = usuario.papel;
        res.redirect("/agentes");
    });
}

// POST /logout
function sair(req, res, next) {
    req.session.destroy((err) => {
        if (err) return next(err);
        res.clearCookie("connect.sid");
        res.redirect("/");
    });
}

// POST /usuarios
async function cadastrar(req, res) {
    const { email, senha } = req.body || {};

    if (typeof email !== "string" || !email.trim() ||
        typeof senha !== "string" || senha.length < 6) {
        return res.status(400).render("login", {
            erro: "Informe e-mail e uma senha com pelo menos 6 caracteres.",
            csrfToken: novoCsrfToken(req)
        });
    }

    const senhaHash = await bcrypt.hash(senha, 10);
    try {
        await Usuario.criar(email.trim(), senhaHash);
    } catch (err) {
        if (err.code === "23505") { // violação de UNIQUE: e-mail repetido
            return res.status(409).render("login", {
                erro: "Este e-mail já está cadastrado.",
                csrfToken: novoCsrfToken(req)
            });
        }
        throw err; // qualquer outro erro segue para o tratarErros
    }
    res.redirect("/login");
}

module.exports = { telaLogin, entrar, sair, cadastrar };
