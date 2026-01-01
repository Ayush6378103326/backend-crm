import { Router } from 'express';
import { getUserById, searchUsers } from '../controllers/userController';

const router = Router();

router.get('/', searchUsers);
router.get('/:id', getUserById);

export default router;
