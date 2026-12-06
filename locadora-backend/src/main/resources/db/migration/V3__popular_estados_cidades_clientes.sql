-- Estados (27 UFs) e algumas cidades para uso no cadastro de clientes
INSERT INTO estado (nome, sigla) VALUES
('Acre', 'AC'),
('Alagoas', 'AL'),
('Amapá', 'AP'),
('Amazonas', 'AM'),
('Bahia', 'BA'),
('Ceará', 'CE'),
('Distrito Federal', 'DF'),
('Espírito Santo', 'ES'),
('Goiás', 'GO'),
('Maranhão', 'MA'),
('Mato Grosso', 'MT'),
('Mato Grosso do Sul', 'MS'),
('Minas Gerais', 'MG'),
('Pará', 'PA'),
('Paraíba', 'PB'),
('Paraná', 'PR'),
('Pernambuco', 'PE'),
('Piauí', 'PI'),
('Rio de Janeiro', 'RJ'),
('Rio Grande do Norte', 'RN'),
('Rio Grande do Sul', 'RS'),
('Rondônia', 'RO'),
('Roraima', 'RR'),
('Santa Catarina', 'SC'),
('São Paulo', 'SP'),
('Sergipe', 'SE'),
('Tocantins', 'TO');

INSERT INTO cidade (nome, estado_id)
SELECT 'Rio Branco', id FROM estado WHERE sigla = 'AC'
UNION ALL SELECT 'Maceió', id FROM estado WHERE sigla = 'AL'
UNION ALL SELECT 'Macapá', id FROM estado WHERE sigla = 'AP'
UNION ALL SELECT 'Manaus', id FROM estado WHERE sigla = 'AM'
UNION ALL SELECT 'Salvador', id FROM estado WHERE sigla = 'BA'
UNION ALL SELECT 'Feira de Santana', id FROM estado WHERE sigla = 'BA'
UNION ALL SELECT 'Fortaleza', id FROM estado WHERE sigla = 'CE'
UNION ALL SELECT 'Brasília', id FROM estado WHERE sigla = 'DF'
UNION ALL SELECT 'Vitória', id FROM estado WHERE sigla = 'ES'
UNION ALL SELECT 'Goiânia', id FROM estado WHERE sigla = 'GO'
UNION ALL SELECT 'São Luís', id FROM estado WHERE sigla = 'MA'
UNION ALL SELECT 'Cuiabá', id FROM estado WHERE sigla = 'MT'
UNION ALL SELECT 'Campo Grande', id FROM estado WHERE sigla = 'MS'
UNION ALL SELECT 'Belo Horizonte', id FROM estado WHERE sigla = 'MG'
UNION ALL SELECT 'Poços de Caldas', id FROM estado WHERE sigla = 'MG'
UNION ALL SELECT 'Pouso Alegre', id FROM estado WHERE sigla = 'MG'
UNION ALL SELECT 'Andradas', id FROM estado WHERE sigla = 'MG'
UNION ALL SELECT 'Belém', id FROM estado WHERE sigla = 'PA'
UNION ALL SELECT 'João Pessoa', id FROM estado WHERE sigla = 'PB'
UNION ALL SELECT 'Curitiba', id FROM estado WHERE sigla = 'PR'
UNION ALL SELECT 'Londrina', id FROM estado WHERE sigla = 'PR'
UNION ALL SELECT 'Recife', id FROM estado WHERE sigla = 'PE'
UNION ALL SELECT 'Teresina', id FROM estado WHERE sigla = 'PI'
UNION ALL SELECT 'Rio de Janeiro', id FROM estado WHERE sigla = 'RJ'
UNION ALL SELECT 'Niterói', id FROM estado WHERE sigla = 'RJ'
UNION ALL SELECT 'Natal', id FROM estado WHERE sigla = 'RN'
UNION ALL SELECT 'Porto Alegre', id FROM estado WHERE sigla = 'RS'
UNION ALL SELECT 'Porto Velho', id FROM estado WHERE sigla = 'RO'
UNION ALL SELECT 'Boa Vista', id FROM estado WHERE sigla = 'RR'
UNION ALL SELECT 'Florianópolis', id FROM estado WHERE sigla = 'SC'
UNION ALL SELECT 'São Paulo', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'São João da Boa Vista', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'Campinas', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'Ribeirão Preto', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'Mogi Guaçu', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'Aguaí', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'Vargem Grande do Sul', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'Espírito Santo do Pinhal', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'Casa Branca', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'São José do Rio Pardo', id FROM estado WHERE sigla = 'SP'
UNION ALL SELECT 'Aracaju', id FROM estado WHERE sigla = 'SE'
UNION ALL SELECT 'Palmas', id FROM estado WHERE sigla = 'TO';

-- Clientes de exemplo (CPFs válidos gerados para teste)
INSERT INTO cliente (nome, sobrenome, data_nascimento, cpf, email, logradouro, numero, bairro, cep, cidade_id)
SELECT 'Ana', 'Souza', '1995-03-12', '526.018.159-06', 'ana.souza@email.com', 'Rua Getúlio Vargas', '120', 'Centro', '13870-000', c.id
FROM cidade c JOIN estado e ON e.id = c.estado_id WHERE c.nome = 'São João da Boa Vista' AND e.sigla = 'SP'
UNION ALL
SELECT 'Bruno', 'Oliveira', '1988-07-25', '083.016.613-05', 'bruno.oliveira@email.com', 'Avenida Dona Gertrudes', '45', 'Jardim Santo André', '13870-210', c.id
FROM cidade c JOIN estado e ON e.id = c.estado_id WHERE c.nome = 'São João da Boa Vista' AND e.sigla = 'SP'
UNION ALL
SELECT 'Carla', 'Mendes', '2001-11-02', '186.091.390-34', 'carla.mendes@email.com', 'Rua Pernambuco', '800', 'Centro', '37701-021', c.id
FROM cidade c JOIN estado e ON e.id = c.estado_id WHERE c.nome = 'Poços de Caldas' AND e.sigla = 'MG'
UNION ALL
SELECT 'Diego', 'Ferreira', '1979-01-30', '996.030.824-30', 'diego.ferreira@email.com', 'Rua Barão de Jaguara', '1500', 'Centro', '13015-002', c.id
FROM cidade c JOIN estado e ON e.id = c.estado_id WHERE c.nome = 'Campinas' AND e.sigla = 'SP'
UNION ALL
SELECT 'Eduarda', 'Lima', '1999-05-18', '628.194.821-12', 'eduarda.lima@email.com', 'Avenida Paulista', '1000', 'Bela Vista', '01310-100', c.id
FROM cidade c JOIN estado e ON e.id = c.estado_id WHERE c.nome = 'São Paulo' AND e.sigla = 'SP'
UNION ALL
SELECT 'Felipe', 'Costa', '1992-09-09', '993.518.190-19', 'felipe.costa@email.com', 'Rua da Bahia', '300', 'Centro', '30160-011', c.id
FROM cidade c JOIN estado e ON e.id = c.estado_id WHERE c.nome = 'Belo Horizonte' AND e.sigla = 'MG';

