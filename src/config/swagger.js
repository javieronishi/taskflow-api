import { join } from 'node:path';
import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'TaskFlow API',
      version: '1.0.0',
      description: 'API para gestión de tareas',
    },

    servers: [
      {
        url: '/',
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },

  failOnErrors: true,
  // Resuelve la carpeta desde este módulo aunque Node se inicie en otra ruta.
  apis: [join(import.meta.dirname, '../docs/*.yaml').replaceAll('\\', '/')],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
