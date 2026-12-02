const express = require('express');
const router = express.Router();

const {
    obtenerColecciones,
    obtenerColeccionPorId,
    crearColeccion,
    actualizarColeccion,
    eliminarColeccion
} = require('../controllers/coleccionController');

const validarDatos = require('../middlewares/validarDatos');
const coleccionSchema = require('../schemas/coleccionSchema');
const esquemaActualizacion = require('../schemas/esquemaActualizacion');
const validarId = require('../middlewares/validarId');

router.get('/', obtenerColecciones);

router.get('/:id', validarId, obtenerColeccionPorId);

router.post('/', validarDatos(coleccionSchema), crearColeccion);

router.put('/:id', validarId, validarDatos(esquemaActualizacion(coleccionSchema)), actualizarColeccion);

router.delete('/:id', validarId, eliminarColeccion);

module.exports = router;