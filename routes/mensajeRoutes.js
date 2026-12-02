const express = require('express');
const router = express.Router();

const {
    obtenerMensajes,
    obtenerMensajePorId,
    crearMensaje,
    actualizarMensaje,
    eliminarMensaje
} = require('../controllers/mensajeController');

const validarDatos = require('../middlewares/validarDatos');
const mensajeSchema = require('../schemas/mensajeSchema');
const esquemaActualizacion = require('../schemas/esquemaActualizacion');
const validarId = require('../middlewares/validarId');

router.get('/', obtenerMensajes);

router.get('/:id', validarId, obtenerMensajePorId);

router.post('/', validarDatos(mensajeSchema), crearMensaje);

router.put('/:id', validarId, validarDatos(esquemaActualizacion(mensajeSchema)), actualizarMensaje);

router.delete('/:id', validarId, eliminarMensaje);

module.exports = router;