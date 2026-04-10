import express from 'express';
import { login, registerAdmin, getMe } from '../controllers/authController';
import { protect } from '../middleware/auth';
import { restrictTo as roleRestrictTo } from '../middleware/roles';

const router = express.Router();

router.post('/login', login);
router.post('/register', protect, roleRestrictTo('super_admin'), registerAdmin);
router.get('/me', protect, getMe);

export default router;
