-- src/data/schema.sql

DROP TABLE IF EXISTS missoes;
DROP TABLE IF EXISTS agentes;

CREATE TABLE agentes (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    codinome VARCHAR(50)
);

CREATE TABLE missoes (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    status VARCHAR(20) DEFAULT 'em andamento',
    agente_id INTEGER REFERENCES agentes(id)
);

DROP TABLE IF EXISTS usuarios;
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha_hash VARCHAR(60) NOT NULL,
    ultimo_login TIMESTAMP WITH TIME ZONE NULL,
    data_criacao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Dados iniciais
INSERT INTO agentes (nome, codinome) VALUES
    ('Fofucho', 'Agente F'),
    ('Bolinha', 'Agente B');

INSERT INTO missoes (titulo, status, agente_id) VALUES
    ('Roubar sementes', 'em andamento', 1),
    ('Espionar os gatos', 'em andamento', 2);

-- senha padrão: 123456
INSERT INTO usuarios (nome, email, senha_hash, ultimo_login) VALUES
    ('Comandante Biscoito', 'comandante@agencia.com', 
    '$2a$12$kHmEJdnoWcfzkKO8TBC2Euw1dX8iWzFznZ82NPXfWnP42hnIKf.3S', CURRENT_TIMESTAMP),
    ('Agente Fofucho', 'fofucho@agencia.com', 
    '$2a$12$kHmEJdnoWcfzkKO8TBC2Euw1dX8iWzFznZ82NPXfWnP42hnIKf.3S', '2026-08-04 14:30:00-03');

DROP TABLE IF EXISTS usuarios;
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(150) UNIQUE NOT NULL,
    senha_hash VARCHAR(60) NOT NULL,
    ultimo_login TIMESTAMP WITH TIME ZONE,
    data_criacao TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- senha de teste: 123456
INSERT INTO usuarios (nome, email, senha_hash) VALUES
    ('Comandante Biscoito', 'comandante@agencia.com',
     '$2a$12$kHmEJdnoWcfzkKO8TBC2Euw1dX8iWzFznZ82NPXfWnP42hnIKf.3S');