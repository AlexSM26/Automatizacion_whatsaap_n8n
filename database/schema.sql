DROP DATABASE IF EXISTS tienda_automatizada;
CREATE DATABASE tienda_automatizada;
USE tienda_automatizada;

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  size VARCHAR(20),
  image_url VARCHAR(255),
  category_id INT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id)
    ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(100),
  interest_type ENUM('tenis', 'ropa', 'general') NOT NULL DEFAULT 'general',
  product_id INT,
  message TEXT,
  status VARCHAR(30) NOT NULL DEFAULT 'new',
  source VARCHAR(30) NOT NULL DEFAULT 'landing',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_leads_product FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE whatsapp_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lead_id INT,
  wa_message_id VARCHAR(120),
  direction ENUM('inbound', 'outbound') NOT NULL,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_messages_lead FOREIGN KEY (lead_id) REFERENCES leads(id)
    ON DELETE SET NULL ON UPDATE CASCADE
);

INSERT INTO categories (name) VALUES
('Tennis'),
('Ropa');

INSERT INTO products (name, description, price, stock, size, image_url, category_id, featured) VALUES
('Urban Runner X', 'Tennis urbanos para uso diario con diseño moderno y excelente comodidad.', 54990, 12, '40-44', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', 1, TRUE),
('Street Motion Pro', 'Tennis deportivos con acabado premium, ideales para outfits casuales.', 68990, 4, '39-43', 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80', 1, TRUE),
('Classic White Essential', 'Modelo versátil en color blanco, fácil de combinar con cualquier look.', 47990, 9, '38-44', 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80', 1, TRUE),
('Oversized Urban Hoodie', 'Sudadera estilo streetwear, suave y cómoda para uso diario.', 32990, 15, 'S-XL', 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80', 2, TRUE),
('Tech Fit Jogger', 'Pantalón jogger con corte moderno y tela ligera.', 28990, 6, 'S-L', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', 2, FALSE),
('Minimal Tee Black', 'Camiseta negra minimalista para outfits casuales o deportivos.', 14990, 20, 'S-XL', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80', 2, TRUE);

INSERT INTO products (name, description, price, stock, size, image_url, category_id, featured) VALUES
('Urban Runner X', 'Tennis urbanos para uso diario con diseño moderno y excelente comodidad.', 54990, 12, '40-44', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', 1, TRUE),

