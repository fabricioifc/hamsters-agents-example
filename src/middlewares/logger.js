// src/middlewares/logger.js — registra cada requisição no terminal
module.exports = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};
