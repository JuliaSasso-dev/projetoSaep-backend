import { Router } from 'express';
import { getMe } from '../controllers/usuario.controller.js';
import { exigirAutenticacao} from '../middlewares/auth.middleware.js';

const router = Router();
router.get('/me', exigirAutenticacao, getMe);

export default router;