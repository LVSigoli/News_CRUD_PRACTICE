CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


DROP TABLE IF EXISTS categorias CASCADE;
CREATE TABLE categorias (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);


DROP TABLE IF EXISTS noticias CASCADE;
CREATE TABLE noticias (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  content TEXT,
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT now(),
  deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL,
  category_id UUID NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categorias(id) ON DELETE CASCADE
);

INSERT INTO categorias (title)
VALUES  ('Tecnologia'),('Esportes');

INSERT INTO noticias (title, content, category_id)
VALUES
  (
    'Novo Smartphone Revolucionário',
    'A empresa X lançou hoje um smartphone com IA integrada.',
    (SELECT id FROM categorias WHERE title = 'Tecnologia')
  ),
  (
    'Final do Campeonato Estadual',
    'O time Y venceu o campeonato estadual em uma partida emocionante.',
    (SELECT id FROM categorias WHERE title = 'Esportes')
  );
