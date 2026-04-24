import { Router } from 'express';
import * as projectController from '../controllers/project.controller';
import { protect } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', projectController.getProjects);
router.post('/', protect, projectController.createProject);
router.put('/:id', protect, projectController.updateProject);
router.delete('/:id', protect, projectController.deleteProject);

export default router;
