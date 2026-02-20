-- MyWardrobe Database Schema
-- Database: ArmarioVirtual

-- 1. Usuarios (Control)
CREATE TABLE Usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Categorias (Entidad Secundaria)
CREATE TABLE Categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    descripcion TEXT
);

-- 3. Prendas (Entidad Principal)
CREATE TABLE Prendas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    color VARCHAR(30),
    imagen_url VARCHAR(255),
    usuario_id INT NOT NULL,
    categoria_id INT NOT NULL,
    CONSTRAINT fk_prenda_usuario FOREIGN KEY (usuario_id) REFERENCES Usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_prenda_categoria FOREIGN KEY (categoria_id) REFERENCES Categorias(id)
);

-- 4. Outfits (Conjuntos)
CREATE TABLE Outfits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    ocasion VARCHAR(50),
    usuario_id INT NOT NULL,
    CONSTRAINT fk_outfit_usuario FOREIGN KEY (usuario_id) REFERENCES Usuarios(id) ON DELETE CASCADE
);

-- 5. OutfitItems (La tabla de unión que genera dudas)
CREATE TABLE OutfitItems (
    outfit_id INT NOT NULL,
    prenda_id INT NOT NULL,
    PRIMARY KEY (outfit_id, prenda_id),
    CONSTRAINT fk_item_outfit FOREIGN KEY (outfit_id) REFERENCES Outfits(id) ON DELETE CASCADE,
    CONSTRAINT fk_item_prenda FOREIGN KEY (prenda_id) REFERENCES Prendas(id) ON DELETE CASCADE
);

-- 6. Historial de Uso
CREATE TABLE Historial_Uso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    prenda_id INT NULL,
    outfit_id INT NULL,
    fecha_uso DATE DEFAULT (CURRENT_DATE),
    CONSTRAINT fk_historial_usuario FOREIGN KEY (usuario_id) REFERENCES Usuarios(id) ON DELETE CASCADE,
    CONSTRAINT fk_historial_prenda FOREIGN KEY (prenda_id) REFERENCES Prendas(id),
    CONSTRAINT fk_historial_outfit FOREIGN KEY (outfit_id) REFERENCES Outfits(id)
);
