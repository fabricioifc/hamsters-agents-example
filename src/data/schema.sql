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

-- Dados iniciais
INSERT INTO agentes (nome, codinome) VALUES
    ('Fofucho', 'Agente F'),
    ('Bolinha', 'Agente B');

INSERT INTO missoes (titulo, status, agente_id) VALUES
    ('Roubar sementes', 'em andamento', 1),
    ('Espionar os gatos', 'em andamento', 2);



