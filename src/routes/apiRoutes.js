// src/routes/apiRoutes.js — montado em /api
const express = require("express");
const agentes = require("../controllers/agenteController");

const router = express.Router();

router.get("/agentes", agentes.listarJson);

module.exports = router;
