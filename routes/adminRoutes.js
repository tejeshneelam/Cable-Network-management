// adminRoutes.js
import express from 'express';
import { getAdminStats, getRecentPayments } from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/stats', protect, getAdminStats);
router.get('/payments', protect, getRecentPayments);
export default router;
