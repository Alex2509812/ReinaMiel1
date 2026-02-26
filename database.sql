CREATE TABLE productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    imagen_url TEXT,
    categoria VARCHAR(50)
);


INSERT INTO productos (nombre, descripcion, precio, imagen_url, categoria) VALUES
('Miel de Abeja Orgánica (500g)', 'Miel 100% pura extraída en frío de flores silvestres.', 120.00, 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=400', 'Comestibles'),
('Propóleo en Spray', 'Extracto natural para fortalecer el sistema inmunológico.', 85.50, 'https://images.unsplash.com/photo-1612833603922-3bb34017f7a3?q=80&w=400', 'Salud'),
('Jabón de Miel y Avena', 'Jabón artesanal exfoliante para pieles sensibles.', 45.00, 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?q=80&w=400', 'Cuidado Personal'),
('Crema Facial con Jalea Real', 'Crema nutritiva antiedad con concentrado de jalea real.', 210.00, 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=400', 'Cuidado Personal'),
('Velas de Cera de Abeja', 'Velas naturales hechas a mano con aroma a miel.', 65.00, 'https://images.unsplash.com/photo-1543157145-f78c636d023d?q=80&w=400', 'Hogar'),
('Miel con Nuez y Almendras', 'Mezcla energética de miel pura y frutos secos selectos.', 155.00, 'https://images.unsplash.com/photo-1621939514649-280e2ee97f60?q=80&w=400', 'Gourmet'),
('Caramelos de Miel y Eucalipto', 'Dulces artesanales ideales para refrescar la garganta.', 35.00, 'https://images.unsplash.com/photo-1582041235085-c9900ad8a0d2?q=80&w=400', 'Dulces'),
('Polen de Flores (250g)', 'Suplemento vitamínico natural recolectado por abejas.', 110.00, 'https://images.unsplash.com/photo-1605632733355-325f1903e1e6?q=80&w=400', 'Suplementos'),
('Champú de Miel y Biotina', 'Fortalece y da brillo al cabello de forma natural.', 95.00, 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=400', 'Cuidado Personal'),
('Labial de Cera y Miel', 'Protector labial hidratante para labios resecos.', 30.00, 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?q=80&w=400', 'Cuidado Personal'),
('Vinagre de Miel (Hidromiel)', 'Vinagre gourmet fermentado naturalmente.', 80.00, 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=400', 'Gourmet'),
('Hidromiel Clásica (750ml)', 'Bebida alcohólica fermentada a base de agua y miel.', 185.00, 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?q=80&w=400', 'Bebidas'),
('Mascarilla Capilar de Miel', 'Tratamiento profundo para hidratar cabellos dañados.', 135.00, 'https://images.unsplash.com/photo-1601049676093-d45e23030254?q=80&w=400', 'Cuidado Personal'),
('Miel de Flor de Azahar', 'Miel clara con un distintivo aroma a cítricos.', 140.00, 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?q=80&w=400', 'Comestibles'),
('Jarabe Antigripal Natural', 'Potente mezcla de miel, limón, jengibre y propóleo.', 98.00, 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?q=80&w=400', 'Salud'),
('Galletas de Miel Artesanales', 'Horneadas con miel pura y trozos de panal.', 55.00, 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=400', 'Dulces'),
('Exfoliante de Azúcar y Miel', 'Remueve células muertas dejando la piel suave.', 115.00, 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=400', 'Cuidado Personal'),
('Miel Cremosa Untable', 'Miel con textura suave ideal para pan o galletas.', 125.00, 'https://images.unsplash.com/photo-1519623286359-e9f3cbef015b?q=80&w=400', 'Comestibles'),
('Infusión Herbal con Miel', 'Pack de tés selectos para endulzar con miel.', 70.00, 'https://images.unsplash.com/photo-1544787210-2211d7c309c7?q=80&w=400', 'Bebidas'),
('Láminas de Cera Estampada', 'Hojas de cera pura para apicultura o manualidades.', 105.00, 'https://images.unsplash.com/photo-1473948472480-3847e9e99d00?q=80&w=400', 'Hogar');


CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    contraseña TEXT NOT NULL,
    rol VARCHAR(20) DEFAULT 'cliente' 
);


INSERT INTO usuarios (nombre, email, contraseña, rol) 
VALUES ('Admin', 'admin@miel.com', 'admin123', 'admin');