// src/index.js — ponto de entrada: só liga o servidor
require("dotenv").config();
const app = require("./app");

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});
