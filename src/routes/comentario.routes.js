import { Router } from 'express';
import { create } from '../controllers/comentario.controller.js';
import auth from '../middlewares/auth.middleware.js';

const router = Router();
router.post('/:activityId', auth, create);

export default router;