import { Router } from 'express';
import { getDailyJobPosts } from '../controllers/jobPostsController';

const router = Router();

router.get('/', getDailyJobPosts);

export default router;
