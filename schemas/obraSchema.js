
const obraSchema = {
    type: 'object',
    additionalProperties: false,

    required: [
        'titulo',
        'descripcion',
        'categoria',
        'id_autor'
    ],

    properties: {
        titulo: {
            type: 'string',
            minLength: 3,
            maxLength: 100
        },

        descripcion: {
            type: 'string',
            minLength: 5,
            maxLength: 1000
        },

        categoria: {
            type: 'string',
            enum: [
                'ilustracion',
                'modelado_3d',
                'animacion',
                'videojuego',
                'otro'
            ]
        },

        etiquetas: {
            type: 'array',
            items: {
                type: 'string',
                maxLength: 30
            }
        },

        multimedia: {
            type: 'array',
            items: {
                type: 'object',
                additionalProperties: false,
                required: ['tipo', 'metadatos'],
                properties: {
                    tipo: {
                        type: 'string',
                        enum: ['imagen', 'video', 'audio']
                    },
                    metadatos: {
                        type: 'object',
                        additionalProperties: false,
                        required: ['url'],
                        properties: {
                            url: {
                                type: 'string',
                                format: 'uri'
                            },
                            formato: {
                                type: 'string'
                            },
                            peso_kb: {
                                type: 'number',
                                minimum: 0
                            },
                            resolucion: {
                                type: 'string'
                            },
                            codec: {
                                type: 'string'
                            }
                        }
                    }
                }
            }
        },

        metricas: {
            type: 'object',
            additionalProperties: false,
            properties: {
                favoritos: { type: 'number', minimum: 0 },
                vistas: { type: 'number', minimum: 0 },
                descargas: { type: 'number', minimum: 0 },
                likes: { type: 'number', minimum: 0 }
            }
        },

        comentarios: {
            type: 'array',
            items: {
                type: 'object',
                required: ['usuario', 'comentario'],
                properties: {
                    usuario: { type: 'string' },
                    comentario: {
                        type: 'string',
                        minLength: 1,
                        maxLength: 500
                    },
                    fecha: { type: 'string' }
                }
            }
        },

        id_autor: {
            type: 'string',
            pattern: '^[a-fA-F0-9]{24}$'
        },

        id_coleccion: {
            type: ['string', 'null'],
            pattern: '^[a-fA-F0-9]{24}$'
        },

        fecha_publicacion: {
            type: 'string',
            format: 'date-time'
        }
    }
};

module.exports = obraSchema;