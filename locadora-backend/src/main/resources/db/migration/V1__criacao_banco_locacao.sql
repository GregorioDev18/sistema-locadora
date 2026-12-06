-- Tabela: estado
CREATE TABLE estado (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(30) NOT NULL,
    sigla VARCHAR(2) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE INDEX sigla_UNIQUE (sigla ASC)
) ENGINE = InnoDB;


-- Tabela: cidade
CREATE TABLE cidade (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(30) NOT NULL,
    estado_id INT NOT NULL,
    PRIMARY KEY (id),
    INDEX fk_cidade_estado_idx (estado_id ASC),
    CONSTRAINT fk_cidade_estado
        FOREIGN KEY (estado_id)
        REFERENCES estado (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE = InnoDB;


-- Tabela: cliente
CREATE TABLE cliente (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(45) NOT NULL,
    sobrenome VARCHAR(45) NOT NULL,
    data_nascimento DATE NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    email VARCHAR(60) NOT NULL,
    logradouro VARCHAR(50) NOT NULL,
    numero VARCHAR(6) NOT NULL,
    bairro VARCHAR(30) NOT NULL,
    cep VARCHAR(9) NOT NULL,
    cidade_id INT NOT NULL,
    PRIMARY KEY (id),
    UNIQUE INDEX cpf_UNIQUE (cpf ASC),
    INDEX fk_cliente_cidade_idx (cidade_id ASC),
    CONSTRAINT fk_cliente_cidade
        FOREIGN KEY (cidade_id)
        REFERENCES cidade (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE = InnoDB;


-- Tabela: ator
CREATE TABLE ator (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(45) NOT NULL,
    sobrenome VARCHAR(45) NOT NULL,
    data_estreia DATE NOT NULL,
    PRIMARY KEY (id)
) ENGINE = InnoDB;


-- Tabela: genero
CREATE TABLE genero (
    id INT NOT NULL AUTO_INCREMENT,
    descricao VARCHAR(45) NOT NULL,
    PRIMARY KEY (id)
) ENGINE = InnoDB;


-- Tabela: classificacao_etaria
CREATE TABLE classificacao_etaria (
    id INT NOT NULL AUTO_INCREMENT,
    descricao VARCHAR(45) NOT NULL,
    PRIMARY KEY (id)
) ENGINE = InnoDB;


-- Tabela: tipo
CREATE TABLE tipo (
    id INT NOT NULL AUTO_INCREMENT,
    descricao VARCHAR(45) NOT NULL,
    PRIMARY KEY (id)
) ENGINE = InnoDB;


-- Tabela: classificacao_interna
CREATE TABLE classificacao_interna (
    id INT NOT NULL AUTO_INCREMENT,
    descricao VARCHAR(45) NOT NULL,
    valor_aluguel DECIMAL(15,2) NOT NULL,
    PRIMARY KEY (id)
) ENGINE = InnoDB;


-- Tabela: midia
CREATE TABLE midia (
    id INT NOT NULL AUTO_INCREMENT,
    titulo VARCHAR(100) NOT NULL,
    ano_lancamento INT NOT NULL,
    codigo_barras VARCHAR(13) NOT NULL,
    duracao_em_minutos INT NOT NULL,
    ator_principal INT NOT NULL,
    ator_coadjuvante INT NOT NULL,
    genero_id INT NOT NULL,
    classificacao_etaria_id INT NOT NULL,
    tipo_id INT NOT NULL,
    classificacao_interna_id INT NOT NULL,
    PRIMARY KEY (id),
    UNIQUE INDEX codigoBarras_UNIQUE (codigo_barras ASC),
    INDEX fk_midia_ator_principal_idx (ator_principal ASC),
    INDEX fk_midia_ator_coadjuvante_idx (ator_coadjuvante ASC),
    INDEX fk_midia_genero_idx (genero_id ASC),
    INDEX fk_midia_classificacao_etaria_idx (classificacao_etaria_id ASC),
    INDEX fk_midia_tipo_idx (tipo_id ASC),
    INDEX fk_midia_classificacao_interna1_idx (classificacao_interna_id ASC),
    CONSTRAINT fk_midia_ator_principal
        FOREIGN KEY (ator_principal)
        REFERENCES ator (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT fk_midia_ator_coadjuvante
        FOREIGN KEY (ator_coadjuvante)
        REFERENCES ator (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT fk_midia_genero
        FOREIGN KEY (genero_id)
        REFERENCES genero (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT fk_midia_classificacao_etaria
        FOREIGN KEY (classificacao_etaria_id)
        REFERENCES classificacao_etaria (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT fk_midia_tipo
        FOREIGN KEY (tipo_id)
        REFERENCES tipo (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT fk_midia_classificacao_interna
        FOREIGN KEY (classificacao_interna_id)
        REFERENCES classificacao_interna (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE = InnoDB;


-- Tabela: locacao
CREATE TABLE locacao (
    id INT NOT NULL AUTO_INCREMENT,
    data_inicio DATE NOT NULL,
    data_fim DATE NOT NULL,
    cancelada TINYINT(1) NOT NULL,
    cliente_id INT NOT NULL,
    PRIMARY KEY (id),
    INDEX fk_venda_cliente_idx (cliente_id ASC),
    CONSTRAINT fk_venda_cliente
        FOREIGN KEY (cliente_id)
        REFERENCES cliente (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE = InnoDB;


-- Tabela: exemplar
CREATE TABLE exemplar (
    codigo_interno INT NOT NULL AUTO_INCREMENT,
    disponivel TINYINT(1) NOT NULL,
    midia_id INT NOT NULL,
    PRIMARY KEY (codigo_interno),
    INDEX fk_exemplar_midia_idx (midia_id ASC),
    CONSTRAINT fk_exemplar_midia
        FOREIGN KEY (midia_id)
        REFERENCES midia (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE = InnoDB;


-- Tabela: item_locacao
CREATE TABLE item_locacao (
    locacao_id INT NOT NULL,
    exemplar_codigo_interno INT NOT NULL,
    valor DECIMAL(15,2) NOT NULL,
    PRIMARY KEY (locacao_id, exemplar_codigo_interno),
    INDEX fk_item_locacao_exemplar_idx (exemplar_codigo_interno ASC),
    INDEX fk_item_locacao_locacao_idx (locacao_id ASC),
    CONSTRAINT fk_item_locacao_locacao
        FOREIGN KEY (locacao_id)
        REFERENCES locacao (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT fk_item_locacao_exemplar
        FOREIGN KEY (exemplar_codigo_interno)
        REFERENCES exemplar (codigo_interno)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE = InnoDB;
