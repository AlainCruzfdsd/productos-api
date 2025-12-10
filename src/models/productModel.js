// src/models/productModel.js

const mongoose = require('mongoose');

// Definición del esquema del producto
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: Number,
        default: 0,
        min: 0,
    },
    // Opcional: marca de tiempo de creación/actualización
}, { timestamps: true });

// Creación del modelo a partir del esquema
const Product = mongoose.model('Product', productSchema);

module.exports = Product;