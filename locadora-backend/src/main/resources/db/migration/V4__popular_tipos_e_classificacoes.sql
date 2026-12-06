-- Tipos de mídia, classificações etárias e classificações internas
INSERT INTO tipo (descricao) VALUES
('DVD'),
('Blu-ray'),
('VHS'),
('CD'),
('Blu-ray 4K');

INSERT INTO classificacao_etaria (descricao) VALUES
('Livre'),
('10 anos'),
('12 anos'),
('14 anos'),
('16 anos'),
('18 anos');

INSERT INTO classificacao_interna (descricao, valor_aluguel) VALUES
('Lançamento', 12.90),
('Catálogo recente', 9.90),
('Catálogo', 6.90),
('Clássico', 5.90),
('Promoção', 3.90);
