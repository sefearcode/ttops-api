CREATE DATABASE IF NOT EXISTS ttops_node_db;
USE ttops_node_db;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  password VARCHAR(255),
  edad INT,
  activo BOOLEAN DEFAULT TRUE,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50)
);

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(200),
  descripcion TEXT,
  precio DECIMAL(10,2),
  stock INT DEFAULT 0,
  imagen VARCHAR(255),
  categoria_id INT
);

CREATE TABLE pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
