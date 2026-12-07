// src/routes/homeRoutes.js
const express = require("express");
const home = require("../controllers/homeController");

const router = express.Router();

router.get("/", home.inicio);
router.get("/contador", home.contador);

module.exports = router;
