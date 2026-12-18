import app from './app.js';

import { env, validateEnv } from './config/env.js';
import sequelize from './database/sequelize.js';
import logger from './config/logger.js';

// Registrar los modelos y sus relaciones antes de sincronizar las tablas.
import './entities/index.js';

/** Abre el puerto solo después de validar la configuración y conectar PostgreSQL. */
const startServer = async () => {
  try {
    validateEnv();
    await sequelize.authenticate();
    logger.info('Base de datos conectada');

    await sequelize.sync();
    logger.info('Modelos sincronizados');

    app.listen(env.port, () => {
      logger.info(`Servidor corriendo en el puerto ${env.port}`);
    });
  } catch (error) {
    logger.error('Error al iniciar el servidor');
    logger.error(error);
    process.exit(1);
  }
};

startServer();
