// src/app.js — monta a aplicação: middlewares globais, rotas e tratamento de erros
const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session");

const sessionConfig = require("./config/session");
const logger = require("./middlewares/logger");
const locals = require("./middlewares/locals");
const { naoEncontrado, tratarErros } = require("./middlewares/erros");
const routes = require("./routes");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));
app.use(session(sessionConfig));
app.use(logger);
app.use(locals);

app.use(routes);

// Sempre por último: nenhuma rota respondeu (404) ou alguém lançou um erro (500)
app.use(naoEncontrado);
app.use(tratarErros);

module.exports = app;
