import { Router } from 'express';
import { create } from '../controllers/comentario.controller.js';
import { exigirAutenticacao} from '../middlewares/auth.middleware.js';

const router = Router();
router.post('/:atividadeId', exigirAutenticacao, create);

export default router;