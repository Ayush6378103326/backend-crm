import { Router } from 'express';
import { getDailyLeads } from '../controllers/leadsController';

const router = Router();

router.get('/', getDailyLeads);

export default router;
