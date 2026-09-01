import { Router } from 'express';
import { toggle } from '../controllers/curtida.controller.js';
import { exigirAutenticacao} from '../middlewares/auth.middleware.js';

const router = Router();
router.post('/:activityId/toggle', exigirAutenticacao, toggle);

export default router;