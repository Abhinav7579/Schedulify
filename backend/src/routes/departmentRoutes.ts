import express from 'express';
import { getDepartments, createDepartment } from '../controllers/departmentController';
import { protect } from '../middleware/auth';
import { restrictTo } from '../middleware/roles';

const router = express.Router();

router.route('/')
  .get(protect, getDepartments)
  .post(protect, restrictTo('super_admin'), createDepartment);

export default router;
