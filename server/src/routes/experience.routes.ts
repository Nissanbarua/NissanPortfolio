import { Router } from 'express';
import * as experienceController from '../controllers/experience.controller';
import { protect } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', experienceController.getExperiences);
router.post('/', protect, experienceController.createExperience);
router.put('/:id', protect, experienceController.updateExperience);
router.delete('/:id', protect, experienceController.deleteExperience);

export default router;
