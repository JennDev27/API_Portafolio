const usuarioSchema = {
    type: 'object',
    additionalProperties: false,

    required: [
        'nombre',
        'email'
    ],

    properties: {
        nombre: {
            type: 'string',
            minLength: 2,
            maxLength: 80
        },

        email: {
            type: 'string',
            minLength: 5,
            maxLength: 254,
            pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$'
        },

        rol: {
            type: 'string',
            enum: ['artista', 'administrador', 'visitante']
        },

        bio: {
            type: 'string',
            maxLength: 500
        }
    }
};

module.exports = usuarioSchema;