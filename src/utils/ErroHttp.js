// src/utils/ErroHttp.js — um erro que sabe qual status HTTP gerar
class ErroHttp extends Error {
    constructor(status, mensagem) {
        super(mensagem);
        this.status = status;
    }
}

module.exports = ErroHttp;
