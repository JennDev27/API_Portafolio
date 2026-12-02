const coleccionSchema = {
    type: 'object',
    additionalProperties: false,

    required: [
        'nombre',
        'id_creador'
    ],

    properties: {
        nombre: {
            type: 'string',
            minLength: 2,
            maxLength: 100
        },

        descripcion: {
            type: 'string',
            maxLength: 500
        },

        id_creador: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$'
        },

        obras_ids: {
            type: 'array',
            uniqueItems: true,
            items: {
                type: 'string',
                pattern: '^[a-fA-F0-9]{24}$'
            }
        },

        fecha_creacion: {
            type: 'string'
        }
    }
};

module.exports = coleccionSchema;