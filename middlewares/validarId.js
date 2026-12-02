const mongoose = require('mongoose');

const validarId = (req, res, next) => {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({
            mensaje: 'El identificador proporcionado no tiene un formato válido'
        });
    }

    next();
};

module.exports = validarId;