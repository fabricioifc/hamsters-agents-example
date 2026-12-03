-- Ordem importa: agentes dependem de usuarios e missoes dependem de agentes.
DROP TABLE IF EXISTS missoes;
DROP TABLE IF EXISTS agentes;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(150) UNIQUE NOT NULL,
    senha_hash VARCHAR(60) NOT NULL,
    papel VARCHAR(20) NOT NULL DEFAULT 'agente'
        CHECK (papel IN ('agente', 'comandante')),
    ultimo_login TIMESTAMP WITH TIME ZONE,
    data_criacao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE agentes (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    codinome VARCHAR(50),
    criado_por INTEGER REFERENCES usuarios(id)
);

CREATE TABLE missoes (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    status VARCHAR(20) DEFAULT 'em andamento',
    agente_id INTEGER REFERENCES agentes(id) ON DELETE CASCADE
);

-- Dados de teste · senha de todos: 123456
INSERT INTO usuarios (nome, email, senha_hash, papel) VALUES
    ('Comandante Biscoito', 'comandante@agencia.com',
     '$2a$12$kHmEJdnoWcfzkKO8TBC2Euw1dX8iWzFznZ82NPXfWnP42hnIKf.3S', 'comandante'),
    ('Agente Fofucho', 'fofucho@agencia.com',
     '$2a$12$kHmEJdnoWcfzkKO8TBC2Euw1dX8iWzFznZ82NPXfWnP42hnIKf.3S', 'agente'),
    ('Agente Bolinha', 'bolinha@agencia.com',
     '$2a$12$kHmEJdnoWcfzkKO8TBC2Euw1dX8iWzFznZ82NPXfWnP42hnIKf.3S', 'agente');

INSERT INTO agentes (nome, codinome, criado_por) VALUES
    ('Fofucho', 'Agente F', 2),
    ('Bolinha', 'Agente B', 3);

INSERT INTO missoes (titulo, status, agente_id) VALUES
    ('Roubar sementes', 'em andamento', 1),
    ('Espionar os gatos', 'em andamento', 2);
