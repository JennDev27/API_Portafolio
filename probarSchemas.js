
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ajv = new Ajv({
    allErrors: true,
    strict: false
});

addFormats(ajv);

// Importar los esquemas
const obraSchema = require('./schemas/obraSchema');
const usuarioSchema = require('./schemas/usuarioSchema');
const coleccionSchema = require('./schemas/coleccionSchema');
const mensajeSchema = require('./schemas/mensajeSchema');
const esquemaActualizacion = require('./schemas/esquemaActualizacion');

// Datos de prueba válidos
const pruebas = [
    {
        nombre: 'Obra',
        esquema: obraSchema,
        datos: {
            titulo: 'Mi primera ilustración',
            descripcion: 'Una ilustración digital de prueba',
            categoria: 'ilustracion',
            id_autor: '507f1f77bcf86cd799439011'
        },
        datosIncorrectos: {
            titulo: 'AB',
            descripcion: 'Corta',
            categoria: 'fotografia',
            id_autor: '123'
        }
    },
    {
        nombre: 'Usuario',
        esquema: usuarioSchema,
        datos: {
            nombre: 'Laura',
            email: 'laura@example.com',
            rol: 'artista'
        },
        datosIncorrectos: {
            nombre: 'L',
            email: 'correo-invalido',
            rol: 'superusuario'
        }
    },
    {
        nombre: 'Colección',
        esquema: coleccionSchema,
        datos: {
            nombre: 'Mis trabajos',
            id_creador: '507f1f77bcf86cd799439011'
        },
        datosIncorrectos: {
            nombre: 'A',
            id_creador: '123'
        }
    },
    {
        nombre: 'Mensaje',
        esquema: mensajeSchema,
        datos: {
            id_remitente: '507f1f77bcf86cd799439011',
            id_destinatario: '507f1f77bcf86cd799439012',
            contenido: 'Hola, este es un mensaje de prueba'
        },
        datosIncorrectos: {
            id_remitente: '123',
            id_destinatario: '456',
            contenido: ''
        }
    }
];

// Ejecutar las pruebas
for (const prueba of pruebas) {
    const validar = ajv.compile(prueba.esquema);

    const valido = validar(prueba.datos);

    console.log(`\n--- ${prueba.nombre} ---`);

    console.log(
        valido
            ? 'CORRECTO: acepta los datos válidos'
            : 'ERROR: rechazó los datos válidos'
    );

    const invalido = validar(prueba.datosIncorrectos);

    console.log(
        !invalido
            ? 'CORRECTO: rechaza los datos incorrectos'
            : 'ERROR: aceptó los datos incorrectos'
    );
}
// Pruebas de actualización (PUT)
console.log('\n--- Pruebas de actualización PUT ---');

for (const prueba of pruebas) {
    const esquemaPUT = esquemaActualizacion(prueba.esquema);
    const validarPUT = ajv.compile(esquemaPUT);

    // Actualización válida: modificar un solo campo
    const datosValidos = Object.keys(prueba.datos)[0];
    const actualizacionValida = {
        [datosValidos]: prueba.datos[datosValidos]
    };

    console.log(
        `${prueba.nombre} - Actualización válida:`,
        validarPUT(actualizacionValida) ? 'CORRECTO' : 'ERROR'
    );

    // Actualización vacía: debe rechazarse
    console.log(
        `${prueba.nombre} - Actualización vacía:`,
        !validarPUT({}) ? 'CORRECTO' : 'ERROR'
    );
}
