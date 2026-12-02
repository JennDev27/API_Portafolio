const express = require('express');
const router = express.Router();

const {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
} = require('../controllers/usuarioController');

const validarDatos = require('../middlewares/validarDatos');
const usuarioSchema = require('../schemas/usuarioSchema');
const esquemaActualizacion = require('../schemas/esquemaActualizacion');
const validarId = require('../middlewares/validarId');

router.get('/', obtenerUsuarios);

router.get('/:id', validarId, obtenerUsuarioPorId);

router.post('/', validarDatos(usuarioSchema), crearUsuario);

router.put('/:id', validarId, validarDatos(esquemaActualizacion(usuarioSchema)), actualizarUsuario);

router.delete('/:id', validarId, eliminarUsuario);

module.exports = router;