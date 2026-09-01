import { Router } from 'express';
import { listar } from '../controllers/atividade.controller.js';
import { autenticar} from '../middlewares/auth.middleware.js';

const router = Router();
router.get('/', autenticar, listar);

export default router;