import { Router } from 'express';
import * as introController from '../controllers/introduction.controller';
import { protect } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', introController.getIntroduction);
router.put('/', protect, introController.updateIntroduction);

export default router;
