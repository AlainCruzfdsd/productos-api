// src/controllers/productosController.js

const Product = require('../models/productModel');

// LISTAR todos los productos (GET /api/productos)
exports.list = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: 'Error al listar productos' });
    }
};

// OBTENER un producto por ID (GET /api/productos/:id)
exports.get = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener producto' });
    }
};

// CREAR un nuevo producto (POST /api/productos)
exports.create = async (req, res) => {
    const { name, price } = req.body;
    
    if (!name) {
        return res.status(400).json({ error: 'El campo "name" es requerido' });
    }

    try {
        const newProduct = new Product({ name, price });
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct); // 201 Created
    } catch (err) {
        res.status(500).json({ error: 'Error al crear el producto' });
    }
};

// ACTUALIZAR un producto por ID (PUT /api/productos/:id)
exports.update = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true } // 'new: true' devuelve el documento actualizado
        );

        if (!updatedProduct) {
            return res.status(404).json({ error: 'Producto no encontrado para actualizar' });
        }

        res.json(updatedProduct);
    } catch (err) {
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
};

// ELIMINAR un producto por ID (DELETE /api/productos/:id)
exports.remove = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        
        if (!deletedProduct) {
            return res.status(404).json({ error: 'Producto no encontrado para eliminar' });
        }
        
        res.json({ message: 'Producto eliminado exitosamente' });
    } catch (err) {
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
};