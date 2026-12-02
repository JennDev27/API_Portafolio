
const Usuario = require('../models/Usuario');

// Obtener los usuarios
const obtenerUsuarios = async (req, res, next) => {
    try {
        const usuarios = await Usuario.find();

        res.status(200).json({
            mensaje: 'Usuarios obtenidos correctamente',
            datos: usuarios
        });

    } catch (error) {
        next(error);
    }
};

// Obtener usuario por ID
const obtenerUsuarioPorId = async (req, res, next) => {
    try {
        const usuario = await Usuario.findById(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Usuario obtenido correctamente',
            datos: usuario
        });

    } catch (error) {
        next(error);
    }
};

// Crear usuario
const crearUsuario = async (req, res, next) => {
    try {
        const nuevoUsuario = new Usuario(req.body);
        const usuarioGuardado = await nuevoUsuario.save();

        res.status(201).json({
            mensaje: 'Usuario creado correctamente',
            datos: usuarioGuardado
        });

    } catch (error) {
        next(error);
    }
};

// Actualizar usuario
const actualizarUsuario = async (req, res, next) => {
    try {
        const usuarioActualizado = await Usuario.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!usuarioActualizado) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Usuario actualizado correctamente',
            datos: usuarioActualizado
        });

    } catch (error) {
        next(error);
    }
};

// Eliminar usuario
const eliminarUsuario = async (req, res, next) => {
    try {
        const usuarioEliminado = await Usuario.findByIdAndDelete(
            req.params.id
        );

        if (!usuarioEliminado) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Usuario eliminado correctamente',
            datos: usuarioEliminado
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    obtenerUsuarios,
    obtenerUsuarioPorId,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
};
