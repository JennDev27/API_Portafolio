
const Mensaje = require('../models/Mensaje');

// Obtener todos los mensajes
const obtenerMensajes = async (req, res, next) => {
    try {
        const mensajes = await Mensaje.find();

        res.status(200).json({
            mensaje: 'Mensajes obtenidos correctamente',
            datos: mensajes
        });

    } catch (error) {
        next(error);
    }
};

// Obtener mensaje por ID
const obtenerMensajePorId = async (req, res, next) => {
    try {
        const mensaje = await Mensaje.findById(req.params.id);

        if (!mensaje) {
            return res.status(404).json({
                mensaje: 'Mensaje no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Mensaje obtenido correctamente',
            datos: mensaje
        });

    } catch (error) {
        next(error);
    }
};

// Crear un mensaje
const crearMensaje = async (req, res, next) => {
    try {
        const nuevoMensaje = new Mensaje(req.body);
        const mensajeGuardado = await nuevoMensaje.save();

        res.status(201).json({
            mensaje: 'Mensaje creado correctamente',
            datos: mensajeGuardado
        });

    } catch (error) {
        next(error);
    }
};

// Actualizar mensaje
const actualizarMensaje = async (req, res, next) => {
    try {
        const mensajeActualizado = await Mensaje.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!mensajeActualizado) {
            return res.status(404).json({
                mensaje: 'Mensaje no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Mensaje actualizado correctamente',
            datos: mensajeActualizado
        });

    } catch (error) {
        next(error);
    }
};

// Eliminar mensaje
const eliminarMensaje = async (req, res, next) => {
    try {
        const mensajeEliminado = await Mensaje.findByIdAndDelete(
            req.params.id
        );

        if (!mensajeEliminado) {
            return res.status(404).json({
                mensaje: 'Mensaje no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Mensaje eliminado correctamente',
            datos: mensajeEliminado
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    obtenerMensajes,
    obtenerMensajePorId,
    crearMensaje,
    actualizarMensaje,
    eliminarMensaje
};