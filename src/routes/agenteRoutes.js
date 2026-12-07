// src/routes/agenteRoutes.js — montado em /agentes
const express = require("express");
const agentes = require("../controllers/agenteController");
const missoes = require("../controllers/missaoController");
const { requireLogin, requirePermissao } = require("../middlewares/auth");

const router = express.Router();

router.get("/", agentes.listar);
router.get("/:id", agentes.mostrar);
router.post("/", requireLogin, requirePermissao("agente:criar"), agentes.criar);
router.delete("/:id", requireLogin, requirePermissao("agente:aposentar"), agentes.aposentar);

// Missão nasce "dentro" de um agente: POST /agentes/:id/missoes
router.post("/:id/missoes", requireLogin, requirePermissao("missao:criar"), missoes.criar);

module.exports = router;
