import { Router } from 'express';
import * as adminController from '../controllers/adminController';

const router = Router();

// Middleware to protect admin routes
const requireAdmin = (req: any, res: any, next: any) => {
    // Allow preflight requests
    if (req.method === 'OPTIONS') {
        return next();
    }

    const authHeader = req.headers.authorization;
    if (authHeader === 'Bearer admin-access-token-v1') {
        next();
    } else {
        res.status(401).json({ message: 'Unauthorized' });
    }
};

router.post('/login', adminController.adminLogin);

// Protected Routes
router.use(requireAdmin);
router.get('/boosts', adminController.getBoostPurchases);
router.get('/tickets', adminController.getTicketPurchases);
router.get('/job-applications/:jobId', adminController.getJobApplicants);
// Testing routes - also protected
router.post('/boosts', adminController.createBoostPurchase);
router.post('/tickets', adminController.createTicketPurchase);

export default router;
