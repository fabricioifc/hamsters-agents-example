// src/routes/missaoRoutes.js — montado em /missoes
const express = require("express");
const missoes = require("../controllers/missaoController");
const { requireLogin, requirePermissao } = require("../middlewares/auth");

const router = express.Router();

router.put("/:id", requireLogin, requirePermissao("missao:atualizar"), missoes.atualizar);
router.delete("/:id", requireLogin, requirePermissao("missao:excluir"), missoes.excluir);

module.exports = router;
