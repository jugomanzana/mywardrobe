const express = require('express');
const router = express.Router();
const PrendaController = require('../controllers/prendas.controller');
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

// All routes require authentication
router.use(authMiddleware);

// Routes
router.get('/', PrendaController.getAllPrendas);
router.post('/', upload.single('imagen'), PrendaController.createPrenda);
router.put('/:id', upload.single('imagen'), PrendaController.updatePrenda);
router.delete('/:id', PrendaController.deletePrenda);

module.exports = router;
