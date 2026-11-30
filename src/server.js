import app from './app.js';

import { env, validateEnv } from './config/env.js';
import sequelize from './database/sequelize.js';
import logger from './config/logger.js';

// Entities
import './entities/index.js';

const startServer = async () => {
  try {
    validateEnv();
    await sequelize.authenticate();
    logger.info('Base de datos conectada');

    await sequelize.sync();
    // await sequelize.sync({ force: true });
    // await sequelize.sync({ alter: true });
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
