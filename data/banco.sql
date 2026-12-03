-- BANCO DA CLÍNICA VETERINÁRIA

-- CRIAR O BANCO
CREATE DATABASE db_clinica;

-- UTILIZAR O BANCO
USE db_clinica;

-- CRIAR AS TABELAS

-- CRIAR TABELA USUÁRIOS
CREATE TABLE tb_usuarios(
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(45) NOT NULL,
    email VARCHAR(45) NOT NULL UNIQUE,
    senha VARCHAR(60) NOT NULL,
    perfil VARCHAR(10)
);


-- TABELA TUTOR
CREATE TABLE tb_tutores(
    id_tutor INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    cpf VARCHAR(11) NOT NULL,
    telefone VARCHAR(15),
    email VARCHAR(100),
    senha VARCHAR(60) NOT NULL
);


-- TABELA PET
CREATE TABLE tb_pets(
    id_pet INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(45),
    raca VARCHAR(100),
    dt_nascimento DATE,
    tutor INT NOT NULL,
    FOREIGN KEY (tutor) REFERENCES tb_tutores(id_tutor)
);


-- TABELA AGENDAMENTO
CREATE TABLE tb_agendamentos(
    id_agendamento INT PRIMARY KEY AUTO_INCREMENT,
    dt_agendamento DATE NOT NULL,
    pet INT NOT NULL,
    FOREIGN KEY (pet) REFERENCES tb_pets(id_pet)
);


-- INSERIR INFORMAÇÕES

-- Senha de exemplo para usuários e tutores
SET @senha_exemplo = 'asd';

-- USUÁRIOS DA CLÍNICA
INSERT INTO
    tb_usuarios(nome, email, senha, perfil)
VALUES
    ('Ana', 'ana@example.com', @senha_exemplo, 'adm'),
    ('Bruno', 'bruno@example.com', @senha_exemplo, 'atendente'),
    ('Clara', 'clara@example.com', @senha_exemplo, 'atendente');


-- TUTORES
INSERT INTO
    tb_tutores(nome, cpf, telefone, email, senha)
VALUES
    ('Cristiano', '52998224725', '11955550101', 'cris@example.com', @senha_exemplo),
    ('Ronaldo', '11144477735', '11955550102', 'ronaldo@example.com', @senha_exemplo),
    ('Larissa', '12345678909', '11955550103', 'larissa@example.com', @senha_exemplo);


-- PETS
INSERT INTO
    tb_pets(nome, especie, raca, dt_nascimento, tutor)
VALUES
    ('Hulck', 'Cachorro', 'Poodle', '2021-08-25', 1),
    ('Nina', 'Gato', 'Siamês', '2022-03-10', 2),
    ('Duck', 'Cachorro', 'Labrador', '2020-06-15', 3);


-- AGENDAMENTOS
INSERT INTO
    tb_agendamentos(dt_agendamento, pet)
VALUES
    ('2026-12-12', 2),
    ('2026-12-10', 3),
    ('2026-12-11', 1);


-- BUSCAR INFORMAÇÕES

-- CONSULTAR TUTORES
SELECT * FROM tb_tutores;

-- CONSULTAR PETS
SELECT * FROM tb_pets;

-- CONSULTAR AGENDAMENTOS
SELECT * FROM tb_agendamentos;


-- JOINS - JUNTAR TABELAS

SELECT
    ag.id_agendamento,
    ag.dt_agendamento,
    tu.id_tutor,
    tu.nome AS nome_tutor,
    tu.cpf,
    tu.telefone,
    tu.email,
    pe.id_pet,
    pe.nome AS nome_pet,
    pe.especie,
    pe.raca,
    pe.dt_nascimento
FROM tb_agendamentos AS ag
JOIN
    tb_pets AS pe
ON
    ag.pet = pe.id_pet
JOIN
    tb_tutores AS tu
ON
    pe.tutor = tu.id_tutor
ORDER BY
    ag.dt_agendamento,
    ag.id_agendamento;