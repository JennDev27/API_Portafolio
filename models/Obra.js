const mongoose = require('mongoose');

const obraSchema = new mongoose.Schema({

    titulo: {
    type: String,
    required: [true, 'Este campo es obligatorio'],
    trim: true,
    minlength: 3,
    maxlength: 100
    },

    descripcion: {
    type: String,
    required: [true, 'Este campo es obligatorio'],
    trim: true,
    minlength: 5,
    maxlength: 1000
    },

    categoria: {
        type: String,
        required: true,
        enum: ['ilustracion', 'modelado_3d', 'animacion', 'videojuego', 'otro']
    },

    etiquetas: [{
    type: String,
    trim: true,
    maxlength: 30
    }],

    multimedia: [{
        tipo: {
            type: String,
            enum: ['imagen', 'video', 'audio'],
            required: true
        },
        metadatos: {
            url: {
                type: String,
                required: true,
                validate: {
                    validator: (valor) => {
                        try {
                            new URL(valor);
                            return true;
                        } catch {
                            return false;
                        }
                    },
                    message: 'La URL no tiene un formato válido'
                }
            },
            formato: String,
            peso_kb: {
                type: Number,
                min: 0
            },
            resolucion: String,
            codec: String
        }
    }],

    metricas: {
        favoritos: { type: Number, default: 0, min: 0 },
        vistas: { type: Number, default: 0, min: 0 },
        descargas: { type: Number, default: 0, min: 0 },
        likes: { type: Number, default: 0, min: 0 }
    },

    comentarios: [{
        usuario: {
            type: String,
            required: true
        },
        comentario: {
            type: String,
            required: true,
            trim: true,
            minlength: 1,
            maxlength: 500
        },
        fecha: {
            type: Date,
            default: Date.now
        }
    }],

    id_autor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },

    id_coleccion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Coleccion',
        default: null
    },

    fecha_publicacion: {
        type: Date,
        default: Date.now
    }

}, {
    timestamps: true,
    collection: 'obras'
});

module.exports = mongoose.model('Obra', obraSchema);