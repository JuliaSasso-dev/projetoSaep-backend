import { Router } from 'express';
import { toggle } from '../controllers/curtida.controller.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();
router.post('/:activityId/toggle', requireAuth, toggle);

export default router;