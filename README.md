# MyWardrobe - Virtual Wardrobe Management System

MyWardrobe es una aplicación web diseñada para simplificar la organización y gestión de tu ropa de forma digital. La aplicación permite a los usuarios catalogar sus prendas, crear conjuntos (outfits) y llevar un registro del uso de su ropa, promoviendo un consumo más consciente y eficiente de la moda.

## 🌟 Idea y Temática
La temática principal es el **Minimalismo y la Organización Personal**. La aplicación busca ser un asistente digital que elimine el "qué me pongo hoy" al ofrecer una vista clara y organizada del inventario textil del usuario. El diseño utiliza una paleta de tonos tierra y beige para transmitir una sensación de calma, orden y sofisticación.

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js & Express**: Servidor robusto y escalable.
- **MySQL**: Base de datos relacional para gestionar usuarios y prendas.
- **JWT (JSON Web Tokens)**: Autenticación segura y persistente.
- **Bcryptjs**: Cifrado de contraseñas de alta seguridad.
- **Express-validator**: Validación rigurosa de datos de entrada.

### Frontend
- **React 18**: Biblioteca líder para interfaces de usuario dinámicas.
- **React Router DOM**: Navegación fluida entre páginas (SPA).
- **Context API**: Gestión eficiente del estado global (autenticación).
- **Axios**: Comunicación fluida con la API REST.
- **Vanilla CSS**: Diseño personalizado y optimizado.

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js instalado.
- XAMPP o un servidor MySQL local.

### 1. Configurar la Base de Datos
1. Inicia **Apache** y **MySQL** en el panel de control de XAMPP.
2. Accede a [phpMyAdmin](http://localhost/phpmyadmin).
3. Crea una base de datos llamada `ArmarioVirtual`.
4. Importa el archivo `backend/database/schema.sql` para crear las tablas.

### 2. Configurar el Backend
```bash
cd backend
npm install
# Copia el archivo .env.example a .env y configura tus credenciales
# DB_HOST=localhost, DB_USER=root, DB_PASSWORD=, DB_NAME=ArmarioVirtual
npm run dev
```
*El servidor backend correrá en http://localhost:5000*

### 3. Configurar el Frontend
```bash
cd frontend
npm install
npm start
```
*La aplicación estará disponible en http://localhost:3000*

## 📁 Estructura del Proyecto
```text
mywardrobe/
├── backend/                # Lógica del servidor
│   ├── config/             # Configuración de BD
│   ├── controllers/        # Controladores (capa lógica)
│   ├── database/           # Scripts SQL y Seeder
│   ├── middleware/         # Auth y validaciones
│   ├── models/             # Modelos de datos (MySQL)
│   ├── routes/             # Definición de endpoints
│   ├── services/           # Lógica de negocio
│   └── server.js           # Punto de entrada
├── frontend/               # Interfaz de usuario
│   ├── public/             # Archivos estáticos
│   └── src/                # Código fuente React
│       ├── components/     # Componentes reutilizables
│       ├── context/        # Estado global
│       ├── pages/          # Vistas principales
│       └── services/       # Cliente API
└── README.md               # Documentación
```

## 🔑 Usuarios de Prueba
Para facilitar la evaluación de la aplicación, se ha incluido un usuario de prueba preconfigurado:

- **Email**: `user@example.com`
- **Contraseña**: `password123`

*Nota: Si la tabla de usuarios está vacía al iniciar el backend, este usuario se creará automáticamente.*

## 🔐 Seguridad y Características
- ✅ Autenticación completa con registro e inicio de sesión.
- ✅ Gestión CRUD de prendas con imágenes y categorías.
- ✅ Rutas protegidas que requieren inicio de sesión.
- ✅ Diseño responsive adaptable a móviles y escritorio.
- ✅ Validación y manejo de errores amigable para el usuario.
