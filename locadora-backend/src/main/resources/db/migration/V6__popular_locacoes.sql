-- Dados de exemplo do módulo locacao (locacao e item_locacao).
--
-- DEPENDE das migrations de classificação e de mídia/exemplares: precisa de
-- pelo menos 5 exemplares cadastrados. Por isso esta migration deve ter o
-- MAIOR número de versão entre as de dados.
--
-- Os exemplares são pegos pela ordem do código interno (1º, 2º, ... 5º),
-- então funciona com qualquer mídia que a Leticia cadastrar. Se faltar
-- exemplar ou cliente, a migration FALHA (em vez de gravar dados pela metade).
--
-- As datas são relativas ao dia em que a migration roda, para ter locações
-- em várias situações: devolvida, cancelada, em andamento e agendada.
-- (O banco não tem coluna de devolução: a locação aparece como "Devolvida"
-- quando os exemplares dela já voltaram a ficar disponíveis.)

-- Exemplares usados
SET @ex1 = (SELECT codigo_interno FROM exemplar ORDER BY codigo_interno LIMIT 1 OFFSET 0);
SET @ex2 = (SELECT codigo_interno FROM exemplar ORDER BY codigo_interno LIMIT 1 OFFSET 1);
SET @ex3 = (SELECT codigo_interno FROM exemplar ORDER BY codigo_interno LIMIT 1 OFFSET 2);
SET @ex4 = (SELECT codigo_interno FROM exemplar ORDER BY codigo_interno LIMIT 1 OFFSET 3);
SET @ex5 = (SELECT codigo_interno FROM exemplar ORDER BY codigo_interno LIMIT 1 OFFSET 4);

-- Valor do aluguel de cada exemplar (classificação interna da mídia, cobrado por locação)
SET @valor1 = (SELECT ci.valor_aluguel FROM exemplar e JOIN midia m ON m.id = e.midia_id
               JOIN classificacao_interna ci ON ci.id = m.classificacao_interna_id WHERE e.codigo_interno = @ex1);
SET @valor2 = (SELECT ci.valor_aluguel FROM exemplar e JOIN midia m ON m.id = e.midia_id
               JOIN classificacao_interna ci ON ci.id = m.classificacao_interna_id WHERE e.codigo_interno = @ex2);
SET @valor3 = (SELECT ci.valor_aluguel FROM exemplar e JOIN midia m ON m.id = e.midia_id
               JOIN classificacao_interna ci ON ci.id = m.classificacao_interna_id WHERE e.codigo_interno = @ex3);
SET @valor4 = (SELECT ci.valor_aluguel FROM exemplar e JOIN midia m ON m.id = e.midia_id
               JOIN classificacao_interna ci ON ci.id = m.classificacao_interna_id WHERE e.codigo_interno = @ex4);
SET @valor5 = (SELECT ci.valor_aluguel FROM exemplar e JOIN midia m ON m.id = e.midia_id
               JOIN classificacao_interna ci ON ci.id = m.classificacao_interna_id WHERE e.codigo_interno = @ex5);


-- 1) Ana Souza — DEVOLVIDA (há 20 dias), 2 itens
INSERT INTO locacao (data_inicio, data_fim, cancelada, cliente_id) VALUES
(DATE_SUB(CURDATE(), INTERVAL 20 DAY), DATE_SUB(CURDATE(), INTERVAL 17 DAY), 0,
 (SELECT id FROM cliente WHERE cpf = '526.018.159-06'));
SET @loc = LAST_INSERT_ID();
INSERT INTO item_locacao (locacao_id, exemplar_codigo_interno, valor) VALUES
(@loc, @ex1, @valor1),
(@loc, @ex2, @valor2);

-- 2) Bruno Oliveira — CANCELADA, 1 item
INSERT INTO locacao (data_inicio, data_fim, cancelada, cliente_id) VALUES
(DATE_SUB(CURDATE(), INTERVAL 5 DAY), DATE_SUB(CURDATE(), INTERVAL 2 DAY), 1,
 (SELECT id FROM cliente WHERE cpf = '083.016.613-05'));
SET @loc = LAST_INSERT_ID();
INSERT INTO item_locacao (locacao_id, exemplar_codigo_interno, valor) VALUES
(@loc, @ex3, @valor3);

-- 3) Carla Mendes — EM ANDAMENTO (começou ontem), 2 itens
INSERT INTO locacao (data_inicio, data_fim, cancelada, cliente_id) VALUES
(DATE_SUB(CURDATE(), INTERVAL 1 DAY), DATE_ADD(CURDATE(), INTERVAL 2 DAY), 0,
 (SELECT id FROM cliente WHERE cpf = '186.091.390-34'));
SET @loc = LAST_INSERT_ID();
INSERT INTO item_locacao (locacao_id, exemplar_codigo_interno, valor) VALUES
(@loc, @ex4, @valor4),
(@loc, @ex5, @valor5);

-- 4) Diego Ferreira — AGENDADA (começa daqui a 3 dias), 1 item
INSERT INTO locacao (data_inicio, data_fim, cancelada, cliente_id) VALUES
(DATE_ADD(CURDATE(), INTERVAL 3 DAY), DATE_ADD(CURDATE(), INTERVAL 6 DAY), 0,
 (SELECT id FROM cliente WHERE cpf = '996.030.824-30'));
SET @loc = LAST_INSERT_ID();
INSERT INTO item_locacao (locacao_id, exemplar_codigo_interno, valor) VALUES
(@loc, @ex1, @valor1);

-- 5) Eduarda Lima — DEVOLVIDA (há 10 dias), 1 item
INSERT INTO locacao (data_inicio, data_fim, cancelada, cliente_id) VALUES
(DATE_SUB(CURDATE(), INTERVAL 10 DAY), DATE_SUB(CURDATE(), INTERVAL 8 DAY), 0,
 (SELECT id FROM cliente WHERE cpf = '628.194.821-12'));
SET @loc = LAST_INSERT_ID();
INSERT INTO item_locacao (locacao_id, exemplar_codigo_interno, valor) VALUES
(@loc, @ex2, @valor2);


-- Exemplares das locações ativas (em andamento ou agendadas) ficam indisponíveis.
UPDATE exemplar
SET disponivel = 0
WHERE codigo_interno IN (
    SELECT i.exemplar_codigo_interno
    FROM item_locacao i
    JOIN locacao l ON l.id = i.locacao_id
    WHERE l.cancelada = 0
      AND l.data_fim >= CURDATE()
);
