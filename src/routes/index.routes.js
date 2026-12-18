import { Router } from 'express';
import taskRoutes from './task.routes.js';
import authRoutes from './auth.routes.js';

const router = Router();

/** Devuelve el mensaje de bienvenida. */
router.get('/', (req, res) => {
  res.type('text').send('Welcome to TaskFlow API');
});

/** Comprueba que Express responde sin consultar la base de datos. */
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
  });
});

router.use('/tasks', taskRoutes);
router.use('/auth', authRoutes);

export default router;
