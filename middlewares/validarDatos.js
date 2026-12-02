
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ajv = new Ajv({
    allErrors: true,
    strict: false
});

addFormats(ajv);

const validarDatos = (schema) => {
    const validar = ajv.compile(schema);

    return (req, res, next) => {
        const esValido = validar(req.body);

        if (!esValido) {
            const errores = validar.errors.map(error => ({
                campo: error.instancePath || '/',
                motivo: error.message
            }));

            return res.status(400).json({
                mensaje: 'Los datos enviados no cumplen con el esquema de validación',
                errores
            });
        }

        next();
    };
};

module.exports = validarDatos;