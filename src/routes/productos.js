// src/routes/productos.js

const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productosController');

// Definición de las rutas CRUD
router.get('/', ctrl.list);      // GET /api/productos
router.post('/', ctrl.create);    // POST /api/productos
router.get('/:id', ctrl.get);      // GET /api/productos/:id
router.put('/:id', ctrl.update);   // PUT /api/productos/:id
router.delete('/:id', ctrl.remove); // DELETE /api/productos/:id

module.exports = router;