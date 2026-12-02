const mensajeSchema = {
    type: 'object',
    additionalProperties: false,

    required: [
        'id_remitente',
        'id_destinatario',
        'contenido'
    ],

    properties: {
        id_remitente: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$'
        },

        id_destinatario: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$'
        },

        asunto: {
            type: 'string',
            maxLength: 150
        },

        contenido: {
            type: 'string',
            minLength: 1,
            maxLength: 2000
        },

        leido: {
            type: 'boolean'
        },

        fecha_envio: {
            type: 'string'
        }
    }
};

module.exports = mensajeSchema;