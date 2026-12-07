// src/routes/index.js — junta todos os roteadores em um só
const express = require("express");
const router = express.Router();

router.use(require("./homeRoutes"));
router.use(require("./authRoutes"));
router.use("/agentes", require("./agenteRoutes"));
router.use("/missoes", require("./missaoRoutes"));
router.use("/api", require("./apiRoutes"));

module.exports = router;
