
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

// Rutas
const usuarioRoutes = require('./routes/usuarioRoutes');
const obraRoutes = require('./routes/obraRoutes');
const coleccionRoutes = require('./routes/coleccionRoutes');
const mensajeRoutes = require('./routes/mensajeRoutes');

// Manejador de errores
const errorHandler = require('./middlewares/errorHandler');

// Configuración de CORS
const origenesPermitidos = (process.env.FRONTEND_URL || '')
    .split(',')
    .map(origen => origen.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        // Permitir solicitudes sin origen, como las realizadas desde Postman
        if (!origin || origenesPermitidos.includes(origin)) {
            return callback(null, true);
        }

        // Bloquear otros orígenes
        return callback(null, false);
    }
}));

// Permitir recibir datos JSON
app.use(express.json());

// Rutas de la API
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/obras', obraRoutes);
app.use('/api/colecciones', coleccionRoutes);
app.use('/api/mensajes', mensajeRoutes);

// Ruta principal
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'API Portafolio Interactivo funcionando correctamente'
    });
});

// Manejar rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'La ruta solicitada no existe'
    });
});

// Middleware para manejar errores
app.use(errorHandler);

// Puerto del servidor
const PORT = process.env.PORT || 3000;

// Iniciar servidor
const iniciarServidor = async () => {
    if (process.env.MONGODB_URI) {
        await connectDB();
    } else {
        console.log('MongoDB pendiente de configuración');
    }

    app.listen(PORT, () => {
        console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
};

iniciarServidor();
