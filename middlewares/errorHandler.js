
const errorHandler = (err, req, res, next) => {

    console.error('Error:', err);

    // Evitar enviar una respuesta si ya se enviaron los encabezados
    if (res.headersSent) {
        return next(err);
    }

    // Datos que no cumplen las validaciones de Mongoose
    if (err.name === 'ValidationError') {
        return res.status(400).json({
            mensaje: 'Los datos enviados no son válidos'
        });
    }

    // Identificador con formato incorrecto
    if (err.name === 'CastError') {
        return res.status(400).json({
            mensaje: 'El identificador o dato proporcionado no es válido'
        });
    }

    // Registro duplicado
    if (err.code === 11000) {
        return res.status(409).json({
            mensaje: 'Ya existe un registro con esos datos'
        });
    }

    // Error inesperado
    return res.status(500).json({
        mensaje: 'Ocurrió un error interno en el servidor'
    });
};

module.exports = errorHandler;
