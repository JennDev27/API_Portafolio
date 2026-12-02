const esquemaActualizacion = (schema) => {
    return {
        ...schema,
        required: [],
        minProperties: 1
    };
};

module.exports = esquemaActualizacion;