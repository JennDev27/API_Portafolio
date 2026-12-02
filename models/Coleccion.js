const mongoose = require('mongoose');

const coleccionSchema = new mongoose.Schema({

    nombre: {
        type: String,
        required: [true, 'Este campo es obligatorio'],
        trim: true,
        minlength: 2,
        maxlength: 100
    },

    descripcion: {
        type: String,
        trim: true,
        default: '',
        maxlength: 500
    },

    id_creador: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },

    obras_ids: {
        type: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Obra'
        }],
        validate: {
            validator: (ids) => {
                const idsUnicos = new Set(ids.map(id => id.toString()));
                return idsUnicos.size === ids.length;
            },
            message: 'No se permiten identificadores de obras duplicados'
        }
    },

    fecha_creacion: {
        type: Date,
        default: Date.now
    }

}, {
    timestamps: true,
    collection: 'colecciones'
});

module.exports = mongoose.model('Coleccion', coleccionSchema);