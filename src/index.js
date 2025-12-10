

const express = require('express');
const cors = require('cors'); // Agregado CORS
const connectDB = require('./config/db');
const productosRouter = require('./routes/productos');

// 1. Conectar a la base de datos
connectDB();

const app = express();
const PORT = 3000;

// 2. Middlewares
app.use(cors()); 
app.use(express.json()); 

// 3. Rutas
app.use('/api/productos', productosRouter);

// 4. Iniciar el servidor
app.listen(PORT, () => console.log(`API en ejecución: http://localhost:${PORT}/api/productos`));