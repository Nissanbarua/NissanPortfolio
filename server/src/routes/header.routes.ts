import { Router } from 'express';
import * as headerController from '../controllers/header.controller';
import { protect } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', headerController.getHeader);
router.put('/', protect, headerController.updateHeader);

export default router;
