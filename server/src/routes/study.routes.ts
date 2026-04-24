import { Router } from 'express';
import * as studyController from '../controllers/study.controller';
import { protect } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', studyController.getStudies);
router.post('/', protect, studyController.createStudy);
router.put('/:id', protect, studyController.updateStudy);
router.delete('/:id', protect, studyController.deleteStudy);

export default router;
