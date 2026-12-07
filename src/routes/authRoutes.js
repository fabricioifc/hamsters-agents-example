// src/routes/authRoutes.js
const express = require("express");
const auth = require("../controllers/authController");
const { verificarCsrf } = require("../middlewares/csrf");

const router = express.Router();

router.get("/login", auth.telaLogin);
router.post("/login", verificarCsrf, auth.entrar);
router.post("/logout", auth.sair);
router.post("/usuarios", auth.cadastrar);

module.exports = router;
