const express = require('express');
const router = express.Router();
const CategoriaController = require('../controllers/categorias.controller');
const authMiddleware = require('../middleware/auth.middleware');

// All routes require authentication
router.use(authMiddleware);

// Routes
router.get('/', CategoriaController.getAllCategorias);
router.post('/', CategoriaController.createCategoria);

module.exports = router;
