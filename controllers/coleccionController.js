
const Coleccion = require('../models/Coleccion');

// Obtener colecciones
const obtenerColecciones = async (req, res, next) => {
    try {
        const colecciones = await Coleccion.find();

        res.status(200).json({
            mensaje: 'Colecciones obtenidas correctamente',
            datos: colecciones
        });

    } catch (error) {
        next(error);
    }
};

// Obtener colección por ID
const obtenerColeccionPorId = async (req, res, next) => {
    try {
        const coleccion = await Coleccion.findById(req.params.id);

        if (!coleccion) {
            return res.status(404).json({
                mensaje: 'Colección no encontrada'
            });
        }

        res.status(200).json({
            mensaje: 'Colección obtenida correctamente',
            datos: coleccion
        });

    } catch (error) {
        next(error);
    }
};

// Crear colección
const crearColeccion = async (req, res, next) => {
    try {
        const nuevaColeccion = new Coleccion(req.body);
        const coleccionGuardada = await nuevaColeccion.save();

        res.status(201).json({
            mensaje: 'Colección creada correctamente',
            datos: coleccionGuardada
        });

    } catch (error) {
        next(error);
    }
};

// Actualizar colección
const actualizarColeccion = async (req, res, next) => {
    try {
        const coleccionActualizada = await Coleccion.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!coleccionActualizada) {
            return res.status(404).json({
                mensaje: 'Colección no encontrada'
            });
        }

        res.status(200).json({
            mensaje: 'Colección actualizada correctamente',
            datos: coleccionActualizada
        });

    } catch (error) {
        next(error);
    }
};

// Eliminar colección
const eliminarColeccion = async (req, res, next) => {
    try {
        const coleccionEliminada = await Coleccion.findByIdAndDelete(
            req.params.id
        );

        if (!coleccionEliminada) {
            return res.status(404).json({
                mensaje: 'Colección no encontrada'
            });
        }

        res.status(200).json({
            mensaje: 'Colección eliminada correctamente',
            datos: coleccionEliminada
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    obtenerColecciones,
    obtenerColeccionPorId,
    crearColeccion,
    actualizarColeccion,
    eliminarColeccion
};
