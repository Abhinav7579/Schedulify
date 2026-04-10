import express from 'express';
import { getTimetables, createOrUpdateTimetable, updateSlotSubject } from '../controllers/timetableController';
import { protect } from '../middleware/auth';
import { restrictTo } from '../middleware/roles';

const router = express.Router();

router.route('/')
  .get(protect, getTimetables)
  .post(protect, restrictTo('super_admin'), createOrUpdateTimetable);

router.put('/slot', protect, updateSlotSubject);

export default router;
