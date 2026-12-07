// srv/data/db.js
require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
});

// Se o banco cair, as conexões ociosas do pool emitem "error".
// Sem este listener, o Node encerraria o processo inteiro.
pool.on("error", (err) => {
    console.error("Conexão com o PostgreSQL perdida:", err.message);
});

module.exports = pool;



