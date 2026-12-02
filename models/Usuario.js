const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({

    nombre: {
        type: String,
        required: [true, 'Este campo es obligatorio'],
        trim: true,
        minlength: 2,
        maxlength: 80
    },

    email: {
        type: String,
        required: [true, 'Este campo es obligatorio'],
        unique: true,
        lowercase: true,
        trim: true,
        minlength: 5,
        maxlength: 254,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },

    rol: {
        type: String,
        enum: ['artista', 'administrador', 'visitante'],
        default: 'artista'
    },

    bio: {
        type: String,
        default: '',
        maxlength: 500
    }

}, {
    timestamps: true,
    collection: 'usuarios'
});

module.exports = mongoose.model('Usuario', usuarioSchema);