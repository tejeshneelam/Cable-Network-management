import express from 'express';
import { getCustomersByArea, addCustomer, makePayment } from '../controllers/lcoController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/area/:area', protect, getCustomersByArea);
router.post('/add', protect, addCustomer);
router.post('/pay', protect, makePayment);

export default router;
