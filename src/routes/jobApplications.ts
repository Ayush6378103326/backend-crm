import { Router } from 'express';
import { getDailyApplications } from '../controllers/jobApplicationsController';

const router = Router();

router.get('/', getDailyApplications);

export default router;
