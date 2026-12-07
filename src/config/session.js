// src/config/session.js — opções do express-session
if (!process.env.SESSION_SECRET) {
    throw new Error("A variável SESSION_SECRET precisa estar configurada.");
}

module.exports = {
    secret: process.env.SESSION_SECRET, // assina o cookie, evita adulteração
    resave: false,                      // não salva sessão se não houver alterações
    saveUninitialized: false,           // não cria sessão para quem não gravou nada nela
    cookie: {
        httpOnly: true,                                  // impede acesso via JavaScript (XSS)
        secure: process.env.NODE_ENV === "production",   // exige HTTPS em produção
        sameSite: "lax",                                 // dificulta CSRF
        maxAge: 1000 * 60 * 60                           // 1 hora
    }
};
