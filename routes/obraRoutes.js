const express = require('express');
const router = express.Router();

const {
    obtenerObras,
    obtenerObraPorId,
    crearObra,
    actualizarObra,
    eliminarObra
} = require('../controllers/obraController');

const validarDatos = require('../middlewares/validarDatos');
const obraSchema = require('../schemas/obraSchema');
const esquemaActualizacion = require('../schemas/esquemaActualizacion');
const validarId = require('../middlewares/validarId');

router.get('/', obtenerObras);

router.get('/:id', validarId, obtenerObraPorId);

router.post('/', validarDatos(obraSchema), crearObra);

router.put('/:id', validarId, validarDatos(esquemaActualizacion(obraSchema)), actualizarObra);

router.delete('/:id', validarId, eliminarObra);

module.exports = router;