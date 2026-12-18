import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';

import swaggerSpec from './config/swagger.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { errorResponse } from './utils/response.js';
import routes from './routes/index.routes.js';

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan('combined'));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(express.json());
app.use(routes);

// Manejador para rutas no encontradas (404)
app.use((req, res) => {
  errorResponse(res, 404, 'Ruta no encontrada');
});

// Express 5 también envía aquí los rechazos de los controladores asíncronos.
app.use(errorHandler);

export default app;
