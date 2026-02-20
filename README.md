# MyWardrobe - Virtual Wardrobe Management System

Sistema de gestión de armario virtual desarrollado con arquitectura Full-Stack moderna.

## 🏗️ Arquitectura

### Backend (Node.js + Express)
- **Patrón MVC** con separación clara de capas
- **Autenticación JWT** con contraseñas cifradas (bcrypt)
- **API REST** con validación de datos
- **Base de datos MySQL** con relaciones definidas

### Frontend (React)
- **SPA** con React Router
- **Context API** para gestión de estado global
- **Axios** para consumo de API
- **Diseño minimalista** con paleta de tonos tierra/beige

### Base de Datos (MySQL)
- Schema: `ArmarioVirtual`
- Tablas: Usuarios, Categorías, Prendas, Outfits, OutfitItems, Historial_Uso

## 📦 Estructura del Proyecto

```
mywardrobe/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── prendas.controller.js
│   │   └── categorias.controller.js
│   ├── models/
│   │   ├── user.model.js
│   │   ├── prenda.model.js
│   │   └── categoria.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── prendas.routes.js
│   │   └── categorias.routes.js
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── prendas.service.js
│   │   └── categorias.service.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Auth.css
│   │   │   └── Dashboard.css
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── prendasService.js
│   │   │   └── categoriasService.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── database/
    ├── schema.sql
    └── seed.sql
```

## 🚀 Instalación y Configuración

### 1. Configurar Base de Datos

1. Inicia XAMPP y asegúrate de que MySQL esté corriendo
2. Abre phpMyAdmin (http://localhost/phpmyadmin)
3. Crea la base de datos:
   ```sql
   CREATE DATABASE ArmarioVirtual;
   ```
4. Ejecuta el archivo `database/schema.sql` para crear las tablas
5. Ejecuta el archivo `database/seed.sql` para insertar datos iniciales

### 2. Configurar Backend

```bash
# Navegar al directorio backend
cd backend

# Instalar dependencias
npm install

# Crear archivo .env (copiar desde .env.example)
copy .env.example .env

# Editar .env y configurar las credenciales de tu base de datos
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=
# DB_NAME=ArmarioVirtual
# JWT_SECRET=tu_clave_secreta_aqui

# Iniciar servidor de desarrollo
npm run dev
```

El servidor backend estará corriendo en: **http://localhost:5000**

### 3. Configurar Frontend

```bash
# Navegar al directorio frontend (en otra terminal)
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

El frontend estará corriendo en: **http://localhost:3000**

## 🔑 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión

### Prendas (requieren autenticación)
- `GET /api/prendas` - Obtener todas las prendas del usuario
- `POST /api/prendas` - Crear nueva prenda
- `PUT /api/prendas/:id` - Actualizar prenda
- `DELETE /api/prendas/:id` - Eliminar prenda

### Categorías (requieren autenticación)
- `GET /api/categorias` - Obtener todas las categorías
- `POST /api/categorias` - Crear nueva categoría

## 🎨 Características

- ✅ Autenticación segura con JWT
- ✅ Gestión completa de prendas (CRUD)
- ✅ Categorización de prendas
- ✅ Interfaz responsive y moderna
- ✅ Diseño minimalista con tonos tierra
- ✅ Protección de rutas privadas
- ✅ Validación de formularios
- ✅ Manejo de errores

## 🛠️ Tecnologías Utilizadas

**Backend:**
- Node.js
- Express.js
- MySQL2
- bcryptjs
- jsonwebtoken
- express-validator
- cors
- dotenv

**Frontend:**
- React 18
- React Router DOM
- Axios
- Context API

## 📝 Notas de Desarrollo

- El backend corre en el puerto **5000**
- El frontend corre en el puerto **3000**
- Las contraseñas se cifran con bcrypt antes de almacenarse
- Los tokens JWT expiran en 7 días por defecto
- CORS está habilitado para desarrollo local

## 🔐 Seguridad

- Contraseñas hasheadas con bcrypt
- Autenticación basada en JWT
- Rutas protegidas con middleware
- Validación de datos en backend
- Relaciones CASCADE en base de datos

## 📄 Licencia

ISC
