import { Router } from 'express';
import { listar } from '../controllers/atividade.controller.js';
import { optionAuth } from '../middlewares/auth.middleware.js';

const router = Router();
router.get('/', optionAuth, listar);

export default router;