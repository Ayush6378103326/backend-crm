import { Router } from 'express';
import { getMetrics, getUserOverview } from '../controllers/dashboardController';

const router = Router();

router.get('/metrics', getMetrics);
router.get('/users', getUserOverview);

export default router;
