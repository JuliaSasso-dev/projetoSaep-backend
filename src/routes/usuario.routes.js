import { Router } from 'express';
import { me } from '../controllers/usuario.controller.js';
import auth from '../middlewares/auth.middleware.js';

const router = Router();
router.get('/me', auth, me);

export default router;