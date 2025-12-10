

const mongoose = require('mongoose');


const MONGO_URI = 'mongodb://localhost:27017/productos_api_local';

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Conexión a MongoDB Local exitosa.');
    } catch (err) {
        console.error('Error de conexión a MongoDB:', err.message);
        // Salir del proceso con error
        process.exit(1);
    }
};

module.exports = connectDB;