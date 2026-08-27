import { Router } from 'express';
import { getMe } from '../controllers/usuario.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();
router.get('/me', requireAuth, getMe);

export default router;