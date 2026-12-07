// src/controllers/homeController.js — páginas soltas
function inicio(req, res) {
    res.render("index", { titulo: "🐹 Agência Internacional de Hamsters Espiões" });
}

// Demonstração de sessão (Parte 2)
function contador(req, res) {
    req.session.visitas = (req.session.visitas || 0) + 1;
    res.send(`Visitas: ${req.session.visitas} · ID da sessão: ${req.sessionID}`);
}

module.exports = { inicio, contador };
