-- Dados de exemplo do módulo midia (midia e exemplar).
--
-- DEPENDE de: V2 (atores e gêneros) e V4 (tipos e classificações).
-- As referências são buscadas pelo nome/descrição, e não pelo id. Se algum
-- registro não existir, a subconsulta retorna NULL e a migration FALHA
-- (as colunas são NOT NULL), em vez de gravar dados errados.
--
-- Todos os exemplares começam disponíveis. A migration de locações (Ana)
-- usa os 5 primeiros exemplares e marca como indisponíveis os que estiverem
-- em locações ativas.

-- Mídias (pares de atores reais entre os cadastrados na V2)
INSERT INTO midia (titulo, ano_lancamento, codigo_barras, duracao_em_minutos,
                   ator_principal, ator_coadjuvante, genero_id,
                   classificacao_etaria_id, tipo_id, classificacao_interna_id) VALUES
('Prenda-me Se For Capaz', 2002, '7891000000011', 141,
 (SELECT id FROM ator WHERE nome = 'Leonardo' AND sobrenome = 'DiCaprio'),
 (SELECT id FROM ator WHERE nome = 'Tom' AND sobrenome = 'Hanks'),
 (SELECT id FROM genero WHERE descricao = 'Drama'),
 (SELECT id FROM classificacao_etaria WHERE descricao = '12 anos'),
 (SELECT id FROM tipo WHERE descricao = 'Blu-ray'),
 (SELECT id FROM classificacao_interna WHERE descricao = 'Catálogo')),

('The Post: A Guerra Secreta', 2017, '7891000000028', 116,
 (SELECT id FROM ator WHERE nome = 'Meryl' AND sobrenome = 'Streep'),
 (SELECT id FROM ator WHERE nome = 'Tom' AND sobrenome = 'Hanks'),
 (SELECT id FROM genero WHERE descricao = 'Drama'),
 (SELECT id FROM classificacao_etaria WHERE descricao = '12 anos'),
 (SELECT id FROM tipo WHERE descricao = 'DVD'),
 (SELECT id FROM classificacao_interna WHERE descricao = 'Catálogo recente')),

('Lucy', 2014, '7891000000035', 89,
 (SELECT id FROM ator WHERE nome = 'Scarlett' AND sobrenome = 'Johansson'),
 (SELECT id FROM ator WHERE nome = 'Morgan' AND sobrenome = 'Freeman'),
 (SELECT id FROM genero WHERE descricao = 'Ficção científica'),
 (SELECT id FROM classificacao_etaria WHERE descricao = '14 anos'),
 (SELECT id FROM tipo WHERE descricao = 'Blu-ray 4K'),
 (SELECT id FROM classificacao_interna WHERE descricao = 'Catálogo recente')),

('As Filhas de Marvin', 1996, '7891000000042', 98,
 (SELECT id FROM ator WHERE nome = 'Meryl' AND sobrenome = 'Streep'),
 (SELECT id FROM ator WHERE nome = 'Leonardo' AND sobrenome = 'DiCaprio'),
 (SELECT id FROM genero WHERE descricao = 'Drama'),
 (SELECT id FROM classificacao_etaria WHERE descricao = '12 anos'),
 (SELECT id FROM tipo WHERE descricao = 'VHS'),
 (SELECT id FROM classificacao_interna WHERE descricao = 'Clássico')),

('Não Olhe para Cima', 2021, '7891000000059', 138,
 (SELECT id FROM ator WHERE nome = 'Leonardo' AND sobrenome = 'DiCaprio'),
 (SELECT id FROM ator WHERE nome = 'Meryl' AND sobrenome = 'Streep'),
 (SELECT id FROM genero WHERE descricao = 'Comédia'),
 (SELECT id FROM classificacao_etaria WHERE descricao = '14 anos'),
 (SELECT id FROM tipo WHERE descricao = 'Blu-ray'),
 (SELECT id FROM classificacao_interna WHERE descricao = 'Lançamento'));


-- Exemplares (12 no total, todos disponíveis)
INSERT INTO exemplar (disponivel, midia_id) VALUES
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000011')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000011')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000011')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000028')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000028')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000035')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000035')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000035')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000042')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000059')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000059')),
(1, (SELECT id FROM midia WHERE codigo_barras = '7891000000059'));
