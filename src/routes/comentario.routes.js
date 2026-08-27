import { Router } from 'express';
import { create } from '../controllers/comentario.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();
router.post('/:atividadeId', requireAuth, create);

export default router;