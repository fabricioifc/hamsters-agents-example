// src/config/permissoes.js — regras de autorização (RBAC + dono do recurso)
// Funções puras: não conhecem Express, req, res nem banco.

const PERMISSOES = {
    agente: [
        "agente:criar",
        "missao:criar",
        "missao:atualizar"
    ],
    comandante: [
        "agente:criar",
        "agente:aposentar",
        "missao:criar",
        "missao:atualizar",
        "missao:excluir"
    ]
};

function temPermissao(papel, permissao) {
    const lista = Object.hasOwn(PERMISSOES, papel) ? PERMISSOES[papel] : [];
    return lista.includes(permissao);
}

function podeGerenciarAgente(sessao, agente) {
    if (sessao.papel === "comandante") return true;
    return agente.criado_por === sessao.usuarioId;
}

module.exports = { PERMISSOES, temPermissao, podeGerenciarAgente };
