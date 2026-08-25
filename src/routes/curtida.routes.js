import { Router } from 'express';
import { toggle } from '../controllers/curtida.controller.js';
import auth from '../middlewares/auth.middleware.js';

const router = Router();
router.post('/:activityId', auth, toggle);

export default router;