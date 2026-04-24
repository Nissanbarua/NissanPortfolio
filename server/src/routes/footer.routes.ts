import { Router } from 'express';
import * as footerController from '../controllers/footer.controller';
import { protect } from '../middlewares/auth.middleware';

const router = Router();

router.get('/', footerController.getFooter);
router.put('/', protect, footerController.updateFooter);

export default router;
